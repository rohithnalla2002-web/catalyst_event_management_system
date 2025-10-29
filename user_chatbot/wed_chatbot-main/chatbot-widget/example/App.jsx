import React from 'react';
import ChatbotWidget from '../src/ChatbotWidget';

function App() {
  return (
    <div className="App">
      <header style={{ 
        padding: '40px', 
        textAlign: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white'
      }}>
        <h1>Wedding Planning Website</h1>
        <p>Find the perfect vendors for your special day</p>
      </header>

      <main style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
        <section style={{ marginBottom: '40px' }}>
          <h2>Welcome to Your Dream Wedding</h2>
          <p>
            We help you find the best wedding vendors in your area. From photographers 
            to caterers, makeup artists to decorators - we've got you covered!
          </p>
        </section>

        <section style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '20px'
        }}>
          <div style={{ 
            padding: '20px', 
            border: '1px solid #e2e8f0', 
            borderRadius: '8px',
            background: 'white'
          }}>
            <h3>📸 Photography</h3>
            <p>Capture your special moments with professional photographers</p>
          </div>
          <div style={{ 
            padding: '20px', 
            border: '1px solid #e2e8f0', 
            borderRadius: '8px',
            background: 'white'
          }}>
            <h3>💄 Makeup</h3>
            <p>Look stunning on your big day with expert makeup artists</p>
          </div>
          <div style={{ 
            padding: '20px', 
            border: '1px solid #e2e8f0', 
            borderRadius: '8px',
            background: 'white'
          }}>
            <h3>🎨 Decor</h3>
            <p>Transform your venue with beautiful decorations</p>
          </div>
          <div style={{ 
            padding: '20px', 
            border: '1px solid #e2e8f0', 
            borderRadius: '8px',
            background: 'white'
          }}>
            <h3>🍽️ Catering</h3>
            <p>Delight your guests with delicious food and beverages</p>
          </div>
        </section>

        <section style={{ marginTop: '40px', textAlign: 'center' }}>
          <p style={{ fontSize: '18px', color: '#667eea' }}>
            💬 Need help? Click the chat button in the bottom right corner!
          </p>
        </section>
      </main>

      {/* Chatbot Widget - Always visible */}
      <ChatbotWidget apiUrl="http://localhost:5000" />
    </div>
  );
}

export default App;
