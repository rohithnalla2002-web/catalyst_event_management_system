import React, { useState, useEffect, useRef } from 'react';
import { FiMessageCircle, FiX, FiSend, FiRefreshCw, FiPhone, FiMail, FiMapPin, FiDollarSign, FiStar } from 'react-icons/fi';
import './ChatbotWidget.css';

const ChatbotWidget = ({ apiUrl }) => {
  const resolvedApiUrl = apiUrl || process.env.REACT_APP_CHATBOT_API || 'http://localhost:5000';
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId] = useState(() => `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          type: 'bot',
          text: "👋 Hello! I'm your wedding planning assistant. I can help you find photographers, makeup artists, decorators, caterers, and more! What are you looking for?",
          timestamp: new Date()
        }
      ]);
    }
  }, [isOpen]);

  const parseVendorInfo = (text) => {
    const vendors = [];
    const lines = text.split('\n');
    let currentVendor = null;

    for (let line of lines) {
      line = line.trim();
      if (line.match(/^(?:\d+\.\s*)?(?:Business Name:|Name:)?\s*([A-Z][^:]+?)(?:\s*-|\s*:|\s*$)/i) ||
          line.match(/^(?:\d+\.\s*)([A-Z][A-Za-z\s&]+?)(?:\s*-|\s*:)/)) {
        if (currentVendor && currentVendor.businessName) vendors.push(currentVendor);
        const match = line.match(/^(?:\d+\.\s*)?(?:Business Name:|Name:)?\s*([A-Z][^:]+?)(?:\s*-|\s*:|\s*$)/i) ||
                     line.match(/^(?:\d+\.\s*)([A-Z][A-Za-z\s&]+?)(?:\s*-|\s*:)/);
        currentVendor = { businessName: match[1].trim(), personName: '', email: '', phoneNumber: '', address: '', services: '', priceRange: '', locations: '' };
      }
      if (currentVendor) {
        if (line.match(/(?:Contact Person|Person Name):\s*(.+)/i)) currentVendor.personName = line.match(/(?:Contact Person|Person Name):\s*(.+)/i)[1].trim();
        else if (line.match(/Email:\s*(.+)/i)) currentVendor.email = line.match(/Email:\s*(.+)/i)[1].trim();
        else if (line.match(/Phone(?:\s*Number)?:\s*(.+)/i)) currentVendor.phoneNumber = line.match(/Phone(?:\s*Number)?:\s*(.+)/i)[1].trim();
        else if (line.match(/Address:\s*(.+)/i)) currentVendor.address = line.match(/Address:\s*(.+)/i)[1].trim();
        else if (line.match(/Services:\s*(.+)/i)) currentVendor.services = line.match(/Services:\s*(.+)/i)[1].trim();
        else if (line.match(/Price\s*Range:\s*(.+)/i)) currentVendor.priceRange = line.match(/Price\s*Range:\s*(.+)/i)[1].trim();
        else if (line.match(/Locations?:\s*(.+)/i)) currentVendor.locations = line.match(/Locations?:\s*(.+)/i)[1].trim();
      }
    }
    if (currentVendor && currentVendor.businessName) vendors.push(currentVendor);
    return vendors;
  };

  const renderVendorCard = (vendor, index) => {
    const isMakeupMagic = vendor.businessName.toLowerCase().includes('makeup magic');
    return (
      <div key={index} className={`vendor-card ${isMakeupMagic ? 'vendor-card-featured' : ''}`} style={{ animationDelay: `${index * 0.1}s` }}>
        {isMakeupMagic && (
          <div className="featured-badge"><FiStar /> <span>Featured</span></div>
        )}
        <div className="vendor-card-header">
          <h4 className="vendor-name">{vendor.businessName}</h4>
          {vendor.personName && <p className="vendor-person">by {vendor.personName}</p>}
        </div>
        <div className="vendor-card-body">
          {vendor.services && <div className="vendor-info-item"><span className="vendor-info-label">Services:</span><span className="vendor-info-value">{vendor.services}</span></div>}
          {vendor.priceRange && <div className="vendor-info-item vendor-price"><FiDollarSign /> <span className="vendor-info-value">{vendor.priceRange}</span></div>}
          {vendor.locations && <div className="vendor-info-item"><FiMapPin /> <span className="vendor-info-value">{vendor.locations}</span></div>}
        </div>
        <div className="vendor-card-footer">
          {vendor.phoneNumber && <a href={`tel:${vendor.phoneNumber}`} className="vendor-contact-btn"><FiPhone /><span>Call</span></a>}
          {vendor.email && <a href={`mailto:${vendor.email}`} className="vendor-contact-btn"><FiMail /><span>Email</span></a>}
        </div>
      </div>
    );
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;
    const userMessage = { type: 'user', text: inputMessage, timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);
    try {
      const response = await fetch(`${resolvedApiUrl}/api/chat`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question: inputMessage, session_id: sessionId }) });
      if (!response.ok) throw new Error('Failed to get response');
      const data = await response.json();
      const botMessage = { type: 'bot', text: data.answer, timestamp: new Date() };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = { type: 'bot', text: "I'm sorry, I encountered an error. Please try again or check if the server is running.", timestamp: new Date() };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = async () => {
    try {
      await fetch(`${resolvedApiUrl}/api/reset`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ session_id: sessionId }) });
      setMessages([{ type: 'bot', text: "Conversation reset! How can I help you with your wedding planning?", timestamp: new Date() }]);
    } catch (error) { console.error('Error resetting conversation:', error); }
  };

  const handleKeyPress = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSendMessage(); } };
  const formatTime = (date) => date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="chatbot-widget-container">
      {!isOpen && (
        <button className="chatbot-toggle-button" onClick={() => setIsOpen(true)} aria-label="Open chat">
          <FiMessageCircle size={24} />
          <span className="chatbot-badge">💬</span>
        </button>
      )}
      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <div className="chatbot-header-content">
              <div className="chatbot-avatar">💐</div>
              <div className="chatbot-header-text"><h3>Wedding Assistant</h3><p>Online</p></div>
            </div>
            <div className="chatbot-header-actions">
              <button className="chatbot-icon-button" onClick={handleReset} aria-label="Reset conversation" title="Reset conversation"><FiRefreshCw size={18} /></button>
              <button className="chatbot-icon-button" onClick={() => setIsOpen(false)} aria-label="Close chat"><FiX size={20} /></button>
            </div>
          </div>
          <div className="chatbot-messages">
            {messages.map((message, index) => {
              return (
                <div key={index} className={`chatbot-message ${message.type === 'user' ? 'user-message' : 'bot-message'}`}>
                  {message.type === 'user' ? (
                    <div className="message-content message-bubble-user"><p>{message.text}</p><span className="message-time">{formatTime(message.timestamp)}</span></div>
                  ) : (
                    <div className="message-content message-bubble-bot"><p>{message.text}</p><span className="message-time">{formatTime(message.timestamp)}</span></div>
                  )}
                </div>
              );
            })}
            {isLoading && (
              <div className="chatbot-message bot-message"><div className="message-content typing-indicator"><div className="spinner"/> <span>Typing...</span></div></div>
            )}
            <div ref={messagesEndRef} />
          </div>
          <div className="chatbot-input-container">
            <input type="text" className="chatbot-input" placeholder="Ask about wedding vendors..." value={inputMessage} onChange={(e) => setInputMessage(e.target.value)} onKeyPress={handleKeyPress} disabled={isLoading} />
            <button className="chatbot-send-button" onClick={handleSendMessage} disabled={!inputMessage.trim() || isLoading} aria-label="Send message"><FiSend size={20} /></button>
          </div>
          <div className="chatbot-quick-actions">
            <button onClick={() => setInputMessage("Show me photographers in Bengaluru")}>📸 Photographers</button>
            <button onClick={() => setInputMessage("I need makeup artists")}>💄 Makeup</button>
            <button onClick={() => setInputMessage("Show catering services")}>🍽️ Catering</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatbotWidget;
