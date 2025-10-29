# 🎯 START HERE

Welcome! This guide will get you started with the Wedding Vendor Chatbot in **under 10 minutes**.

## 📋 What You'll Need

Before starting, make sure you have:

- [ ] **Python 3.8+** installed ([Download](https://www.python.org/downloads/))
- [ ] **Node.js 16+** installed ([Download](https://nodejs.org/))
- [ ] **MongoDB** running (local or [Atlas](https://www.mongodb.com/cloud/atlas))
- [ ] **Groq API Key** ([Get free key](https://console.groq.com/))

## 🚀 Quick Setup (3 Steps)

### Step 1: Configure Backend (2 minutes)

```bash
# Navigate to backend
cd backend

# Create environment file
copy .env.example .env

# Edit .env with your details:
# - Add your MongoDB connection string
# - Add your Groq API key
```

**Your `.env` should look like:**
```bash
MONGO_URI=mongodb://localhost:27017/
DB_NAME=wedding_db
COLLECTION_NAME=vendors
GROQ_API_KEY=gsk_your_actual_key_here
```

### Step 2: Import Data & Start Backend (3 minutes)

```bash
# Still in backend directory

# Create virtual environment
python -m venv venv

# Activate it
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Import wedding data to MongoDB
python import_data.py

# Start the server
python app.py
```

**You should see:**
```
✓ RAG pipeline initialized successfully!
✓ Server ready to accept requests!
* Running on http://0.0.0.0:5000
```

### Step 3: Integrate Widget into Your React App (2 minutes)

```bash
# Open a NEW terminal
cd chatbot-widget

# Install dependencies
npm install

# Copy widget files to your React project
# Copy these files:
#   - src/ChatbotWidget.jsx
#   - src/ChatbotWidget.css
```

**In your React app:**

```jsx
// 1. Install lucide-react
npm install lucide-react

// 2. Import the widget
import ChatbotWidget from './components/ChatbotWidget';

// 3. Add to your App
function App() {
  return (
    <div>
      {/* Your website content */}
      
      {/* Add chatbot */}
      <ChatbotWidget apiUrl="http://localhost:5000" />
    </div>
  );
}
```

## ✅ Test It!

1. **Start your React app**: `npm start`
2. **Look for the purple chat button** in the bottom-right corner
3. **Click it and ask**: "Show me photographers in Bengaluru"

## 🎉 Success!

If you see a response with photographer details, you're all set!

## 📚 What's Next?

| Task | Documentation |
|------|---------------|
| Customize styling | `chatbot-widget/README.md` |
| Deploy to production | `DEPLOYMENT.md` |
| Understand the code | `PROJECT_STRUCTURE.md` |
| Detailed setup | `QUICKSTART.md` |
| Integration options | `INTEGRATION_GUIDE.md` |

## 🆘 Troubleshooting

### Backend won't start?

```bash
# Check Python version
python --version  # Should be 3.8+

# Verify MongoDB is running
mongosh  # or mongo

# Test Groq API key
python -c "import os; from dotenv import load_dotenv; load_dotenv(); print('Key:', os.getenv('GROQ_API_KEY')[:20])"
```

### Widget not showing?

```jsx
// Make sure you imported BOTH files:
import ChatbotWidget from './components/ChatbotWidget';
import './components/ChatbotWidget.css';  // ← Don't forget this!
```

### API connection error?

```bash
# Test backend health
curl http://localhost:5000/api/health

# Or in browser, visit:
http://localhost:5000/api/health
```

## 💡 Quick Tips

1. **MongoDB Atlas**: Use cloud MongoDB if you don't want to install locally
2. **Free Groq API**: The free tier is generous for testing
3. **Port conflicts**: If port 5000 is busy, change `FLASK_PORT` in `.env`
4. **CORS errors**: Backend has CORS enabled by default

## 📞 Need Help?

1. **Check logs**: Backend terminal shows detailed error messages
2. **Run tests**: `cd backend && python test_api.py`
3. **Review docs**: All documentation is in the root folder

## 🎨 Customization Preview

Want to change colors? Edit `ChatbotWidget.css`:

```css
/* Change from purple to blue */
.chatbot-toggle-button {
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
}
```

## 📊 Project Structure

```
windsurf-project/
├── backend/              ← Flask API + RAG pipeline
├── chatbot-widget/       ← React widget
├── wedding_api.js        ← Sample data
└── *.md                  ← Documentation
```

## 🔥 Common Commands

```bash
# Start backend
cd backend && venv\Scripts\activate && python app.py

# Build widget
cd chatbot-widget && npm run build

# Test API
cd backend && python test_api.py

# Import fresh data
cd backend && python import_data.py
```

## ⚡ One-Line Setup (Advanced)

If you're comfortable with command line:

```bash
# Run the automated setup
setup.bat
```

This will:
- Create virtual environment
- Install all dependencies
- Set up configuration files
- Build the widget

---

**Ready to build something amazing? Let's go! 🚀**

For detailed documentation, start with `README.md`.
