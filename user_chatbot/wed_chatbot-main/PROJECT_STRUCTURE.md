# 📁 Project Structure

Complete overview of the Wedding Chatbot project structure.

```
windsurf-project/
│
├── 📂 backend/                          # Flask API Backend
│   ├── app.py                          # Main Flask application with RAG pipeline
│   ├── config.py                       # Configuration management
│   ├── import_data.py                  # MongoDB data import utility
│   ├── test_api.py                     # API testing script
│   ├── requirements.txt                # Python dependencies
│   ├── .env.example                    # Environment variables template
│   └── .env                            # Your actual environment variables (gitignored)
│
├── 📂 chatbot-widget/                   # React Chatbot Widget
│   ├── 📂 src/
│   │   ├── ChatbotWidget.jsx          # Main widget component
│   │   ├── ChatbotWidget.css          # Widget styles
│   │   └── index.js                   # Entry point & exports
│   │
│   ├── 📂 example/
│   │   └── App.jsx                    # Example integration
│   │
│   ├── 📂 public/
│   │   └── index.html                 # Demo page
│   │
│   ├── 📂 dist/                        # Built files (generated)
│   │   ├── index.js                   # CommonJS bundle
│   │   └── index.esm.js               # ES Module bundle
│   │
│   ├── package.json                    # Node.js dependencies
│   ├── rollup.config.js               # Build configuration
│   └── README.md                       # Widget documentation
│
├── 📂 rohith_chatbot/                   # Original project folder
│   ├── main.ipynb                      # Jupyter notebook (if needed)
│   ├── requirements.txt                # Python requirements
│   └── .env                            # Environment variables
│
├── wedding_api.js                       # Sample JSON data (730 lines)
│
├── 📄 README.md                         # Main project documentation
├── 📄 QUICKSTART.md                     # Quick setup guide
├── 📄 DEPLOYMENT.md                     # Production deployment guide
├── 📄 PROJECT_STRUCTURE.md              # This file
├── 📄 .gitignore                        # Git ignore rules
└── 📄 setup.bat                         # Windows setup script

```

## 📋 File Descriptions

### Backend Files

#### `app.py` (Main Application)
- Flask REST API server
- RAG pipeline implementation
- MongoDB data extraction
- HuggingFace embeddings integration
- FAISS vector store management
- Groq LLM integration
- Conversation memory management
- API endpoints: `/api/health`, `/api/chat`, `/api/reset`, `/api/categories`

#### `config.py` (Configuration)
- Centralized configuration management
- Environment variable handling
- Configuration validation
- Display configuration utility

#### `import_data.py` (Data Import)
- MongoDB data import script
- JSON file parsing
- Data validation
- Bulk insert operations

#### `test_api.py` (Testing)
- Automated API testing
- Health check tests
- Chat functionality tests
- Category retrieval tests
- Conversation reset tests

#### `requirements.txt` (Dependencies)
```
flask==3.0.0
flask-cors==4.0.0
pymongo==4.6.1
langchain==0.1.0
langchain-community==0.0.13
langchain-groq==0.0.1
sentence-transformers==2.3.1
faiss-cpu==1.7.4
python-dotenv==1.0.0
huggingface-hub==0.20.2
```

### Frontend Files

#### `ChatbotWidget.jsx` (Main Component)
- React functional component
- State management with hooks
- Message handling
- API integration
- Session management
- UI rendering

#### `ChatbotWidget.css` (Styles)
- Modern gradient design
- Responsive layout
- Animations and transitions
- Mobile-friendly styles
- Accessibility features

#### `index.js` (Entry Point)
- Component exports
- Standalone initialization
- Auto-mount functionality

#### `package.json` (Dependencies)
```json
{
  "dependencies": {
    "lucide-react": "^0.294.0"
  },
  "devDependencies": {
    "@babel/core": "^7.23.5",
    "@rollup/plugin-babel": "^6.0.4",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "rollup": "^4.6.1"
  }
}
```

### Documentation Files

#### `README.md`
- Project overview
- Features list
- Setup instructions
- API documentation
- Integration examples
- Troubleshooting guide

#### `QUICKSTART.md`
- 5-minute setup guide
- Step-by-step instructions
- Common issues and solutions
- Quick testing commands

#### `DEPLOYMENT.md`
- Production deployment guide
- Multiple hosting options
- Security checklist
- Performance optimization
- Monitoring setup

#### `PROJECT_STRUCTURE.md`
- This file
- Complete project overview
- File descriptions
- Architecture explanation

### Configuration Files

#### `.env.example`
```bash
MONGO_URI=mongodb://localhost:27017/
DB_NAME=wedding_db
COLLECTION_NAME=vendors
GROQ_API_KEY=your_groq_api_key_here
```

#### `.gitignore`
- Python cache files
- Node modules
- Environment variables
- Build artifacts
- IDE files

#### `setup.bat`
- Automated Windows setup
- Dependency installation
- Environment configuration
- Build process

## 🏗️ Architecture

### Backend Architecture

```
┌─────────────────────────────────────────┐
│          Flask REST API                 │
│  ┌───────────────────────────────────┐  │
│  │   /api/health                     │  │
│  │   /api/chat                       │  │
│  │   /api/reset                      │  │
│  │   /api/categories                 │  │
│  └───────────────────────────────────┘  │
└─────────────────┬───────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────┐
│         RAG Pipeline                    │
│  ┌───────────────────────────────────┐  │
│  │  1. MongoDB Data Extraction       │  │
│  │  2. Text Chunking                 │  │
│  │  3. HuggingFace Embeddings        │  │
│  │  4. FAISS Vector Store            │  │
│  │  5. Groq LLM                      │  │
│  │  6. Conversational Chain          │  │
│  └───────────────────────────────────┘  │
└─────────────────────────────────────────┘
```

### Frontend Architecture

```
┌─────────────────────────────────────────┐
│      React Chatbot Widget              │
│  ┌───────────────────────────────────┐  │
│  │  Toggle Button                    │  │
│  │  Chat Window                      │  │
│  │    ├── Header                     │  │
│  │    ├── Messages                   │  │
│  │    ├── Input                      │  │
│  │    └── Quick Actions              │  │
│  └───────────────────────────────────┘  │
└─────────────────┬───────────────────────┘
                  │
                  ▼ (HTTP Requests)
┌─────────────────────────────────────────┐
│         Backend API                     │
└─────────────────────────────────────────┘
```

## 🔄 Data Flow

1. **User Input** → Widget captures message
2. **API Request** → POST to `/api/chat`
3. **RAG Processing**:
   - Query embedding
   - Vector similarity search
   - Context retrieval
   - LLM generation
4. **Response** → JSON with answer
5. **UI Update** → Display message in chat

## 📦 Dependencies

### Backend
- **Flask**: Web framework
- **LangChain**: RAG orchestration
- **HuggingFace**: Embeddings model
- **FAISS**: Vector database
- **Groq**: LLM provider
- **PyMongo**: MongoDB client

### Frontend
- **React**: UI framework
- **Lucide React**: Icons
- **Rollup**: Build tool
- **Babel**: JavaScript compiler

## 🎯 Key Features by File

| Feature | File | Description |
|---------|------|-------------|
| MongoDB Integration | `app.py` | Extracts vendor data |
| RAG Pipeline | `app.py` | Embeddings + FAISS + LLM |
| Chat UI | `ChatbotWidget.jsx` | Interactive interface |
| Styling | `ChatbotWidget.css` | Modern design |
| Data Import | `import_data.py` | JSON to MongoDB |
| Testing | `test_api.py` | API validation |
| Configuration | `config.py` | Centralized settings |
| Setup | `setup.bat` | Automated installation |

## 🚀 Build Process

### Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

### Frontend
```bash
cd chatbot-widget
npm install
npm run build
```

## 📊 File Sizes (Approximate)

- `app.py`: ~250 lines
- `ChatbotWidget.jsx`: ~250 lines
- `ChatbotWidget.css`: ~350 lines
- `wedding_api.js`: 730 lines (13 categories, 65 vendors)
- Total Backend: ~500 lines Python
- Total Frontend: ~600 lines React/CSS

## 🔐 Security Considerations

- `.env` files are gitignored
- API keys stored in environment variables
- CORS enabled for frontend access
- Input validation on API endpoints
- Session-based conversation memory

## 📝 Notes

- All Python code follows PEP 8 style guide
- React components use functional components with hooks
- CSS uses BEM-like naming convention
- API follows RESTful principles
- Documentation is comprehensive and up-to-date
