# Wedding Vendor Chatbot - RAG Application

A complete RAG (Retrieval-Augmented Generation) chatbot application for wedding vendor discovery. This project extracts data from MongoDB, uses HuggingFace embeddings with FAISS vector store, and Groq LLM to provide intelligent responses about wedding vendors.

## 🎯 Features

- **MongoDB Integration**: Extracts wedding vendor data from MongoDB
- **RAG Pipeline**: 
  - HuggingFace Embeddings (sentence-transformers/all-MiniLM-L6-v2)
  - FAISS Vector Store for efficient similarity search
  - Groq LLM (mixtral-8x7b-32768) for intelligent responses
- **React Widget**: Beautiful, responsive chatbot widget that can be integrated into any React website
- **Conversational Memory**: Maintains context across multiple messages
- **REST API**: Flask-based backend with CORS support

## 📁 Project Structure

```
windsurf-project/
├── backend/                    # Flask API server
│   ├── app.py                 # Main application with RAG pipeline
│   ├── requirements.txt       # Python dependencies
│   └── .env.example          # Environment variables template
├── chatbot-widget/            # React chatbot widget
│   ├── src/
│   │   ├── ChatbotWidget.jsx # Main widget component
│   │   ├── ChatbotWidget.css # Styles
│   │   └── index.js          # Entry point
│   ├── example/
│   │   └── App.jsx           # Example integration
│   ├── package.json
│   └── rollup.config.js      # Build configuration
└── wedding_api.js            # Sample JSON data structure
```

## 🚀 Setup Instructions

### Prerequisites

- Python 3.8+
- Node.js 16+
- MongoDB instance
- Groq API Key (Get from: https://console.groq.com/)

### Backend Setup

1. **Navigate to backend directory**:
   ```bash
   cd backend
   ```

2. **Create virtual environment**:
   ```bash
   python -m venv venv
   
   # Windows
   venv\Scripts\activate
   
   # Linux/Mac
   source venv/bin/activate
   ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure environment variables**:
   ```bash
   # Copy the example file
   copy .env.example .env
   
   # Edit .env with your actual values:
   # MONGO_URI=mongodb://localhost:27017/
   # DB_NAME=wedding_db
   # COLLECTION_NAME=vendors
   # GROQ_API_KEY=your_groq_api_key_here
   ```

5. **Import data to MongoDB** (if not already done):
   ```bash
   # Using mongoimport
   mongoimport --db wedding_db --collection vendors --file ../wedding_api.js --jsonArray
   ```

6. **Run the backend server**:
   ```bash
   python app.py
   ```
   
   Server will start at `http://localhost:5000`

### Frontend Widget Setup

1. **Navigate to chatbot-widget directory**:
   ```bash
   cd chatbot-widget
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Build the widget**:
   ```bash
   npm run build
   ```

4. **For development with hot reload**:
   ```bash
   npm run dev
   ```

## 🔌 Integration into Your React Website

### Method 1: As a React Component

```jsx
import ChatbotWidget from './path-to/ChatbotWidget';

function YourApp() {
  return (
    <div>
      {/* Your existing website content */}
      <ChatbotWidget apiUrl="http://localhost:5000" />
    </div>
  );
}
```

### Method 2: Using the Built Package

```jsx
import { ChatbotWidget } from 'wedding-chatbot-widget';

function App() {
  return (
    <>
      {/* Your content */}
      <ChatbotWidget apiUrl="http://your-backend-url.com" />
    </>
  );
}
```

### Method 3: Standalone HTML Integration

```html
<!DOCTYPE html>
<html>
<head>
  <title>Your Website</title>
</head>
<body>
  <!-- Your website content -->
  
  <!-- Chatbot container -->
  <div id="wedding-chatbot" data-api-url="http://localhost:5000"></div>
  
  <!-- Load the chatbot script -->
  <script src="path-to/chatbot-widget.js"></script>
</body>
</html>
```

## 📡 API Endpoints

### Health Check
```
GET /api/health
```
Returns server status and RAG initialization state.

### Chat
```
POST /api/chat
Content-Type: application/json

{
  "question": "Show me photographers in Bengaluru",
  "session_id": "unique_session_id"
}
```

### Reset Conversation
```
POST /api/reset
Content-Type: application/json

{
  "session_id": "unique_session_id"
}
```

### Get Categories
```
GET /api/categories
```
Returns all available vendor categories.

## 🎨 Customization

### Styling the Widget

Edit `chatbot-widget/src/ChatbotWidget.css` to customize:
- Colors and gradients
- Button sizes and positions
- Chat window dimensions
- Message bubble styles

### Modifying the RAG Pipeline

In `backend/app.py`, you can customize:
- **Embeddings Model**: Change `model_name` in `HuggingFaceEmbeddings`
- **LLM Model**: Change `model_name` in `ChatGroq`
- **Chunk Size**: Modify `chunk_size` in `RecursiveCharacterTextSplitter`
- **Retrieval Count**: Change `k` value in `search_kwargs`
- **Prompt Template**: Edit the `prompt_template` string

## 🗄️ MongoDB Data Structure

Your MongoDB collection should follow this structure:

```json
[
  {
    "id": 1,
    "category": "Photographers",
    "vendors": [
      {
        "businessName": "Pixel Perfect Studios",
        "email": "contact@pixelperfect.com",
        "phoneNumber": "+91 9876543210",
        "personName": "Arjun Mehta",
        "address": "MG Road, Bengaluru",
        "services": "Wedding Photography, Pre-Wedding Shoots",
        "priceRange": "₹50,000 - ₹2,00,000",
        "locations": "Bengaluru, Mysuru, Coorg"
      }
    ]
  }
]
```

## 🧪 Testing

### Test the Backend
```bash
# Health check
curl http://localhost:5000/api/health

# Chat request
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"question": "Show me photographers", "session_id": "test123"}'
```

### Test the Widget
Open `chatbot-widget/example/App.jsx` in your browser to see the widget in action.

## 🔧 Troubleshooting

### Backend Issues

1. **"No data found in MongoDB"**
   - Check MongoDB connection string
   - Verify database and collection names
   - Ensure data is imported correctly

2. **"RAG pipeline initialization failed"**
   - Verify Groq API key is set correctly
   - Check internet connection for downloading models
   - Ensure sufficient disk space for embeddings model

3. **CORS errors**
   - Backend has CORS enabled by default
   - If issues persist, check firewall settings

### Frontend Issues

1. **Widget not appearing**
   - Check console for errors
   - Verify backend is running
   - Check apiUrl prop is correct

2. **Styling conflicts**
   - Widget uses isolated CSS classes
   - Check z-index if widget is hidden behind other elements

## 🚀 Deployment

### Backend Deployment

1. **Using Docker**:
   ```dockerfile
   FROM python:3.9
   WORKDIR /app
   COPY requirements.txt .
   RUN pip install -r requirements.txt
   COPY . .
   CMD ["python", "app.py"]
   ```

2. **Environment Variables**: Set all required env vars in your hosting platform

### Frontend Deployment

1. Build the widget: `npm run build`
2. Deploy the `dist` folder to your CDN or hosting service
3. Update `apiUrl` to point to your production backend

## 📝 License

MIT License

## 🤝 Support

For issues or questions, please create an issue in the repository.

## 🎉 Example Queries

Try asking the chatbot:
- "Show me photographers in Bengaluru"
- "I need a makeup artist for my wedding"
- "What are the best catering services?"
- "Find me decorators within ₹1,00,000"
- "Show me all vendors in Mysuru"
- "I need a complete wedding planning service"
