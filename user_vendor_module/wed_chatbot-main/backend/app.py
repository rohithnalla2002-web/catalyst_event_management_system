from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_community.vectorstores import FAISS
from langchain_groq import ChatGroq
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain.chains import ConversationalRetrievalChain
from langchain.memory import ConversationBufferMemory
from langchain.prompts import PromptTemplate
import os
from dotenv import load_dotenv
import json

# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app)

# Global variables
vectorstore = None
qa_chain = None
conversation_memories = {}

# MongoDB Configuration
MONGO_URI = os.getenv('MONGO_URI', 'mongodb://localhost:27017/')
DB_NAME = os.getenv('DB_NAME', 'wedding_db')
COLLECTION_NAME = os.getenv('COLLECTION_NAME', 'vendors')

# Groq API Configuration
GROQ_API_KEY = os.getenv('GROQ_API_KEY')

def extract_data_from_mongodb():
    """Extract wedding vendor data from MongoDB or fallback to local JSON"""
    try:
        # Add SSL/TLS configuration for MongoDB Atlas
        client = MongoClient(
            MONGO_URI,
            tls=True,
            tlsAllowInvalidCertificates=True,
            serverSelectionTimeoutMS=5000  # Reduced timeout
        )
        db = client[DB_NAME]
        collection = db[COLLECTION_NAME]
        
        # Fetch all documents
        documents = list(collection.find({}))
        
        # Remove MongoDB _id field for JSON serialization
        for doc in documents:
            if '_id' in doc:
                doc['_id'] = str(doc['_id'])
        
        client.close()
        
        # If MongoDB returns empty, try fallback
        if not documents:
            print("MongoDB returned no documents. Trying fallback...")
            raise Exception("No documents in MongoDB")
        
        print(f"Successfully loaded {len(documents)} documents from MongoDB")
        return documents
    except Exception as e:
        print(f"Error extracting data from MongoDB: {e}")
        print("Attempting to load from local JSON file as fallback...")
        
        # Fallback to local JSON file
        try:
            json_file = os.path.join(os.path.dirname(__file__), '..', 'wedding_api.js')
            with open(json_file, 'r', encoding='utf-8') as f:
                data = json.load(f)
            print(f"[SUCCESS] Successfully loaded {len(data)} categories from local JSON file")
            return data
        except Exception as json_error:
            print(f"[ERROR] Error loading from JSON file: {json_error}")
            return []

def prepare_documents_for_rag(data):
    """Convert MongoDB data into text documents for RAG"""
    documents = []
    
    for category_data in data:
        category = category_data.get('category', 'Unknown')
        vendors = category_data.get('vendors', [])
        
        for vendor in vendors:
            # Create a comprehensive text representation of each vendor
            doc_text = f"""
Category: {category}
Business Name: {vendor.get('businessName', 'N/A')}
Contact Person: {vendor.get('personName', 'N/A')}
Email: {vendor.get('email', 'N/A')}
Phone: {vendor.get('phoneNumber', 'N/A')}
Address: {vendor.get('address', 'N/A')}
Services: {vendor.get('services', 'N/A')}
Price Range: {vendor.get('priceRange', 'N/A')}
Locations: {vendor.get('locations', 'N/A')}
"""
            documents.append(doc_text)
    
    return documents

def initialize_rag_pipeline():
    """Initialize the RAG pipeline with HuggingFace embeddings, FAISS, and Groq LLM"""
    global vectorstore, qa_chain
    
    try:
        print("=" * 60)
        print("Initializing RAG Pipeline...")
        print("=" * 60)
        print("Step 1: Extracting data from MongoDB...")
        mongo_data = extract_data_from_mongodb()
        
        if not mongo_data:
            print("[ERROR] No data found. Cannot initialize RAG pipeline.")
            return False
        
        print(f"[SUCCESS] Data loaded: {len(mongo_data)} categories")
        
        # Prepare documents
        print("\nStep 2: Preparing documents for RAG...")
        documents = prepare_documents_for_rag(mongo_data)
        print(f"[SUCCESS] Prepared {len(documents)} vendor documents")
        
        # Split documents into chunks
        print("\nStep 3: Splitting documents into chunks...")
        text_splitter = RecursiveCharacterTextSplitter(
            chunk_size=500,
            chunk_overlap=50,
            length_function=len
        )
        texts = text_splitter.create_documents(documents)
        print(f"[SUCCESS] Created {len(texts)} text chunks")
        
        # Initialize HuggingFace embeddings
        print("\nStep 4: Initializing HuggingFace embeddings...")
        print("(This may take 1-2 minutes on first run to download the model)")
        embeddings = HuggingFaceEmbeddings(
            model_name="sentence-transformers/all-MiniLM-L6-v2",
            model_kwargs={'device': 'cpu'}
        )
        print("[SUCCESS] Embeddings initialized")
        
        # Create FAISS vector store
        print("\nStep 5: Creating FAISS vector store...")
        vectorstore = FAISS.from_documents(texts, embeddings)
        print("[SUCCESS] Vector store created")
        
        # Initialize Groq LLM
        print("\nStep 6: Initializing Groq LLM...")
        llm = ChatGroq(
            groq_api_key=GROQ_API_KEY,
            model_name="llama-3.3-70b-versatile",
            temperature=0.3
        )
        print("[SUCCESS] Groq LLM initialized")
        
        # Create custom prompt template
        prompt_template = """You are a helpful wedding planning assistant. Use the following context to answer questions about wedding vendors, services, and pricing.
        
Context: {context}

Question: {question}

Provide a helpful, friendly, and detailed answer. If you're recommending vendors, include their contact information, services, and price ranges. If you don't know the answer, say so politely.

Answer:"""
        
        PROMPT = PromptTemplate(
            template=prompt_template,
            input_variables=["context", "question"]
        )
        
        # Create conversational retrieval chain
        print("\nStep 7: Creating conversational retrieval chain...")
        qa_chain = ConversationalRetrievalChain.from_llm(
            llm=llm,
            retriever=vectorstore.as_retriever(search_kwargs={"k": 5}),
            return_source_documents=True,
            combine_docs_chain_kwargs={"prompt": PROMPT}
        )
        print("[SUCCESS] Retrieval chain created")
        
        print("\n" + "=" * 60)
        print("RAG PIPELINE INITIALIZED SUCCESSFULLY!")
        print("=" * 60)
        return True
        
    except Exception as e:
        print("\n" + "=" * 60)
        print(f"[ERROR] ERROR INITIALIZING RAG PIPELINE: {e}")
        print("=" * 60)
        import traceback
        traceback.print_exc()
        return False

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        "status": "healthy",
        "rag_initialized": vectorstore is not None
    })

@app.route('/api/chat', methods=['POST'])
def chat():
    """Chat endpoint for conversational queries"""
    try:
        data = request.json
        question = data.get('question', '')
        session_id = data.get('session_id', 'default')
        
        if not question:
            return jsonify({"error": "Question is required"}), 400
        
        if not qa_chain:
            return jsonify({"error": "RAG pipeline not initialized"}), 500
        
        # Get or create conversation memory for this session
        if session_id not in conversation_memories:
            conversation_memories[session_id] = ConversationBufferMemory(
                memory_key="chat_history",
                return_messages=True,
                output_key="answer"
            )
        
        # Get response from RAG chain
        result = qa_chain({
            "question": question,
            "chat_history": conversation_memories[session_id].chat_memory.messages
        })
        
        answer = result['answer']
        
        # Update memory
        conversation_memories[session_id].save_context(
            {"question": question},
            {"answer": answer}
        )
        
        return jsonify({
            "answer": answer,
            "session_id": session_id
        })
        
    except Exception as e:
        print(f"Error in chat endpoint: {e}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/reset', methods=['POST'])
def reset_conversation():
    """Reset conversation memory for a session"""
    try:
        data = request.json
        session_id = data.get('session_id', 'default')
        
        if session_id in conversation_memories:
            del conversation_memories[session_id]
        
        return jsonify({"message": "Conversation reset successfully"})
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/categories', methods=['GET'])
def get_categories():
    """Get all available vendor categories"""
    try:
        mongo_data = extract_data_from_mongodb()
        categories = [item.get('category', 'Unknown') for item in mongo_data]
        return jsonify({"categories": categories})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    print("Starting Wedding Vendor Chatbot API...")
    
    # Initialize RAG pipeline on startup
    if initialize_rag_pipeline():
        print("Server ready to accept requests!")
    else:
        print("Warning: RAG pipeline initialization failed. Check your configuration.")
    
    app.run(host='0.0.0.0', port=5000, debug=True)
