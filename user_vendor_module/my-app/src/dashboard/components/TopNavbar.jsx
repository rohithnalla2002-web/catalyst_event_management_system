import React, { useState, useEffect, useRef } from 'react';
import './TopNavbar.css';

const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:5001/api';

const TopNavbar = ({ onMenuClick, onNavigate }) => {
  const authName = localStorage.getItem('authName') || 'Vendor';
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);
  const [loading, setLoading] = useState(true);
  const notificationRef = useRef(null);
  const readNotifications = useRef(new Set()); // Track read notifications in memory
  
  // Fetch notifications
  const fetchNotifications = async () => {
    try {
      const token = localStorage.getItem('vendorToken');
      if (!token) return;
      
      const res = await fetch(`${API_BASE}/vendor/notifications`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (res.ok) {
        const data = await res.json();
        // Filter out notifications that have been marked as read in memory
        const filteredNotifications = data.notifications.map(notif => ({
          ...notif,
          isRead: readNotifications.current.has(notif.id) || notif.isRead
        }));
        
        // Recalculate unread count
        const unread = filteredNotifications.filter(n => !n.isRead).length;
        
        setNotifications(filteredNotifications);
        setUnreadCount(unread);
      }
    } catch (error) {
      console.error('Error fetching notifications:', error);
    } finally {
      setLoading(false);
    }
  };
  
  // Mark notifications as read
  const markAsRead = async (notificationIds, type) => {
    try {
      const token = localStorage.getItem('vendorToken');
      if (!token) return;
      
      // Mark in memory immediately
      notificationIds.forEach(id => readNotifications.current.add(id));
      
      // Update local state
      const updatedNotifications = notifications.map(notif => {
        if (notificationIds.includes(notif.id)) {
          return { ...notif, isRead: true };
        }
        return notif;
      });
      
      const unread = updatedNotifications.filter(n => !n.isRead).length;
      setNotifications(updatedNotifications);
      setUnreadCount(unread);
      
      // Update on server
      await fetch(`${API_BASE}/vendor/notifications/read`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ notificationIds, type })
      });
    } catch (error) {
      console.error('Error marking notifications as read:', error);
    }
  };
  
  // Handle notification click
  const handleNotificationClick = (notification) => {
    // Mark as read
    if (!notification.isRead) {
      markAsRead([notification.id], notification.type);
    }
    
    // Navigate based on type (using the same format as Sidebar)
    if (notification.type === 'booking') {
      onNavigate && onNavigate('bookings');
    } else if (notification.type === 'message') {
      onNavigate && onNavigate('messaging');
    } else if (notification.type === 'payment') {
      onNavigate && onNavigate('payments');
    }
    
    setShowNotifications(false);
  };
  
  // Mark all as read
  const markAllAsRead = () => {
    const unreadIds = notifications.filter(n => !n.isRead).map(n => n.id);
    if (unreadIds.length > 0) {
      markAsRead(unreadIds, 'all');
    }
  };
  
  // Close notification dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  
  // Fetch notifications on mount and set interval
  useEffect(() => {
    fetchNotifications();
    
    // Refresh notifications every 30 seconds
    const interval = setInterval(fetchNotifications, 30000);
    
    return () => clearInterval(interval);
  }, []);
  
  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };
  
  // Get notification icon
  const getNotificationIcon = (type) => {
    switch (type) {
      case 'booking':
        return 'fas fa-calendar-check';
      case 'message':
        return 'fas fa-envelope';
      case 'payment':
        return 'fas fa-money-bill-wave';
      default:
        return 'fas fa-bell';
    }
  };
  
  return (
    <nav className="top-navbar">
      <button className="sidebar-toggle d-md-none" onClick={onMenuClick}>
        <i className="fas fa-bars"></i>
      </button>
      
      <div className="search-bar">
        <i className="fas fa-search"></i>
        <input type="text" placeholder="Search..." />
      </div>
      
      <div className="user-menu">
        <div className="notification-wrapper" ref={notificationRef}>
          <div 
            className="notification-icon" 
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <i className="fas fa-bell"></i>
            {unreadCount > 0 && (
              <span className="notification-badge">
                {unreadCount > 99 ? '99+' : unreadCount}
              </span>
            )}
          </div>
          
          {showNotifications && (
            <div className="notification-dropdown">
              <div className="notification-header">
                <h3>Notifications</h3>
                {unreadCount > 0 && (
                  <button 
                    className="mark-all-read-btn"
                    onClick={markAllAsRead}
                  >
                    Mark all as read
                  </button>
                )}
              </div>
              
              <div className="notification-list">
                {loading ? (
                  <div className="notification-loading">
                    <i className="fas fa-spinner fa-spin"></i> Loading...
                  </div>
                ) : notifications.length === 0 ? (
                  <div className="notification-empty">
                    <i className="fas fa-bell-slash"></i>
                    <p>No notifications</p>
                  </div>
                ) : (
                  notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`notification-item ${!notification.isRead ? 'unread' : ''}`}
                      onClick={() => handleNotificationClick(notification)}
                    >
                      <div className="notification-icon-wrapper">
                        <i className={getNotificationIcon(notification.type)}></i>
                      </div>
                      <div className="notification-content">
                        <div className="notification-title">{notification.title}</div>
                        <div className="notification-message">{notification.message}</div>
                        <div className="notification-time">{formatDate(notification.createdAt)}</div>
                      </div>
                      {!notification.isRead && (
                        <div className="notification-unread-dot"></div>
                      )}
                    </div>
                  ))
                )}
              </div>
              
              {notifications.length > 0 && (
                <div className="notification-footer">
                  <button 
                    className="view-all-btn"
                    onClick={() => {
                      onNavigate && onNavigate('bookings');
                      setShowNotifications(false);
                    }}
                  >
                    View All
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
        
        <div className="user-profile">
          <div className="user-avatar">
            <img 
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(authName)}&background=1E88E5&color=fff`}
              alt="User Avatar" 
            />
          </div>
          <span className="user-name">{authName}</span>
        </div>
      </div>
    </nav>
  );
};

export default TopNavbar;
