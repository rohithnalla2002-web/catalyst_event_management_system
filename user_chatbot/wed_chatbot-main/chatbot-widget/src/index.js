import React from 'react';
import ReactDOM from 'react-dom/client';
import ChatbotWidget from './ChatbotWidget.jsx';

// Export for use in other React applications
export { ChatbotWidget };

// If you want to use it as a standalone widget
if (typeof window !== 'undefined') {
  window.ChatbotWidget = ChatbotWidget;
  
  // Auto-initialize if there's a div with id 'wedding-chatbot'
  const initChatbot = () => {
    const container = document.getElementById('wedding-chatbot');
    if (container) {
      const apiUrl = container.getAttribute('data-api-url') || 'http://localhost:5000';
      const root = ReactDOM.createRoot(container);
      root.render(<ChatbotWidget apiUrl={apiUrl} />);
    }
  };

  // Initialize on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initChatbot);
  } else {
    initChatbot();
  }
}
