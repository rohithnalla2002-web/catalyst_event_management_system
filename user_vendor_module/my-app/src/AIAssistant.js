import React, { useState } from 'react';
import './AIAssistant.css';

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  const toggleAssistant = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="ai-assistant-container">
      {isOpen && (
        <div className="ai-assistant-popup">
          <button className="close-button" onClick={toggleAssistant}>×</button>
          <iframe 
            src="https://platform.kore.ai/xo-webclient/098fcd0151504d8ba08e9bd6c344e13487ab4235035c4cb880118676f2ace69bst7f?lang=en"
            className="kore-iframe"
            title="Kore.ai Assistant"
            allow="microphone"
          ></iframe>
        </div>
      )}
      <div className="ai-assistant-icon" onClick={toggleAssistant}>
        <img 
          src="/ai-assistant-icon.svg" 
          alt="AI Assistant" 
          className={isOpen ? 'active' : ''}
        />
      </div>
    </div>
  );
};

export default AIAssistant;