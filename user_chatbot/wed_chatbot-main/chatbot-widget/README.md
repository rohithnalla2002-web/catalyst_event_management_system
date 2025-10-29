# Wedding Chatbot Widget

A beautiful, responsive React chatbot widget for wedding vendor discovery.

## Features

- 🎨 Modern, gradient-based UI design
- 💬 Conversational interface with memory
- 📱 Fully responsive (mobile & desktop)
- ⚡ Real-time responses from RAG backend
- 🔄 Conversation reset functionality
- 🚀 Quick action buttons for common queries
- 💫 Smooth animations and transitions

## Installation

### As a React Component

```bash
npm install
```

### Build for Production

```bash
npm run build
```

This creates optimized files in the `dist` folder.

## Usage

### In a React Application

```jsx
import ChatbotWidget from './ChatbotWidget';

function App() {
  return (
    <div>
      <h1>My Wedding Website</h1>
      {/* Your content */}
      
      <ChatbotWidget apiUrl="http://localhost:5000" />
    </div>
  );
}
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `apiUrl` | string | `'http://localhost:5000'` | Backend API URL |

### Standalone HTML

```html
<!DOCTYPE html>
<html>
<head>
  <title>My Website</title>
</head>
<body>
  <!-- Your website content -->
  
  <!-- Chatbot container -->
  <div id="wedding-chatbot" data-api-url="http://localhost:5000"></div>
  
  <!-- Load the widget -->
  <script src="dist/chatbot-widget.js"></script>
</body>
</html>
```

## Customization

### Styling

Edit `src/ChatbotWidget.css` to customize:

```css
/* Change primary colors */
.chatbot-toggle-button {
  background: linear-gradient(135deg, #your-color-1 0%, #your-color-2 100%);
}

/* Adjust widget size */
.chatbot-window {
  width: 400px;  /* Default: 380px */
  height: 650px; /* Default: 600px */
}

/* Change position */
.chatbot-widget-container {
  bottom: 20px;  /* Distance from bottom */
  right: 20px;   /* Distance from right */
}
```

### Quick Actions

Modify quick action buttons in `src/ChatbotWidget.jsx`:

```jsx
<div className="chatbot-quick-actions">
  <button onClick={() => setInputMessage("Your custom query")}>
    🎯 Custom Action
  </button>
</div>
```

### Welcome Message

Change the initial greeting in `src/ChatbotWidget.jsx`:

```jsx
setMessages([
  {
    type: 'bot',
    text: "Your custom welcome message here!",
    timestamp: new Date()
  }
]);
```

## Development

### Run Development Server

```bash
npm start
```

Opens demo page at `http://localhost:3000`

### Watch Mode

```bash
npm run dev
```

Rebuilds on file changes.

## API Integration

The widget expects these endpoints from the backend:

### POST /api/chat
```json
{
  "question": "Show me photographers",
  "session_id": "unique_session_id"
}
```

Response:
```json
{
  "answer": "Here are some photographers...",
  "session_id": "unique_session_id"
}
```

### POST /api/reset
```json
{
  "session_id": "unique_session_id"
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### Widget not appearing
- Check if backend is running
- Verify `apiUrl` prop is correct
- Check browser console for errors

### Styling conflicts
- Widget uses isolated CSS classes with `chatbot-` prefix
- Check z-index if widget is hidden behind other elements

### CORS errors
- Ensure backend has CORS enabled
- Check backend is accessible from frontend domain

## License

MIT
