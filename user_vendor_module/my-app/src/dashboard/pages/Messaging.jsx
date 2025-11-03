import { useState, useEffect, useRef } from 'react'
import '../css/pages/messaging.css'
import { usePopup } from '../../utils/popup'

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
  const [showChatView, setShowChatView] = useState(false) // Mobile: control chat view
  const { showError } = usePopup()

  // Scroll to bottom function
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    fetchConversations()
    
    // Set up polling to refresh conversations every 10 seconds
    const interval = setInterval(() => {
      fetchConversations()
      if (selectedChat) {
        fetchMessages(selectedChat.userId, selectedChat.vendorId)
      }
    }, 10000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (selectedChat && selectedChat.userId && selectedChat.vendorId) {
      fetchMessages(selectedChat.userId, selectedChat.vendorId)
      // On mobile, show chat view when chat is selected
      if (window.innerWidth <= 768) {
        setShowChatView(true)
      }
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
          return {
            userId: conv._id,
            vendorId: currentVendorId,
            name: conv.userName || 'Unknown User',
            lastMessage: conv.lastMessage?.message || 'No message',
            time: conv.lastMessage?.createdAt 
              ? formatMessageTime(new Date(conv.lastMessage.createdAt))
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
        
        // On desktop, if no chat is selected and there are conversations, select the first one
        if (!selectedChat && formattedConversations.length > 0 && window.innerWidth > 768) {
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
        showError('Failed to send message. Please try again.')
      }
    } catch (error) {
      console.error('Error sending message:', error)
      showError('Error sending message. Please try again.')
    } finally {
      setSending(false)
    }
  }

  // Format message time for display
  const formatMessageTime = (date) => {
    const now = new Date()
    const msgDate = new Date(date)
    const diffMs = now - msgDate
    const diffDays = Math.floor(diffMs / 86400000)
    
    if (diffDays === 0) {
      return msgDate.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
    } else if (diffDays === 1) {
      return 'Yesterday'
    } else if (diffDays < 7) {
      return msgDate.toLocaleDateString('en-US', { weekday: 'short' })
    } else {
      return msgDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    }
  }

  // Filter conversations based on search query
  const filteredConversations = conversations.filter(conv =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const selected = conversations.find(c => c.userId === selectedChat?.userId)

  // Handle back button on mobile
  const handleBackToList = () => {
    setShowChatView(false)
  }

  if (loading) {
    return (
      <div className="dashboard-content messaging-loading">
        <div className="messaging-loading-content">
          <i className="fas fa-spinner fa-spin"></i>
          <p>Loading conversations...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="dashboard-content messaging-container">
      {/* User List Sidebar */}
      <div className={`messaging-sidebar ${showChatView ? 'mobile-hidden' : ''}`}>
        <div className="messaging-header">
          <div className="messaging-header-top">
            <h2>Messages</h2>
            <button className="messaging-new-chat-btn" title="New chat">
              <i className="fas fa-plus"></i>
            </button>
          </div>
          <div className="messaging-search-container">
            <i className="fas fa-search messaging-search-icon-left"></i>
            <input 
              type="text" 
              placeholder="Search conversations..." 
              className="messaging-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="messaging-conversations">
          {filteredConversations.length > 0 ? (
            filteredConversations.map((chat) => (
              <div
                key={chat.userId}
                onClick={() => {
                  setSelectedChat(chat)
                  if (window.innerWidth <= 768) {
                    setShowChatView(true)
                  }
                }}
                className={`messaging-chat-item ${selectedChat?.userId === chat.userId ? 'active' : ''}`}
              >
                <div className="messaging-avatar-container">
                  <div className="messaging-avatar-initials">
                    {chat.name.charAt(0).toUpperCase()}
                  </div>
                  {chat.unread > 0 && (
                    <span className="messaging-unread-indicator"></span>
                  )}
                </div>

                <div className="messaging-chat-content">
                  <div className="messaging-chat-header-row">
                    <h4 className="messaging-chat-name">{chat.name}</h4>
                    <span className="messaging-chat-time">{chat.time}</span>
                  </div>
                  <div className="messaging-chat-footer-row">
                    <p className="messaging-chat-preview">
                      {chat.lastMessage.length > 40 
                        ? chat.lastMessage.substring(0, 40) + '...'
                        : chat.lastMessage}
                    </p>
                    {chat.unread > 0 && (
                      <span className="messaging-unread-badge">
                        {chat.unread > 99 ? '99+' : chat.unread}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="messaging-empty-state">
              <i className="fas fa-comments"></i>
              <p>{searchQuery ? 'No conversations found' : 'No conversations yet'}</p>
            </div>
          )}
        </div>
      </div>

      {/* Chat View */}
      <div className={`messaging-main ${showChatView ? 'mobile-show' : ''}`}>
        {selected && selectedChat ? (
          <>
            <div className="messaging-chat-header">
              <div className="messaging-chat-header-left">
                <button 
                  className="messaging-back-btn mobile-only"
                  onClick={handleBackToList}
                >
                  <i className="fas fa-arrow-left"></i>
                </button>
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
              <div className="messaging-chat-header-actions">
                <button className="messaging-header-btn" title="Call feature coming soon">
                  <i className="fas fa-phone"></i>
                </button>
                <button className="messaging-header-btn" title="Video call feature coming soon">
                  <i className="fas fa-video"></i>
                </button>
                <button className="messaging-header-btn" title="More options">
                  <i className="fas fa-ellipsis-v"></i>
                </button>
              </div>
            </div>

            <div className="messaging-chat-messages">
              <div className="messaging-messages-container">
                {messages.length > 0 ? (
                  messages.map((msg, index) => {
                    const prevMessage = index > 0 ? messages[index - 1] : null
                    const showDateDivider = !prevMessage || 
                      new Date(msg.createdAt).toDateString() !== new Date(prevMessage.createdAt).toDateString()
                    
                    return (
                      <div key={msg._id}>
                        {showDateDivider && (
                          <div className="messaging-date-divider">
                            <span>{new Date(msg.createdAt).toLocaleDateString('en-US', { 
                              weekday: 'long', 
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric' 
                            })}</span>
                          </div>
                        )}
                        <div className={`messaging-message ${msg.senderType === 'vendor' ? 'sent' : 'received'}`}>
                          <div className="messaging-message-bubble">
                            <p className="messaging-message-text">{msg.message}</p>
                            <span className="messaging-message-time">
                              {new Date(msg.createdAt).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                              {msg.senderType === 'vendor' && (
                                <i className="fas fa-check-double messaging-message-status"></i>
                              )}
                            </span>
                          </div>
                        </div>
                      </div>
                    )
                  })
                ) : (
                  <div className="messaging-empty-chat">
                    <i className="fas fa-comments"></i>
                    <p>No messages yet. Start the conversation!</p>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </div>

            <form onSubmit={sendMessage} className="messaging-input-container">
              <button 
                type="button" 
                className="messaging-attach-btn"
                title="Attach file"
              >
                <i className="fas fa-paperclip"></i>
              </button>
              <input 
                type="text" 
                placeholder="Type a message..." 
                className="messaging-input-field"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                disabled={sending}
              />
              <button 
                type="submit" 
                className={`messaging-send-btn ${!newMessage.trim() ? 'disabled' : ''}`}
                disabled={sending || !newMessage.trim()}
              >
                {sending ? (
                  <i className="fas fa-spinner fa-spin"></i>
                ) : (
                  <i className="fas fa-paper-plane"></i>
                )}
              </button>
            </form>
          </>
        ) : (
          <div className="messaging-empty-chat-view">
            <div className="messaging-empty-chat-content">
              <i className="fas fa-comments"></i>
              <h3>Select a conversation</h3>
              <p>Choose a conversation from the list to start messaging</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Messaging
