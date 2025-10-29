# 🚀 Quick Start Guide

Get your wedding chatbot up and running in 5 minutes!

## Step 1: Set Up MongoDB

### Option A: Local MongoDB
```bash
# Install MongoDB from https://www.mongodb.com/try/download/community
# Start MongoDB service
mongod
```

### Option B: MongoDB Atlas (Cloud)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get your connection string
4. Update MONGO_URI in .env

## Step 2: Import Data to MongoDB

```bash
cd backend

# Create .env file
copy .env.example .env

# Edit .env with your MongoDB details and Groq API key

# Install Python dependencies
pip install pymongo python-dotenv

# Run import script
python import_data.py
```

## Step 3: Get Groq API Key

1. Go to https://console.groq.com/
2. Sign up / Log in
3. Create an API key
4. Add it to your `.env` file:
   ```
   GROQ_API_KEY=gsk_your_api_key_here
   ```

## Step 4: Start Backend Server

```bash
cd backend

# Activate virtual environment (if not already activated)
python -m venv venv
venv\Scripts\activate  # Windows
# source venv/bin/activate  # Linux/Mac

# Install all dependencies
pip install -r requirements.txt

# Start server
python app.py
```

You should see:
```
Starting Wedding Vendor Chatbot API...
Extracting data from MongoDB...
RAG pipeline initialized successfully!
Server ready to accept requests!
```

## Step 5: Test Backend

Open a new terminal and test:

```bash
# Health check
curl http://localhost:5000/api/health

# Test chat
curl -X POST http://localhost:5000/api/chat ^
  -H "Content-Type: application/json" ^
  -d "{\"question\": \"Show me photographers\", \"session_id\": \"test123\"}"
```

## Step 6: Set Up React Widget

```bash
cd chatbot-widget

# Install dependencies
npm install

# Build the widget
npm run build
```

## Step 7: Integrate into Your React App

### In your React project:

```jsx
// Import the widget
import ChatbotWidget from './path-to/chatbot-widget/src/ChatbotWidget';

// Add to your component
function App() {
  return (
    <div>
      {/* Your website content */}
      
      {/* Chatbot widget */}
      <ChatbotWidget apiUrl="http://localhost:5000" />
    </div>
  );
}
```

## Step 8: Test the Chatbot

1. Start your React app: `npm start`
2. Look for the purple chat button in the bottom-right corner
3. Click it and try asking:
   - "Show me photographers in Bengaluru"
   - "I need makeup artists"
   - "What catering services do you have?"

## 🎉 You're Done!

Your wedding vendor chatbot is now live!

## Common Issues

### "No data found in MongoDB"
- Check MongoDB is running: `mongod`
- Verify connection string in .env
- Run import script again: `python import_data.py`

### "RAG pipeline initialization failed"
- Check Groq API key is correct
- Ensure internet connection (for downloading models)
- Check Python version (3.8+)

### Widget not showing
- Verify backend is running on port 5000
- Check browser console for errors
- Ensure apiUrl prop is correct

### CORS errors
- Backend has CORS enabled by default
- If issues persist, check firewall settings

## Next Steps

- Customize the widget styling in `ChatbotWidget.css`
- Modify the prompt template in `app.py`
- Add more vendor data to MongoDB
- Deploy to production

## Need Help?

Check the full README.md for detailed documentation!
