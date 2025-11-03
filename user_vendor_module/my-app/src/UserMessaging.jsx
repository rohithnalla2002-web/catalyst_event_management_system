import React, { useEffect, useMemo, useRef, useState } from 'react';
import './dashboard/css/pages/messaging.css';

const UserMessaging = ({ onNavigate }) => {
  const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:4000/api';
  const [conversations, setConversations] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [showChatView, setShowChatView] = useState(false);
  const messagesEndRef = useRef(null);

  const userId = useMemo(() => {
    // decode token or use a stored payload id if present
    try {
      const token = localStorage.getItem('token');
      if (!token) return null;
      // Lightweight decode: JWT middle part
      const [, payload] = token.split('.');
      if (!payload) return null;
      const data = JSON.parse(atob(payload));
      return data.id || data._id || null;
    } catch {
      return null;
    }
  }, []);

  useEffect(() => {
    const fetchConversations = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          onNavigate && onNavigate('login');
          return;
        }
        // Build conversations from the user's orders (one per vendor/service)
        const res = await fetch(`${API_BASE}/user/orders`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Failed to load conversations');
        const orders = data.orders || [];
        const convMap = new Map();
        orders.forEach((o) => {
          const vendor = typeof o.vendorId === 'object' ? o.vendorId : { _id: o.vendorId };
          const key = `${vendor?._id || ''}_${o.vendorServiceId?._id || ''}`;
          if (!convMap.has(key)) {
            convMap.set(key, {
              vendorId: vendor?._id,
              vendorName: vendor?.businessName || 'Vendor',
              serviceName: o.vendorServiceId?.name || 'Service',
              lastUpdatedAt: o.updatedAt || o.createdAt,
            });
          }
        });
        const convs = Array.from(convMap.values()).sort((a, b) => new Date(b.lastUpdatedAt) - new Date(a.lastUpdatedAt));
        setConversations(convs);
        if (convs.length > 0) {
          setSelectedChat(convs[0]);
          setShowChatView(true);
        }
      } catch (e) {
        console.error('Conversations error:', e);
        setConversations([]);
      } finally {
        setLoading(false);
      }
    };
    fetchConversations();
  }, [API_BASE, onNavigate]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const fetchMessages = async () => {
      if (!selectedChat || !userId) return;
      try {
        const res = await fetch(`${API_BASE}/messages/${userId}/${selectedChat.vendorId}`);
        if (res.ok) {
          const data = await res.json();
          setMessages(Array.isArray(data.messages) ? data.messages : []);
          scrollToBottom();
        }
      } catch (e) {
        console.error('Fetch messages error:', e);
      }
    };
    fetchMessages();
  }, [API_BASE, selectedChat, userId]);

  useEffect(() => { scrollToBottom(); }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedChat) return;
    try {
      setSending(true);
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_BASE}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          senderId: userId,
          vendorId: selectedChat.vendorId,
          senderType: 'user',
          message: newMessage.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.message) {
        setMessages((prev) => [...prev, data.message]);
        setNewMessage('');
      }
    } catch (e) {
      console.error('Send message error:', e);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="messaging-container">
      {/* Sidebar - Services/Vendors */}
      <div className={`messaging-sidebar ${showChatView ? 'mobile-hidden' : ''}`}>
        <div className="messaging-header">
          <div className="messaging-header-top">
            <h2>Messaging</h2>
          </div>
          <div className="messaging-search-container">
            <i className="fas fa-search messaging-search-icon-left" />
            <input className="messaging-search-input" placeholder="Search services or vendors" />
          </div>
        </div>

        <div className="messaging-conversations">
          {loading ? (
            <div style={{ padding: '16px', textAlign: 'center', color: '#6b7280' }}>Loading...</div>
          ) : conversations.length === 0 ? (
            <div className="messaging-empty-state">
              <i className="fas fa-inbox" />
              <p>No conversations yet</p>
            </div>
          ) : (
            conversations.map((c) => (
              <div
                key={`${c.vendorId}-${c.serviceName}`}
                className={`messaging-chat-item ${selectedChat?.vendorId === c.vendorId && selectedChat?.serviceName === c.serviceName ? 'active' : ''}`}
                onClick={() => { setSelectedChat(c); setShowChatView(true); }}
              >
                <div className="messaging-avatar-container">
                  <div className="messaging-avatar-initials">{(c.vendorName || 'V').slice(0, 2).toUpperCase()}</div>
                </div>
                <div className="messaging-chat-content">
                  <div className="messaging-chat-header-row">
                    <h4 className="messaging-chat-name">{c.serviceName}</h4>
                  </div>
                  <div className="messaging-chat-footer-row">
                    <p className="messaging-chat-preview">{c.vendorName}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Chat View */}
      <div className={`messaging-main ${showChatView ? 'mobile-show' : ''}`}>
        {selectedChat ? (
          <>
            <div className="messaging-chat-header">
              <button className="messaging-back-btn mobile-only" onClick={() => setShowChatView(false)}>
                <i className="fas fa-arrow-left" />
              </button>
              <div className="messaging-chat-header-left">
                <div className="messaging-chat-header-avatar-initials">{(selectedChat.vendorName || 'V').slice(0,1).toUpperCase()}</div>
                <div>
                  <h3 className="messaging-chat-header-name">{selectedChat.serviceName}</h3>
                  <div className="messaging-chat-status">{selectedChat.vendorName}</div>
                </div>
              </div>
            </div>

            <div className="messaging-chat-messages">
              <div className="messaging-messages-container">
                {messages.length > 0 ? (
                  messages.map((msg, idx) => (
                    <div key={idx} className={`messaging-message ${msg.senderType === 'user' ? 'sent' : 'received'}`}>
                      <div className="messaging-message-bubble">
                        <p className="messaging-message-text">{msg.message}</p>
                        <div className="messaging-message-time">{new Date(msg.createdAt).toLocaleString()}</div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="messaging-empty-chat">
                    <i className="fas fa-comments" />
                    <p>No messages yet. Start the conversation!</p>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </div>

            <form className="messaging-input-container" onSubmit={handleSend}>
              <button type="button" className="messaging-attach-btn"><i className="fas fa-paperclip" /></button>
              <input
                className="messaging-input-field"
                placeholder="Type your message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
              />
              <button type="submit" className={`messaging-send-btn ${!newMessage.trim() ? 'disabled' : ''}`} disabled={sending || !newMessage.trim()}>
                <i className="fas fa-paper-plane" />
              </button>
            </form>
          </>
        ) : (
          <div className="messaging-empty-chat">
            <i className="fas fa-comments" />
            <p>Select a conversation to begin</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserMessaging;


