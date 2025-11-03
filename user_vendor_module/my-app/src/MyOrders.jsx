import React, { useState, useEffect } from 'react';
import './my-orders.css';
import { usePopup } from './utils/popup';

const MyOrders = ({ onNavigate }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [rejectingOrderId, setRejectingOrderId] = useState(null);
  const { showError, showSuccess, showWarning } = usePopup();
  
  const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('token');
      console.log('Token exists:', !!token);
      console.log('API Base:', API_BASE);
      
      if (!token) {
        showWarning('Please login to view your orders', 'Login Required');
        onNavigate && onNavigate('login');
        return;
      }

      console.log('Fetching orders from:', `${API_BASE}/user/orders`);
      const res = await fetch(`${API_BASE}/user/orders`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      console.log('Response status:', res.status);
      const data = await res.json();
      console.log('Response data:', data);
      
      if (!res.ok) {
        console.error('API Error:', data);
        throw new Error(data.message || 'Failed to fetch orders');
      }
      
      console.log('Orders fetched:', data.orders?.length || 0);
      setOrders(data.orders || []);
    } catch (e) {
      console.error('Error fetching orders:', e);
      showError(`Failed to load orders: ${e.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleViewOrder = (order) => {
    // Navigate to order detail page instead of showing modal
    onNavigate && onNavigate(`order-detail-${order._id}`);
  };

  const handleRejectClick = (orderId) => {
    setRejectingOrderId(orderId);
    setShowRejectModal(true);
  };

  const handleRejectConfirm = async () => {
    if (!rejectReason.trim()) {
      showWarning('Please provide a reason for rejection', 'Reason Required');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_BASE}/user/orders/${rejectingOrderId}/reject`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ reason: rejectReason })
      });

      const data = await res.json();
      
      if (!res.ok) throw new Error(data.message || 'Failed to reject order');
      
      showSuccess('Order rejected successfully');
      setShowRejectModal(false);
      setRejectReason('');
      setRejectingOrderId(null);
      fetchOrders();
    } catch (e) {
      console.error('Error rejecting order:', e);
      showError('Failed to reject order');
    }
  };


  const getStatusBadge = (status) => {
    switch(status) {
      case 'pending':
        return { text: 'Under Review', class: 'status-pending' };
      case 'accepted':
        return { text: 'Accepted', class: 'status-accepted' };
      case 'rejected':
        return { text: 'Rejected', class: 'status-rejected' };
      case 'confirmed':
        return { text: 'Confirmed', class: 'status-confirmed' };
      default:
        return { text: status, class: 'status-pending' };
    }
  };

  const formatPrice = (price) => {
    if (!price) return '₹0';
    const numericValue = parseFloat(price.toString().replace(/[^\d.]/g, ''));
    if (isNaN(numericValue)) return price;
    return `₹${numericValue.toLocaleString('en-IN')}`;
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Date not set';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { 
      day: '2-digit', 
      month: 'short', 
      year: 'numeric' 
    });
  };

  if (loading) {
    return (
      <div className="mo-page">
        <div className="mo-loading">
          <div className="mo-spinner"></div>
          <p>Loading your orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mo-page">
      <div className="mo-header">
        <button className="mo-back" onClick={() => onNavigate && onNavigate('home')}>
          <i className="fas fa-arrow-left"></i> Back to Home
        </button>
        <h1 className="mo-title">
          <i className="fas fa-shopping-bag"></i> My Orders
        </h1>
        <p className="mo-subtitle">Track and manage your booking requests</p>
      </div>

      {orders.length === 0 ? (
        <div className="mo-empty">
          <i className="fas fa-inbox"></i>
          <h2>No Orders Yet</h2>
          <p>You haven't placed any orders yet. Start browsing our services!</p>
          <button className="mo-btn mo-btn--primary" onClick={() => onNavigate && onNavigate('vendors')}>
            Browse Services
          </button>
        </div>
      ) : (
        <div className="mo-grid">
          {orders.map((order) => {
            const statusBadge = getStatusBadge(order.status);
            return (
              <div key={order._id} className="mo-card">
                <div className="mo-card__header">
                  <div className="mo-card__service">
                    <h3>{order.vendorServiceId?.name || 'Service'}</h3>
                    <span className="mo-card__date">
                      <i className="fas fa-calendar"></i> {formatDate(order.createdAt)}
                    </span>
                  </div>
                  <span className={`mo-status ${statusBadge.class}`}>
                    {statusBadge.text}
                  </span>
                </div>

                <div className="mo-card__body">
                  <div className="mo-row">
                    <span className="mo-label">
                      <i className="fas fa-store"></i> Vendor:
                    </span>
                    <span className="mo-value">{order.vendorId?.businessName || 'N/A'}</span>
                  </div>

                  {order.eventType && (
                    <div className="mo-row">
                      <span className="mo-label">
                        <i className="fas fa-calendar-alt"></i> Event:
                      </span>
                      <span className="mo-value">{order.eventType}</span>
                    </div>
                  )}

                  {order.eventDate && (
                    <div className="mo-row">
                      <span className="mo-label">
                        <i className="fas fa-clock"></i> Date:
                      </span>
                      <span className="mo-value">{formatDate(order.eventDate)}</span>
                    </div>
                  )}

                  <div className="mo-row">
                    <span className="mo-label">
                      <i className="fas fa-rupee-sign"></i> Amount:
                    </span>
                    <span className="mo-value mo-price">
                      {formatPrice(order.vendorServiceId?.price)}
                    </span>
                  </div>

                  {order.advanceAmount && (
                    <div className="mo-row mo-row--highlight">
                      <span className="mo-label">
                        <i className="fas fa-info-circle"></i> Advance Required:
                      </span>
                      <span className="mo-value mo-price">
                        {formatPrice(order.advanceAmount)}
                      </span>
                    </div>
                  )}
                </div>

                <div className="mo-card__footer">
                  <button 
                    className="mo-btn mo-btn--primary"
                    onClick={() => handleViewOrder(order)}
                  >
                    <i className="fas fa-eye"></i> View Details
                  </button>
                  
                  {order.status === 'pending' && (
                    <button 
                      className="mo-btn mo-btn--danger"
                      onClick={() => handleRejectClick(order._id)}
                    >
                      <i className="fas fa-times"></i> Reject
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Reject Modal */}
      {showRejectModal && (
        <div className="mo-modal" onClick={() => setShowRejectModal(false)}>
          <div className="mo-modal__content mo-modal__content--sm" onClick={(e) => e.stopPropagation()}>
            <div className="mo-modal__header">
              <h2>Reject Order</h2>
              <button className="mo-modal__close" onClick={() => setShowRejectModal(false)}>
                <i className="fas fa-times"></i>
              </button>
            </div>

            <div className="mo-modal__body">
              <p className="mo-reject__warn">
                Are you sure you want to reject this order? Please provide a reason below.
              </p>
              <div className="mo-form__group">
                <label htmlFor="rejectReason">Reason for Rejection:</label>
                <textarea
                  id="rejectReason"
                  className="mo-input"
                  rows="4"
                  placeholder="E.g., I found another vendor, My event is cancelled, etc."
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                />
              </div>
            </div>

            <div className="mo-modal__footer">
              <button 
                className="mo-btn mo-btn--muted"
                onClick={() => {
                  setShowRejectModal(false);
                  setRejectReason('');
                  setRejectingOrderId(null);
                }}
              >
                Cancel
              </button>
              <button className="mo-btn mo-btn--danger" onClick={handleRejectConfirm}>
                <i className="fas fa-check"></i> Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyOrders;
