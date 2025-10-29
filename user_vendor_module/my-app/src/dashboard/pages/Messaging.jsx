import { useState, useEffect, useRef } from 'react'
import '../css/pages/messaging.css'

const Messaging = ({ onNavigate }) => {
  const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";
  const [selectedChat, setSelectedChat] = useState(null)
  const [conversations, setConversations] = useState([])
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const messagesEndRef = useRef(null)
  const [sending, setSending] = useState(false)

  // Scroll to bottom function
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    fetchConversations()
    
    // Set up polling to refresh conversations every 10 seconds
    const interval = setInterval(() => {
      fetchConversations()
    }, 10000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (selectedChat && selectedChat.userId && selectedChat.vendorId) {
      fetchMessages(selectedChat.userId, selectedChat.vendorId)
    }
  }, [selectedChat])

  // Scroll to bottom when messages change
  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const fetchConversations = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        console.error('No token found')
        setLoading(false)
        return
      }

      const response = await fetch(`${API_BASE}/vendor/conversations`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      
      if (response.ok) {
        const data = await response.json()
        console.log('Conversations data:', data)
        
        // Extract vendor ID from token
        const payload = JSON.parse(atob(token.split('.')[1]))
        const currentVendorId = payload.id
        
        const formattedConversations = (data.conversations || []).map(conv => {
          // _id is the userId (the other party in the conversation)
          // currentVendorId is the logged-in vendor
          return {
            userId: conv._id,
            vendorId: currentVendorId,
            name: conv.userName || 'Unknown User',
            lastMessage: conv.lastMessage?.message || 'No message',
            time: conv.lastMessage?.createdAt 
              ? new Date(conv.lastMessage.createdAt).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
              : '',
            unread: conv.unreadCount || 0,
            online: false,
            lastMessageTime: conv.lastMessage?.createdAt || new Date()
          }
        })
        
        // Sort by last message time
        formattedConversations.sort((a, b) => new Date(b.lastMessageTime) - new Date(a.lastMessageTime))
        
        console.log('Formatted conversations:', formattedConversations)
        setConversations(formattedConversations)
        
        // If no chat is selected and there are conversations, select the first one
        if (!selectedChat && formattedConversations.length > 0) {
          setSelectedChat(formattedConversations[0])
        }
        
        setLoading(false)
      } else {
        console.error('Failed to fetch conversations:', response.status)
        setLoading(false)
      }
    } catch (error) {
      console.error('Error fetching conversations:', error)
      setLoading(false)
    }
  }

  const fetchMessages = async (userId, vendorId) => {
    try {
      console.log('Fetching messages for userId:', userId, 'vendorId:', vendorId)
      const response = await fetch(`${API_BASE}/messages/${userId}/${vendorId}`)
      if (response.ok) {
        const data = await response.json()
        console.log('Messages data:', data)
        console.log('Number of messages received:', data.messages?.length || 0)
        
        if (data.messages && Array.isArray(data.messages)) {
          setMessages(data.messages)
        } else {
          setMessages([])
        }
      } else {
        const errorData = await response.json().catch(() => ({}))
        console.error('Failed to fetch messages:', response.status, errorData)
        setMessages([])
      }
    } catch (error) {
      console.error('Error fetching messages:', error)
      setMessages([])
    }
  }

  const sendMessage = async (e) => {
    e.preventDefault()
    if (!newMessage.trim() || !selectedChat || sending) return

    const token = localStorage.getItem('token')
    setSending(true)
    
    try {
      const response = await fetch(`${API_BASE}/vendor/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          receiverId: selectedChat.userId,
          message: newMessage
        })
      })

      if (response.ok) {
        const data = await response.json()
        console.log('Message sent successfully:', data)
        
        // Add the new message to the messages array
        setMessages(prevMessages => [...prevMessages, data.message])
        setNewMessage('')
        
        // Refresh conversations to update last message
        setTimeout(() => {
          fetchConversations()
        }, 500)
      } else {
        const errorData = await response.json().catch(() => ({}))
        console.error('Failed to send message:', response.status, errorData)
        alert('Failed to send message. Please try again.')
      }
    } catch (error) {
      console.error('Error sending message:', error)
      alert('Error sending message. Please try again.')
    } finally {
      setSending(false)
    }
  }

  // Filter conversations based on search query
  const filteredConversations = conversations.filter(conv =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const selected = conversations.find(c => c.userId === selectedChat?.userId)

  if (loading) {
    return (
      <div className="dashboard-content">
        <div style={{ padding: '40px', textAlign: 'center' }}>
          <i className="fas fa-spinner fa-spin" style={{ fontSize: '2rem', color: '#1E88E5' }}></i>
          <p style={{ marginTop: '10px' }}>Loading conversations...</p>
        </div>
      </div>
    )
  }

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
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <i className="fas fa-search messaging-search-icon"></i>
          </div>
        </div>

        <div className="messaging-conversations">
          {filteredConversations.length > 0 ? (
            filteredConversations.map((chat) => (
              <div
                key={chat.userId}
                onClick={() => setSelectedChat(chat)}
                className={`messaging-chat-item ${selectedChat?.userId === chat.userId ? 'active' : ''}`}
              >
                <div className="messaging-avatar-container">
                  <div className="messaging-avatar-initials">
                    {chat.name.charAt(0).toUpperCase()}
                  </div>
                  {chat.online && (
                    <span className="messaging-online-badge"></span>
                  )}
                </div>

                <div className="messaging-chat-content">
                  <h4 className="messaging-chat-name">{chat.name}</h4>
                  <p className="messaging-chat-preview">
                    {chat.lastMessage.length > 50 
                      ? chat.lastMessage.substring(0, 50) + '...'
                      : chat.lastMessage}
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
            ))
          ) : (
            <div style={{ padding: '20px', textAlign: 'center', color: '#666' }}>
              {searchQuery ? 'No conversations found' : 'No conversations yet'}
            </div>
          )}
        </div>
      </div>

      <div className="messaging-main">
        {selected && selectedChat ? (
          <>
            <div className="messaging-chat-header">
              <div className="messaging-chat-header-left">
                <div className="messaging-chat-header-avatar-initials">
                  {selected.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="messaging-chat-header-name">{selected.name}</h3>
                  <span className={`messaging-chat-status ${selected.online ? 'online' : ''}`}>
                    {selected.online ? 'Online' : 'Offline'}
                  </span>
                </div>
              </div>
              <button className="btn btn-outline" title="Call feature coming soon">
                <i className="fas fa-phone"></i> Call
              </button>
            </div>

            <div className="messaging-chat-content">
              <div className="messaging-messages-container">
                {messages.length > 0 ? (
                  messages.map((msg) => (
                    <div key={msg._id} className={`messaging-message ${msg.senderType === 'vendor' ? 'sent' : ''}`}>
                      <p className="messaging-message-text">{msg.message}</p>
                      <span className="messaging-message-time">
                        {new Date(msg.createdAt).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                      </span>
                    </div>
                  ))
                ) : (
                  <div style={{ padding: '20px', textAlign: 'center', color: '#666' }}>
                    <i className="fas fa-comments" style={{ fontSize: '3rem', opacity: 0.3, marginBottom: '10px' }}></i>
                    <p>No messages yet. Start the conversation!</p>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </div>

            <form onSubmit={sendMessage} className="messaging-input-container">
              <input 
                type="text" 
                placeholder="Type a message..." 
                className="messaging-input-field"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                disabled={sending}
              />
              <button type="submit" className="btn btn-primary" disabled={sending || !newMessage.trim()}>
                {sending ? (
                  <i className="fas fa-spinner fa-spin"></i>
                ) : (
                  <>
                    <i className="fas fa-paper-plane"></i> Send
                  </>
                )}
              </button>
            </form>
          </>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#666', flexDirection: 'column' }}>
            <i className="fas fa-comments" style={{ fontSize: '4rem', opacity: 0.3, marginBottom: '20px' }}></i>
            <p style={{ fontSize: '1.1rem' }}>Select a conversation to start messaging</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Messaging
