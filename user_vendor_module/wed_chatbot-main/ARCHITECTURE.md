# 🏗️ Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER'S BROWSER                          │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │              React Wedding Website                        │ │
│  │                                                           │ │
│  │  ┌─────────────────────────────────────────────────┐    │ │
│  │  │         ChatbotWidget Component                 │    │ │
│  │  │                                                 │    │ │
│  │  │  [Toggle Button] → [Chat Window]              │    │ │
│  │  │                                                 │    │ │
│  │  │  - Messages Display                            │    │ │
│  │  │  - Input Field                                 │    │ │
│  │  │  - Quick Actions                               │    │ │
│  │  │  - Session Management                          │    │ │
│  │  └─────────────────────────────────────────────────┘    │ │
│  └───────────────────────────────────────────────────────────┘ │
└─────────────────────────────┬───────────────────────────────────┘
                              │
                              │ HTTP/HTTPS Requests
                              │ (POST /api/chat)
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      BACKEND SERVER                             │
│                     (Flask API - Port 5000)                     │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │                    API Endpoints                          │ │
│  │                                                           │ │
│  │  GET  /api/health      → Server status                   │ │
│  │  POST /api/chat        → Process chat message            │ │
│  │  POST /api/reset       → Clear conversation              │ │
│  │  GET  /api/categories  → Get vendor categories           │ │
│  └───────────────────────────────────────────────────────────┘ │
│                              │                                  │
│                              ▼                                  │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │                   RAG Pipeline                            │ │
│  │                                                           │ │
│  │  Step 1: Extract Data from MongoDB                       │ │
│  │          ↓                                                │ │
│  │  Step 2: Chunk Text (500 chars)                          │ │
│  │          ↓                                                │ │
│  │  Step 3: Generate Embeddings (HuggingFace)               │ │
│  │          ↓                                                │ │
│  │  Step 4: Store in FAISS Vector DB                        │ │
│  │          ↓                                                │ │
│  │  Step 5: Query → Similarity Search                       │ │
│  │          ↓                                                │ │
│  │  Step 6: Retrieve Relevant Context                       │ │
│  │          ↓                                                │ │
│  │  Step 7: Generate Response (Groq LLM)                    │ │
│  │          ↓                                                │ │
│  │  Step 8: Return to User                                  │ │
│  └───────────────────────────────────────────────────────────┘ │
│                              │                                  │
│                              ▼                                  │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │              Conversation Memory                          │ │
│  │                                                           │ │
│  │  Session ID → Chat History                               │ │
│  │  "session_123" → [Q1, A1, Q2, A2, ...]                  │ │
│  └───────────────────────────────────────────────────────────┘ │
└─────────────────────────────┬───────────────────────────────────┘
                              │
                              │ Database Queries
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                        MONGODB DATABASE                         │
│                                                                 │
│  Database: wedding_db                                          │
│  Collection: vendors                                           │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │  Document Structure:                                      │ │
│  │  {                                                        │ │
│  │    "id": 1,                                              │ │
│  │    "category": "Photographers",                          │ │
│  │    "vendors": [                                          │ │
│  │      {                                                   │ │
│  │        "businessName": "...",                           │ │
│  │        "email": "...",                                  │ │
│  │        "phoneNumber": "...",                            │ │
│  │        "services": "...",                               │ │
│  │        "priceRange": "...",                             │ │
│  │        "locations": "..."                               │ │
│  │      }                                                   │ │
│  │    ]                                                     │ │
│  │  }                                                        │ │
│  └───────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow Diagram

```
User Types Message
       │
       ▼
┌──────────────────┐
│  ChatbotWidget   │
│  (React)         │
└────────┬─────────┘
         │
         │ POST /api/chat
         │ { question, session_id }
         ▼
┌──────────────────┐
│   Flask API      │
│   app.py         │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│  Extract Query   │
│  Embedding       │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│  FAISS Vector    │
│  Similarity      │
│  Search          │
└────────┬─────────┘
         │
         │ Top K Results
         ▼
┌──────────────────┐
│  Retrieve        │
│  Vendor Context  │
└────────┬─────────┘
         │
         │ Context + Question
         ▼
┌──────────────────┐
│  Groq LLM        │
│  (Mixtral)       │
└────────┬─────────┘
         │
         │ Generated Answer
         ▼
┌──────────────────┐
│  Save to Memory  │
└────────┬─────────┘
         │
         │ JSON Response
         ▼
┌──────────────────┐
│  ChatbotWidget   │
│  Display Answer  │
└──────────────────┘
```

## Component Architecture

### Backend Components

```
backend/
│
├── app.py
│   ├── Flask Application
│   ├── CORS Configuration
│   ├── MongoDB Client
│   ├── RAG Pipeline
│   │   ├── HuggingFaceEmbeddings
│   │   ├── FAISS VectorStore
│   │   ├── ChatGroq (LLM)
│   │   └── ConversationalRetrievalChain
│   ├── Conversation Memory
│   └── API Routes
│
├── config.py
│   ├── Environment Variables
│   ├── Configuration Class
│   └── Validation
│
├── import_data.py
│   ├── JSON Parser
│   ├── MongoDB Connection
│   └── Bulk Insert
│
└── test_api.py
    ├── Health Check Test
    ├── Chat Test
    ├── Categories Test
    └── Reset Test
```

### Frontend Components

```
chatbot-widget/
│
└── src/
    ├── ChatbotWidget.jsx
    │   ├── State Management
    │   │   ├── isOpen
    │   │   ├── messages
    │   │   ├── inputMessage
    │   │   ├── isLoading
    │   │   └── sessionId
    │   │
    │   ├── Functions
    │   │   ├── handleSendMessage()
    │   │   ├── handleReset()
    │   │   ├── handleKeyPress()
    │   │   └── scrollToBottom()
    │   │
    │   └── UI Components
    │       ├── Toggle Button
    │       ├── Chat Window
    │       │   ├── Header
    │       │   ├── Messages Container
    │       │   ├── Input Field
    │       │   └── Quick Actions
    │       └── Message Bubbles
    │
    ├── ChatbotWidget.css
    │   ├── Layout Styles
    │   ├── Color Themes
    │   ├── Animations
    │   └── Responsive Breakpoints
    │
    └── index.js
        ├── Component Export
        └── Standalone Init
```

## RAG Pipeline Deep Dive

### 1. Data Preparation

```python
# MongoDB Data
{
  "category": "Photographers",
  "vendors": [...]
}
        ↓
# Text Conversion
"Category: Photographers
Business Name: Pixel Perfect Studios
Contact: Arjun Mehta
Email: contact@pixelperfect.com
..."
        ↓
# Text Chunking (500 chars)
Chunk 1: "Category: Photographers..."
Chunk 2: "Services: Wedding Photography..."
Chunk 3: "Price Range: ₹50,000..."
```

### 2. Embedding Generation

```python
# HuggingFace Model
model = "sentence-transformers/all-MiniLM-L6-v2"

# Text → Vector
"Pixel Perfect Studios" → [0.123, -0.456, 0.789, ...]
                          (384-dimensional vector)
```

### 3. Vector Storage

```python
# FAISS Index
Index Type: Flat (L2 distance)
Dimensions: 384
Total Vectors: ~65 vendors × chunks

# Storage Structure
Vector ID | Vector Data | Metadata
─────────────────────────────────
0         | [0.1, ...]  | {vendor: "Pixel Perfect"}
1         | [0.2, ...]  | {vendor: "Golden Lens"}
...
```

### 4. Query Processing

```python
# User Query
"Show me photographers in Bengaluru"
        ↓
# Query Embedding
[0.234, -0.567, 0.890, ...]
        ↓
# Similarity Search (Top K=5)
1. Pixel Perfect Studios (similarity: 0.92)
2. Golden Lens Studios (similarity: 0.89)
3. Moments Captured (similarity: 0.87)
4. Shutter Up (similarity: 0.85)
5. Focus Frame Studio (similarity: 0.83)
```

### 5. Response Generation

```python
# Prompt Template
"""
Context: [Retrieved vendor information]
Question: Show me photographers in Bengaluru
Answer: [LLM generates natural response]
"""
        ↓
# Groq LLM (Mixtral)
Temperature: 0.3
Max Tokens: 32768
        ↓
# Generated Response
"Here are some excellent photographers in Bengaluru:

1. Pixel Perfect Studios
   Contact: Arjun Mehta
   Email: contact@pixelperfect.com
   ..."
```

## Session Management

```
User Opens Chat
       ↓
Generate Session ID
"session_1696934400_abc123"
       ↓
Create Memory Buffer
{
  "session_1696934400_abc123": {
    "messages": [],
    "created_at": "2024-10-10T15:00:00"
  }
}
       ↓
User Sends Messages
       ↓
Store in Memory
{
  "messages": [
    {"role": "user", "content": "Show photographers"},
    {"role": "assistant", "content": "Here are..."},
    {"role": "user", "content": "What about prices?"},
    {"role": "assistant", "content": "The prices..."}
  ]
}
       ↓
Context Maintained
(LLM can reference previous messages)
```

## Scalability Considerations

### Current Architecture
- Single Flask instance
- In-memory conversation storage
- Local FAISS index

### Scaling Options

```
┌─────────────────────────────────────┐
│     Load Balancer (Nginx)           │
└──────────┬──────────────────────────┘
           │
     ┌─────┴─────┐
     ▼           ▼
┌─────────┐ ┌─────────┐
│ Flask 1 │ │ Flask 2 │  (Multiple instances)
└────┬────┘ └────┬────┘
     │           │
     └─────┬─────┘
           ▼
    ┌──────────────┐
    │    Redis     │  (Shared session storage)
    └──────────────┘
           │
           ▼
    ┌──────────────┐
    │   MongoDB    │  (Database)
    └──────────────┘
```

## Security Architecture

```
Frontend (React)
       │
       │ HTTPS
       ▼
┌──────────────┐
│   Firewall   │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  CORS Check  │  (Whitelist domains)
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  API Server  │
└──────┬───────┘
       │
       │ Encrypted Connection
       ▼
┌──────────────┐
│   MongoDB    │  (Authentication enabled)
└──────────────┘
```

## Performance Metrics

| Operation | Time | Notes |
|-----------|------|-------|
| MongoDB Query | ~50ms | Fetch all vendors |
| Embedding Generation | ~100ms | Per query |
| FAISS Search | ~10ms | Top 5 results |
| LLM Generation | ~2s | Groq API call |
| Total Response | ~2-3s | End-to-end |

## Technology Choices Rationale

| Technology | Why Chosen |
|------------|------------|
| **Flask** | Lightweight, easy to deploy, Python ecosystem |
| **LangChain** | Simplifies RAG pipeline, handles memory |
| **HuggingFace** | Free, high-quality embeddings, offline capable |
| **FAISS** | Fast similarity search, CPU-friendly |
| **Groq** | Fast inference, generous free tier |
| **MongoDB** | Flexible schema, easy JSON storage |
| **React** | Component-based, easy integration |

## Deployment Architecture

### Development
```
localhost:3000 (React Dev Server)
       ↓
localhost:5000 (Flask Dev Server)
       ↓
localhost:27017 (MongoDB)
```

### Production
```
your-domain.com (Vercel/Netlify)
       ↓ HTTPS
api.your-domain.com (Heroku/Railway)
       ↓ Encrypted
MongoDB Atlas (Cloud)
```

## Monitoring Points

```
Frontend Metrics:
├── Widget open rate
├── Messages sent
├── Session duration
└── Error rate

Backend Metrics:
├── API response time
├── RAG pipeline latency
├── MongoDB query time
├── Groq API usage
└── Error logs

Infrastructure:
├── CPU usage
├── Memory usage
├── Network bandwidth
└── Storage usage
```

This architecture provides a solid foundation for a production-ready wedding vendor chatbot with room for scaling and optimization.
