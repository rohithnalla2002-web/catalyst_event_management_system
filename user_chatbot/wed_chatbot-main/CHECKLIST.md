# ✅ Setup & Deployment Checklist

Use this checklist to ensure everything is set up correctly.

## 📋 Pre-Setup Checklist

- [ ] Python 3.8+ installed (`python --version`)
- [ ] Node.js 16+ installed (`node --version`)
- [ ] MongoDB installed or Atlas account created
- [ ] Groq account created at https://console.groq.com/
- [ ] Git installed (optional, for version control)
- [ ] Text editor/IDE installed (VS Code, etc.)

## 🔧 Backend Setup Checklist

### Environment Setup
- [ ] Navigate to `backend` directory
- [ ] Create virtual environment (`python -m venv venv`)
- [ ] Activate virtual environment
  - Windows: `venv\Scripts\activate`
  - Linux/Mac: `source venv/bin/activate`
- [ ] Install dependencies (`pip install -r requirements.txt`)
- [ ] Verify installation (`pip list`)

### Configuration
- [ ] Copy `.env.example` to `.env`
- [ ] Set `MONGO_URI` in `.env`
- [ ] Set `DB_NAME` in `.env`
- [ ] Set `COLLECTION_NAME` in `.env`
- [ ] Set `GROQ_API_KEY` in `.env`
- [ ] Verify config (`python config.py`)

### Data Import
- [ ] Verify `wedding_api.js` file exists
- [ ] MongoDB is running
- [ ] Run import script (`python import_data.py`)
- [ ] Verify data imported (check MongoDB)
- [ ] Confirm vendor count (should be 65 vendors)

### Server Start
- [ ] Start Flask server (`python app.py`)
- [ ] See "RAG pipeline initialized successfully!" message
- [ ] Server running on port 5000
- [ ] No error messages in console

### Backend Testing
- [ ] Health check works (`curl http://localhost:5000/api/health`)
- [ ] Run test suite (`python test_api.py`)
- [ ] All tests pass
- [ ] Chat endpoint responds correctly
- [ ] Categories endpoint returns data

## 🎨 Frontend Setup Checklist

### Widget Setup
- [ ] Navigate to `chatbot-widget` directory
- [ ] Install dependencies (`npm install`)
- [ ] No installation errors
- [ ] `node_modules` folder created
- [ ] Build widget (`npm run build`)
- [ ] `dist` folder created with files

### Integration Preparation
- [ ] Copy `ChatbotWidget.jsx` to your React project
- [ ] Copy `ChatbotWidget.css` to your React project
- [ ] Install `lucide-react` in your project
- [ ] Import widget in your App component
- [ ] Add widget to JSX

### Widget Testing
- [ ] Start your React app (`npm start`)
- [ ] Purple chat button visible in bottom-right
- [ ] Button clickable
- [ ] Chat window opens smoothly
- [ ] Welcome message displays
- [ ] Input field is functional
- [ ] Quick action buttons work

## 🧪 Integration Testing Checklist

### Basic Functionality
- [ ] Send a test message
- [ ] Receive response from bot
- [ ] Response is relevant to query
- [ ] Typing indicator shows while loading
- [ ] Message timestamps display
- [ ] Scroll works in message area

### Conversation Features
- [ ] Send multiple messages
- [ ] Bot remembers context
- [ ] Follow-up questions work
- [ ] Reset button clears conversation
- [ ] New conversation starts fresh

### Quick Actions
- [ ] "Photographers" button works
- [ ] "Makeup" button works
- [ ] "Catering" button works
- [ ] Custom queries can be added

### Error Handling
- [ ] Backend offline shows error message
- [ ] Invalid queries handled gracefully
- [ ] Network errors display properly
- [ ] No console errors in browser

### Responsive Design
- [ ] Works on desktop (1920x1080)
- [ ] Works on laptop (1366x768)
- [ ] Works on tablet (768x1024)
- [ ] Works on mobile (375x667)
- [ ] Chat window scales appropriately
- [ ] Touch interactions work on mobile

## 🎯 Query Testing Checklist

Test these queries to verify RAG is working:

- [ ] "Show me photographers in Bengaluru"
  - Returns photographer list with details
- [ ] "I need makeup artists"
  - Returns makeup artist information
- [ ] "What catering services do you have?"
  - Returns catering vendors
- [ ] "Find decorators under 1 lakh"
  - Filters by price range
- [ ] "Show me all vendors in Mysuru"
  - Filters by location
- [ ] "What about their contact information?"
  - Maintains context from previous query
- [ ] "I want a complete wedding planning service"
  - Returns planning & decor vendors

## 🎨 Customization Checklist

- [ ] Change primary color in CSS
- [ ] Adjust widget size
- [ ] Modify position (bottom/right values)
- [ ] Update welcome message
- [ ] Customize quick actions
- [ ] Change avatar emoji
- [ ] Adjust animation speeds
- [ ] Test custom styling

## 🔒 Security Checklist

- [ ] `.env` file is gitignored
- [ ] No API keys in code
- [ ] CORS configured correctly
- [ ] MongoDB authentication enabled (production)
- [ ] HTTPS enabled (production)
- [ ] Input validation working
- [ ] Error messages don't leak sensitive info
- [ ] Session IDs are unique and random

## 📊 Performance Checklist

- [ ] Initial load time < 3 seconds
- [ ] Chat response time < 5 seconds
- [ ] No memory leaks in browser
- [ ] Backend memory usage stable
- [ ] FAISS search is fast (< 100ms)
- [ ] MongoDB queries optimized
- [ ] No unnecessary re-renders in React

## 📱 Browser Compatibility Checklist

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

## 🚀 Pre-Deployment Checklist

### Backend
- [ ] All tests passing
- [ ] Environment variables documented
- [ ] Error logging configured
- [ ] CORS set to production domains
- [ ] `FLASK_DEBUG=False` in production
- [ ] Database backups configured
- [ ] Monitoring set up
- [ ] Rate limiting considered

### Frontend
- [ ] Widget builds without errors
- [ ] Production API URL configured
- [ ] Console.logs removed
- [ ] Assets optimized
- [ ] Error boundaries added
- [ ] Analytics integrated (optional)

### Documentation
- [ ] README.md reviewed
- [ ] API endpoints documented
- [ ] Environment variables listed
- [ ] Deployment steps clear
- [ ] Troubleshooting guide complete

## 🌐 Deployment Checklist

### Backend Deployment
- [ ] Choose hosting platform
- [ ] Create deployment account
- [ ] Set environment variables
- [ ] Deploy backend
- [ ] Verify deployment
- [ ] Test API endpoints
- [ ] Check logs for errors
- [ ] Set up custom domain (optional)
- [ ] Configure SSL certificate

### Frontend Deployment
- [ ] Build production bundle
- [ ] Update API URL to production
- [ ] Deploy to hosting
- [ ] Verify widget loads
- [ ] Test all functionality
- [ ] Check mobile responsiveness
- [ ] Set up custom domain (optional)
- [ ] Configure CDN (optional)

### Database Deployment
- [ ] MongoDB Atlas cluster created
- [ ] Data imported to production
- [ ] Connection string updated
- [ ] IP whitelist configured
- [ ] Backups enabled
- [ ] Monitoring enabled

## 🔍 Post-Deployment Checklist

- [ ] Health check endpoint responds
- [ ] Chat functionality works
- [ ] All queries return results
- [ ] No CORS errors
- [ ] SSL certificate valid
- [ ] Mobile version works
- [ ] Performance acceptable
- [ ] Error tracking working
- [ ] Logs accessible
- [ ] Backups running

## 📈 Monitoring Checklist

- [ ] Set up uptime monitoring
- [ ] Configure error alerts
- [ ] Track API usage
- [ ] Monitor response times
- [ ] Check error rates
- [ ] Review user feedback
- [ ] Analyze query patterns
- [ ] Monitor costs (Groq API, hosting)

## 🐛 Troubleshooting Checklist

If something doesn't work:

### Backend Issues
- [ ] Check Python version
- [ ] Verify virtual environment active
- [ ] Check all dependencies installed
- [ ] Verify MongoDB connection
- [ ] Test Groq API key
- [ ] Check port 5000 available
- [ ] Review error logs
- [ ] Test with `test_api.py`

### Frontend Issues
- [ ] Check Node.js version
- [ ] Verify npm install completed
- [ ] Check for console errors
- [ ] Verify backend URL correct
- [ ] Test API connection
- [ ] Check CORS settings
- [ ] Review network tab
- [ ] Test in incognito mode

### Integration Issues
- [ ] Verify both services running
- [ ] Check API URL matches
- [ ] Test CORS configuration
- [ ] Review browser console
- [ ] Check network requests
- [ ] Verify session management
- [ ] Test with different browsers

## ✨ Optional Enhancements Checklist

- [ ] Add user authentication
- [ ] Implement vendor ratings
- [ ] Add image gallery
- [ ] Enable voice input
- [ ] Add multi-language support
- [ ] Implement booking system
- [ ] Add payment integration
- [ ] Create admin dashboard
- [ ] Add email notifications
- [ ] Implement analytics

## 📝 Documentation Checklist

- [ ] README.md complete
- [ ] API documentation written
- [ ] Setup guide tested
- [ ] Deployment guide verified
- [ ] Troubleshooting section helpful
- [ ] Code comments added
- [ ] Architecture documented
- [ ] Examples provided

## 🎓 Learning Checklist

Understand these concepts:

- [ ] What is RAG (Retrieval-Augmented Generation)
- [ ] How embeddings work
- [ ] What FAISS does
- [ ] How LLMs generate responses
- [ ] MongoDB document structure
- [ ] React component lifecycle
- [ ] API design principles
- [ ] CORS and security

## 🎉 Final Verification

Before considering the project complete:

- [ ] All setup steps completed
- [ ] All tests passing
- [ ] Documentation reviewed
- [ ] Widget integrated successfully
- [ ] Queries return accurate results
- [ ] Mobile version works
- [ ] No console errors
- [ ] Performance acceptable
- [ ] Security measures in place
- [ ] Ready for production (if deploying)

---

## 📊 Progress Tracking

**Setup Progress:** ___/10 sections complete

**Testing Progress:** ___/7 test categories passed

**Deployment Progress:** ___/3 components deployed

**Overall Progress:** ___% complete

---

## 🆘 Need Help?

If you're stuck on any item:

1. Check the relevant documentation file
2. Review error messages carefully
3. Search for the error online
4. Check GitHub issues (if applicable)
5. Review the troubleshooting section

## 🎯 Success Criteria

Your project is ready when:

✅ Backend starts without errors  
✅ Frontend displays widget correctly  
✅ Chat responds to queries accurately  
✅ All tests pass  
✅ Mobile version works  
✅ Documentation is clear  

**Congratulations! You've built a complete RAG chatbot! 🎉**
