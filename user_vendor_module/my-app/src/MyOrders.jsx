import React, { useState, useEffect } from 'react';
import './MyOrders.css';

const MyOrders = ({ onNavigate }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [rejectingOrderId, setRejectingOrderId] = useState(null);
  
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
        alert('Please login to view your orders');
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
      alert(`Failed to load orders: ${e.message}`);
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
      alert('Please provide a reason for rejection');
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
      
      alert('Order rejected successfully');
      setShowRejectModal(false);
      setRejectReason('');
      setRejectingOrderId(null);
      fetchOrders();
    } catch (e) {
      console.error('Error rejecting order:', e);
      alert('Failed to reject order');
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
      <div className="my-orders-container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading your orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="my-orders-container">
      <div className="my-orders-header">
        <button className="back-button" onClick={() => onNavigate && onNavigate('home')}>
          <i className="fas fa-arrow-left"></i> Back to Home
        </button>
        <h1 className="page-title">
          <i className="fas fa-shopping-bag"></i> My Orders
        </h1>
        <p className="page-subtitle">Track and manage your booking requests</p>
      </div>

      {orders.length === 0 ? (
        <div className="empty-state">
          <i className="fas fa-inbox"></i>
          <h2>No Orders Yet</h2>
          <p>You haven't placed any orders yet. Start browsing our services!</p>
          <button className="btn-primary" onClick={() => onNavigate && onNavigate('vendors')}>
            Browse Services
          </button>
        </div>
      ) : (
        <div className="orders-grid">
          {orders.map((order) => {
            const statusBadge = getStatusBadge(order.status);
            return (
              <div key={order._id} className="order-card">
                <div className="order-card-header">
                  <div className="order-service-info">
                    <h3>{order.vendorServiceId?.name || 'Service'}</h3>
                    <span className="order-date">
                      <i className="fas fa-calendar"></i> {formatDate(order.createdAt)}
                    </span>
                  </div>
                  <span className={`status-badge ${statusBadge.class}`}>
                    {statusBadge.text}
                  </span>
                </div>

                <div className="order-card-body">
                  <div className="order-detail-row">
                    <span className="detail-label">
                      <i className="fas fa-store"></i> Vendor:
                    </span>
                    <span className="detail-value">{order.vendorId?.businessName || 'N/A'}</span>
                  </div>

                  {order.eventType && (
                    <div className="order-detail-row">
                      <span className="detail-label">
                        <i className="fas fa-calendar-alt"></i> Event:
                      </span>
                      <span className="detail-value">{order.eventType}</span>
                    </div>
                  )}

                  {order.eventDate && (
                    <div className="order-detail-row">
                      <span className="detail-label">
                        <i className="fas fa-clock"></i> Date:
                      </span>
                      <span className="detail-value">{formatDate(order.eventDate)}</span>
                    </div>
                  )}

                  <div className="order-detail-row">
                    <span className="detail-label">
                      <i className="fas fa-rupee-sign"></i> Amount:
                    </span>
                    <span className="detail-value price-amount">
                      {formatPrice(order.vendorServiceId?.price)}
                    </span>
                  </div>

                  {order.advanceAmount && (
                    <div className="order-detail-row highlight-row">
                      <span className="detail-label">
                        <i className="fas fa-info-circle"></i> Advance Required:
                      </span>
                      <span className="detail-value price-amount">
                        {formatPrice(order.advanceAmount)}
                      </span>
                    </div>
                  )}
                </div>

                <div className="order-card-footer">
                  <button 
                    className="btn-view-details"
                    onClick={() => handleViewOrder(order)}
                  >
                    <i className="fas fa-eye"></i> View Details
                  </button>
                  
                  {order.status === 'pending' && (
                    <button 
                      className="btn-reject"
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
        <div className="modal-overlay" onClick={() => setShowRejectModal(false)}>
          <div className="modal-content reject-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Reject Order</h2>
              <button className="modal-close" onClick={() => setShowRejectModal(false)}>
                <i className="fas fa-times"></i>
              </button>
            </div>

            <div className="modal-body">
              <p className="reject-warning">
                Are you sure you want to reject this order? Please provide a reason below.
              </p>
              <div className="form-group">
                <label htmlFor="rejectReason">Reason for Rejection:</label>
                <textarea
                  id="rejectReason"
                  className="form-control"
                  rows="4"
                  placeholder="E.g., I found another vendor, My event is cancelled, etc."
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                />
              </div>
            </div>

            <div className="modal-footer">
              <button 
                className="btn-cancel"
                onClick={() => {
                  setShowRejectModal(false);
                  setRejectReason('');
                  setRejectingOrderId(null);
                }}
              >
                Cancel
              </button>
              <button className="btn-confirm-reject" onClick={handleRejectConfirm}>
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
