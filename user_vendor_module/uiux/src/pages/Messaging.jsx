import { useState } from 'react'
import '../css/pages/messaging.css'

const Messaging = () => {
  const [selectedChat, setSelectedChat] = useState('1')

  const conversations = [
    { id: '1', name: 'Sarah Johnson', lastMessage: 'Thank you for the amazing photos', time: '2h ago', unread: 2, online: true },
    { id: '2', name: 'Michael Brown', lastMessage: 'Can we schedule for next week?', time: '5h ago', unread: 1, online: false },
    { id: '3', name: 'Emily Davis', lastMessage: 'Perfect timing, see you then', time: '1d ago', unread: 0, online: true },
  ]

  const selected = conversations.find(c => c.id === selectedChat)

  return (
    <div className="dashboard-content messaging-container">
      <div className="messaging-sidebar">
        <div className="messaging-header">
          <h2>Messages</h2>
          <div className="messaging-search-container">
            <input 
              type="text" 
              placeholder="Search conversations..." 
              className="messaging-search-input"
            />
            <i className="fas fa-search messaging-search-icon"></i>
          </div>
        </div>

        <div className="messaging-conversations">
          {conversations.map((chat) => (
            <div
              key={chat.id}
              onClick={() => setSelectedChat(chat.id)}
              className={`messaging-chat-item ${selectedChat === chat.id ? 'active' : ''}`}
            >
              <div className="messaging-avatar-container">
                <img 
                  src={`https://randomuser.me/api/portraits/${chat.id % 2 === 0 ? 'women' : 'men'}/${30 + parseInt(chat.id)}.jpg`}
                  alt={chat.name}
                  width="48"
                  height="48"
                  className="messaging-avatar"
                />
                {chat.online && (
                  <span className="messaging-online-badge"></span>
                )}
              </div>

              <div className="messaging-chat-content">
                <h4 className="messaging-chat-name">{chat.name}</h4>
                <p className="messaging-chat-preview">
                  {chat.lastMessage}
                </p>
              </div>

              <div className="messaging-chat-meta">
                <span className="messaging-chat-time">{chat.time}</span>
                {chat.unread > 0 && (
                  <span className="messaging-unread-badge">
                    {chat.unread}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="messaging-main">
        {selected && (
          <>
            <div className="messaging-chat-header">
              <div className="messaging-chat-header-left">
                <img 
                  src={`https://randomuser.me/api/portraits/${selected.id % 2 === 0 ? 'women' : 'men'}/1.jpg`}
                  alt={selected.name}
                  width="40"
                  height="40"
                  className="messaging-chat-header-avatar"
                />
                <div>
                  <h3 className="messaging-chat-header-name">{selected.name}</h3>
                  <span className={`messaging-chat-status ${selected.online ? 'online' : ''}`}>
                    {selected.online ? 'Online' : 'Offline'}
                  </span>
                </div>
              </div>
              <button className="btn btn-outline">
                <i className="fas fa-phone"></i> Call
              </button>
            </div>

            <div className="messaging-chat-content">
              <div className="messaging-messages-container">
                <div className="messaging-message">
                  <p className="messaging-message-text">Hello I wanted to thank you for the amazing work on the wedding photos.</p>
                  <span className="messaging-message-time">2 hours ago</span>
                </div>
                <div className="messaging-message sent">
                  <p className="messaging-message-text">Thank you so much I: 'm really glad you loved them.</p>
                  <span className="messaging-message-time">1 hour ago</span>
                </div>
              </div>
            </div>

            <div className="messaging-input-container">
              <input 
                type="text" 
                placeholder="Type a message..." 
                className="messaging-input-field"
              />
              <button className="btn btn-primary">
                <i className="fas fa-paper-plane"></i> Send
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Messaging
