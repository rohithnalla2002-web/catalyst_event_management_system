# 🔌 Integration Guide

Complete guide to integrate the wedding chatbot widget into your React website.

## Prerequisites

- React 18+ application
- Backend API running
- Node.js and npm installed

## Integration Methods

### Method 1: Direct Component Import (Recommended)

This is the easiest method if you're working within the same project.

#### Step 1: Copy Widget Files

Copy these files to your React project:
```
your-react-app/
├── src/
│   ├── components/
│   │   ├── ChatbotWidget.jsx
│   │   └── ChatbotWidget.css
```

#### Step 2: Install Dependencies

```bash
npm install lucide-react
```

#### Step 3: Import and Use

```jsx
// In your App.jsx or any component
import ChatbotWidget from './components/ChatbotWidget';

function App() {
  return (
    <div className="App">
      {/* Your existing website content */}
      <header>
        <h1>Welcome to Our Wedding Services</h1>
      </header>
      
      <main>
        {/* Your content */}
      </main>
      
      {/* Chatbot Widget - Always visible */}
      <ChatbotWidget apiUrl="http://localhost:5000" />
    </div>
  );
}

export default App;
```

### Method 2: NPM Package (For Distribution)

If you want to publish the widget as an npm package:

#### Step 1: Build the Package

```bash
cd chatbot-widget
npm run build
```

#### Step 2: Link Locally (for testing)

```bash
# In chatbot-widget directory
npm link

# In your React app directory
npm link wedding-chatbot-widget
```

#### Step 3: Use in Your App

```jsx
import { ChatbotWidget } from 'wedding-chatbot-widget';

function App() {
  return (
    <>
      {/* Your content */}
      <ChatbotWidget apiUrl="https://your-api.com" />
    </>
  );
}
```

### Method 3: Standalone Script (Non-React Sites)

For integrating into non-React websites:

#### Step 1: Build Standalone Bundle

Create `chatbot-widget/webpack.config.js`:

```javascript
const path = require('path');

module.exports = {
  entry: './src/index.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'chatbot-widget.js',
    library: 'WeddingChatbot',
    libraryTarget: 'umd'
  },
  module: {
    rules: [
      {
        test: /\.jsx?$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-react']
          }
        }
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader']
      }
    ]
  }
};
```

#### Step 2: Include in HTML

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
  
  <!-- Load React -->
  <script src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
  
  <!-- Load widget -->
  <script src="path/to/chatbot-widget.js"></script>
</body>
</html>
```

## Configuration Options

### Basic Configuration

```jsx
<ChatbotWidget 
  apiUrl="http://localhost:5000"
/>
```

### Advanced Configuration (Custom Implementation)

You can extend the widget with additional props:

```jsx
// Modify ChatbotWidget.jsx to accept these props
<ChatbotWidget 
  apiUrl="http://localhost:5000"
  theme={{
    primaryColor: '#667eea',
    secondaryColor: '#764ba2',
    buttonSize: 60,
    windowWidth: 380,
    windowHeight: 600
  }}
  position={{
    bottom: 20,
    right: 20
  }}
  welcomeMessage="Hello! How can I help you plan your wedding?"
  placeholder="Ask about wedding vendors..."
  quickActions={[
    { label: "📸 Photographers", query: "Show me photographers" },
    { label: "💄 Makeup", query: "I need makeup artists" },
    { label: "🍽️ Catering", query: "Show catering services" }
  ]}
/>
```

## Styling Customization

### Override Default Styles

Create a custom CSS file:

```css
/* custom-chatbot.css */

/* Change primary color */
.chatbot-toggle-button {
  background: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%) !important;
}

.chatbot-header {
  background: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%) !important;
}

/* Change position */
.chatbot-widget-container {
  bottom: 30px !important;
  right: 30px !important;
}

/* Change size */
.chatbot-window {
  width: 400px !important;
  height: 650px !important;
}

/* Custom font */
.chatbot-widget-container {
  font-family: 'Your Custom Font', sans-serif !important;
}
```

Import after the widget:

```jsx
import ChatbotWidget from './components/ChatbotWidget';
import './custom-chatbot.css';
```

### Theme Variants

#### Dark Theme

```css
.chatbot-window {
  background: #1a202c !important;
}

.chatbot-messages {
  background: #2d3748 !important;
}

.bot-message .message-content {
  background: #4a5568 !important;
  color: #e2e8f0 !important;
}

.chatbot-input {
  background: #2d3748 !important;
  color: #e2e8f0 !important;
  border-color: #4a5568 !important;
}
```

#### Minimal Theme

```css
.chatbot-toggle-button {
  background: #000 !important;
  width: 50px !important;
  height: 50px !important;
}

.chatbot-header {
  background: #000 !important;
}

.chatbot-send-button {
  background: #000 !important;
}
```

## Backend Configuration

### Update CORS Settings

If your frontend is on a different domain:

```python
# In backend/app.py
from flask_cors import CORS

app = Flask(__name__)
CORS(app, resources={
    r"/api/*": {
        "origins": ["https://your-website.com", "http://localhost:3000"],
        "methods": ["GET", "POST"],
        "allow_headers": ["Content-Type"]
    }
})
```

### Environment Variables

```bash
# backend/.env
MONGO_URI=your_mongodb_connection_string
DB_NAME=wedding_db
COLLECTION_NAME=vendors
GROQ_API_KEY=your_groq_api_key

# Optional: Customize RAG settings
CHUNK_SIZE=500
CHUNK_OVERLAP=50
RETRIEVAL_K=5
LLM_TEMPERATURE=0.3
```

## Testing Integration

### Test Checklist

- [ ] Widget appears in bottom-right corner
- [ ] Toggle button is clickable
- [ ] Chat window opens/closes smoothly
- [ ] Messages send and receive correctly
- [ ] Conversation memory works
- [ ] Reset button clears conversation
- [ ] Quick action buttons work
- [ ] Mobile responsive design works
- [ ] No console errors
- [ ] API calls succeed

### Manual Testing

1. **Open your React app**:
   ```bash
   npm start
   ```

2. **Check widget visibility**:
   - Look for purple button in bottom-right
   - Click to open chat window

3. **Test chat functionality**:
   ```
   User: "Show me photographers in Bengaluru"
   Bot: [Should list photographers with details]
   
   User: "What about their prices?"
   Bot: [Should provide price information]
   ```

4. **Test reset**:
   - Click reset icon in header
   - Verify conversation clears

5. **Test mobile**:
   - Open in mobile view (DevTools)
   - Check responsive design
   - Test touch interactions

### Automated Testing

Create a test file:

```jsx
// ChatbotWidget.test.jsx
import { render, screen, fireEvent } from '@testing-library/react';
import ChatbotWidget from './ChatbotWidget';

test('renders toggle button', () => {
  render(<ChatbotWidget />);
  const button = screen.getByLabelText('Open chat');
  expect(button).toBeInTheDocument();
});

test('opens chat window on click', () => {
  render(<ChatbotWidget />);
  const button = screen.getByLabelText('Open chat');
  fireEvent.click(button);
  expect(screen.getByText('Wedding Assistant')).toBeInTheDocument();
});
```

## Common Integration Issues

### Issue 1: Widget Not Appearing

**Symptoms**: No chat button visible

**Solutions**:
- Check if component is imported correctly
- Verify CSS is loaded
- Check z-index conflicts
- Inspect browser console for errors

```jsx
// Ensure proper import
import ChatbotWidget from './components/ChatbotWidget';
import './components/ChatbotWidget.css'; // Don't forget CSS!
```

### Issue 2: API Connection Failed

**Symptoms**: "Failed to get response" error

**Solutions**:
- Verify backend is running: `curl http://localhost:5000/api/health`
- Check apiUrl prop is correct
- Verify CORS is enabled
- Check network tab in DevTools

### Issue 3: Styling Conflicts

**Symptoms**: Widget looks broken or misaligned

**Solutions**:
- Check for CSS conflicts
- Increase z-index: `.chatbot-widget-container { z-index: 99999 !important; }`
- Use CSS modules or styled-components
- Inspect element to find conflicting styles

### Issue 4: Mobile Issues

**Symptoms**: Widget doesn't work on mobile

**Solutions**:
- Test responsive breakpoints
- Check touch event handlers
- Verify viewport meta tag:
  ```html
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  ```

## Production Deployment

### Frontend

1. **Build your React app**:
   ```bash
   npm run build
   ```

2. **Deploy to hosting** (Vercel, Netlify, etc.)

3. **Update apiUrl** to production backend:
   ```jsx
   <ChatbotWidget apiUrl="https://api.yoursite.com" />
   ```

### Backend

1. **Deploy backend** (see DEPLOYMENT.md)

2. **Update CORS** to allow your frontend domain

3. **Set environment variables** in hosting platform

### SSL/HTTPS

Ensure both frontend and backend use HTTPS in production:

```jsx
<ChatbotWidget apiUrl="https://api.yoursite.com" />
```

## Performance Optimization

### Lazy Loading

```jsx
import { lazy, Suspense } from 'react';

const ChatbotWidget = lazy(() => import('./components/ChatbotWidget'));

function App() {
  return (
    <div>
      {/* Your content */}
      
      <Suspense fallback={<div>Loading chat...</div>}>
        <ChatbotWidget apiUrl="http://localhost:5000" />
      </Suspense>
    </div>
  );
}
```

### Code Splitting

The widget is already optimized for code splitting when built with Rollup.

### Caching

Enable browser caching for widget assets:

```nginx
# Nginx configuration
location /static/ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

## Support

For integration help:
1. Check console for errors
2. Review API responses in Network tab
3. Verify backend logs
4. Test with `backend/test_api.py`
5. Check QUICKSTART.md and README.md

## Next Steps

After successful integration:
- Customize styling to match your brand
- Add analytics tracking
- Implement user feedback system
- Monitor API usage
- Optimize for SEO
- Add error boundaries
- Implement rate limiting

## Example Projects

See `chatbot-widget/example/App.jsx` for a complete working example.
