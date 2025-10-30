import React, { useState, useEffect } from 'react';
import './OrderDetailPage.css';

const OrderDetailPage = ({ orderId, onNavigate }) => {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [paymentMode, setPaymentMode] = useState('UPI');
  const [latestPaymentId, setLatestPaymentId] = useState(null);
  const [vendorPayoutMethods, setVendorPayoutMethods] = useState([]);
  const [loadingPayoutMethods, setLoadingPayoutMethods] = useState(false);
  
  const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";

  useEffect(() => {
    if (orderId) {
      fetchOrderDetails();
    }
  }, [orderId]);

  const fetchOrderDetails = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('Please login to view order details');
        onNavigate && onNavigate('login');
        return;
      }

      const res = await fetch(`${API_BASE}/user/orders/${orderId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.message || 'Failed to fetch order');
      
      setOrder(data.order);
    } catch (e) {
      console.error('Error fetching order:', e);
      alert('Failed to load order details');
    } finally {
      setLoading(false);
    }
  };

  const fetchVendorPayoutMethods = async (vendorId) => {
    if (!vendorId) return;
    try {
      setLoadingPayoutMethods(true);
      const response = await fetch(`${API_BASE}/payout-methods/vendor/${vendorId}`);
      if (response.ok) {
        const data = await response.json();
        setVendorPayoutMethods(data.payoutMethods || []);
      }
    } catch (error) {
      console.error('Error fetching vendor payout methods:', error);
    } finally {
      setLoadingPayoutMethods(false);
    }
  };

  const handlePayNow = () => {
    setShowPaymentModal(true);
    // Fetch vendor payout methods when opening payment modal
    if (order?.vendorId) {
      // Handle both populated object and ObjectId string
      const vendorId = typeof order.vendorId === 'object' ? order.vendorId._id : order.vendorId;
      if (vendorId) {
        fetchVendorPayoutMethods(vendorId);
      }
    }
  };

  const handleConfirmPayment = async () => {
    try {
      const token = localStorage.getItem('token');
      
      // Create payment record
      const res = await fetch(`${API_BASE}/payments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          bookingId: order._id,
          amount: order.advanceAmount,
          paymentType: 'Advance',
          paymentMode: paymentMode,
          paymentStatus: 'Successful',
          notes: `Advance payment for ${order.vendorServiceId?.name}`
        })
      });

      const data = await res.json();
      
      if (!res.ok) throw new Error(data.message || 'Failed to process payment');
      
      // Store the payment ID for invoice/receipt
      setLatestPaymentId(data.payment?._id || data.paymentId);
      
      setShowPaymentModal(false);
      setShowConfirmModal(true);
      
      // Refresh order details
      setTimeout(() => {
        fetchOrderDetails();
      }, 2000);
    } catch (e) {
      console.error('Error processing payment:', e);
      alert(`Failed to process payment: ${e.message}`);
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
      <div className="order-detail-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading order details...</p>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="order-detail-page">
        <div className="error-state">
          <i className="fas fa-exclamation-circle"></i>
          <h2>Order Not Found</h2>
          <button className="btn-primary" onClick={() => onNavigate && onNavigate('my-orders')}>
            Back to My Orders
          </button>
        </div>
      </div>
    );
  }

  const statusBadge = getStatusBadge(order.status);

  return (
    <div className="order-detail-page">
      {/* Header */}
      <div className="page-header">
        <button className="back-button" onClick={() => onNavigate && onNavigate('my-orders')}>
          <i className="fas fa-arrow-left"></i> Back to Orders
        </button>
        <div className="header-content">
          <h1 className="page-title">Order Details</h1>
          <p className="page-subtitle">Booking ID: #{order._id.slice(-8).toUpperCase()}</p>
        </div>
        <div className={`status-badge-large ${statusBadge.class}`}>
          {statusBadge.text}
        </div>
      </div>

      {/* Main Content */}
      <div className="order-detail-content">
        {/* Order Info Card */}
        <div className="detail-card">
          <div className="card-header">
            <h2><i className="fas fa-shopping-bag"></i> Order Information</h2>
          </div>
          <div className="card-body">
            <div className="info-grid">
              <div className="info-item">
                <span className="info-label">Service Name:</span>
                <span className="info-value">{order.vendorServiceId?.name || 'N/A'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Service Type:</span>
                <span className="info-value">{order.vendorServiceId?.type || 'N/A'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Order Date:</span>
                <span className="info-value">{formatDate(order.createdAt)}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Total Amount:</span>
                <span className="info-value price-value">{formatPrice(order.vendorServiceId?.price)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Vendor Information Card */}
        <div className="detail-card">
          <div className="card-header">
            <h2><i className="fas fa-store"></i> Vendor Information</h2>
          </div>
          <div className="card-body">
            <div className="info-grid">
              <div className="info-item">
                <span className="info-label">Business Name:</span>
                <span className="info-value">{order.vendorId?.businessName || 'N/A'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Contact Person:</span>
                <span className="info-value">{order.vendorId?.contactName || 'N/A'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Email:</span>
                <span className="info-value">{order.vendorId?.email || 'N/A'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Phone:</span>
                <span className="info-value">{order.vendorId?.phone || 'N/A'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">City:</span>
                <span className="info-value">{order.vendorId?.city || 'N/A'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Event Details Card */}
        <div className="detail-card">
          <div className="card-header">
            <h2><i className="fas fa-calendar-check"></i> Event Details</h2>
          </div>
          <div className="card-body">
            <div className="info-grid">
              {order.eventType && (
                <div className="info-item">
                  <span className="info-label">Event Type:</span>
                  <span className="info-value">{order.eventType}</span>
                </div>
              )}
              {order.eventDate && (
                <div className="info-item">
                  <span className="info-label">Event Date:</span>
                  <span className="info-value">{formatDate(order.eventDate)}</span>
                </div>
              )}
              {order.eventTime && (
                <div className="info-item">
                  <span className="info-label">Event Time:</span>
                  <span className="info-value">{order.eventTime}</span>
                </div>
              )}
              {order.guestCount && (
                <div className="info-item">
                  <span className="info-label">Guest Count:</span>
                  <span className="info-value">{order.guestCount}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Message Card */}
        {order.message && (
          <div className="detail-card">
            <div className="card-header">
              <h2><i className="fas fa-comment"></i> Your Message</h2>
            </div>
            <div className="card-body">
              <p className="message-text">{order.message}</p>
            </div>
          </div>
        )}

        {/* Payment Request Card */}
        {order.advanceAmount && (
          <div className="detail-card payment-card">
            <div className="card-header">
              <h2><i className="fas fa-credit-card"></i> Payment Required</h2>
            </div>
            <div className="card-body">
              <p className="payment-notice">
                Vendor has requested an advance payment to confirm your booking.
              </p>
              <div className="payment-details">
                <div className="payment-row">
                  <span className="payment-label">Advance Amount:</span>
                  <span className="payment-amount">{formatPrice(order.advanceAmount)}</span>
                </div>
                <div className="payment-row">
                  <span className="payment-label">Total Amount:</span>
                  <span className="payment-amount">{formatPrice(order.vendorServiceId?.price)}</span>
                </div>
              </div>
              {!order.advancePaid ? (
                <button className="btn-pay-now" onClick={handlePayNow}>
                  <i className="fas fa-credit-card"></i> Pay Advance Now
                </button>
              ) : (
                <div className="payment-success">
                  <i className="fas fa-check-circle"></i>
                  <span>Advance payment completed successfully!</span>
                  <div style={{ display: 'flex', gap: '10px', marginTop: '12px' }}>
                    <button 
                      className="btn-outline"
                      onClick={() => {
                        const orderId = order._id;
                        window.open(`?page=invoice&orderId=${orderId}`, '_blank');
                      }}
                      style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', padding: '8px 16px' }}
                    >
                      <i className="fas fa-file-invoice"></i> View Invoice
                    </button>
                    <button 
                      className="btn-outline"
                      onClick={() => {
                        const orderId = order._id;
                        window.open(`?page=receipt&orderId=${orderId}`, '_blank');
                      }}
                      style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', padding: '8px 16px' }}
                    >
                      <i className="fas fa-receipt"></i> View Receipt
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Rejection Reason */}
        {order.rejectionReason && (
          <div className="detail-card rejection-card">
            <div className="card-header">
              <h2><i className="fas fa-times-circle"></i> Rejection Reason</h2>
            </div>
            <div className="card-body">
              <p className="rejection-text">{order.rejectionReason}</p>
            </div>
          </div>
        )}
      </div>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="modal-overlay" onClick={() => setShowPaymentModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Confirm Payment</h2>
              <button className="modal-close" onClick={() => setShowPaymentModal(false)}>
                <i className="fas fa-times"></i>
              </button>
            </div>

            <div className="modal-body">
              <div className="payment-summary">
                <div className="summary-row">
                  <span className="summary-label">Service:</span>
                  <span className="summary-value">{order.vendorServiceId?.name}</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">Vendor:</span>
                  <span className="summary-value">{order.vendorId?.businessName}</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">Payment Type:</span>
                  <span className="summary-value">Advance Payment</span>
                </div>
                <div className="summary-row amount-row">
                  <span className="summary-label">Amount:</span>
                  <span className="summary-value">{formatPrice(order.advanceAmount)}</span>
                </div>
              </div>

              {/* Vendor Payout Details */}
              {vendorPayoutMethods.length > 0 && (
                <div className="vendor-payout-details" style={{ 
                  marginBottom: '20px', 
                  padding: '16px', 
                  backgroundColor: '#f8f9fa', 
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb'
                }}>
                  <h4 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600', color: '#2a2f45' }}>
                    <i className="fas fa-info-circle" style={{ marginRight: '8px' }}></i>
                    Send payment to the following details:
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {vendorPayoutMethods.map((method) => (
                      <div key={method._id} style={{
                        padding: '12px',
                        backgroundColor: 'white',
                        borderRadius: '6px',
                        border: '1px solid #e5e7eb'
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
                          <span style={{ fontSize: '13px', fontWeight: '600', color: '#1E88E5' }}>
                            {method.type}
                          </span>
                          <span style={{ fontSize: '12px', color: '#6b7280' }}>
                            {method.label}
                          </span>
                        </div>
                        <div style={{ fontSize: '14px', color: '#2a2f45', marginTop: '4px', fontFamily: 'monospace' }}>
                          {method.details}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {loadingPayoutMethods && (
                <div style={{ marginBottom: '20px', padding: '12px', textAlign: 'center', color: '#6b7280', fontSize: '14px' }}>
                  Loading payment details...
                </div>
              )}

              <div className="form-group">
                <label htmlFor="paymentMode">Payment Method:</label>
                <select
                  id="paymentMode"
                  className="form-control"
                  value={paymentMode}
                  onChange={(e) => setPaymentMode(e.target.value)}
                >
                  <option value="UPI">UPI</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="Card">Credit/Debit Card</option>
                  <option value="Cash">Cash</option>
                </select>
              </div>

              <p className="payment-warning">
                <i className="fas fa-exclamation-triangle"></i>
                By clicking "Confirm & Pay", you agree to proceed with this payment.
              </p>
            </div>

            <div className="modal-footer">
              <button 
                className="btn-cancel"
                onClick={() => setShowPaymentModal(false)}
              >
                Cancel
              </button>
              <button 
                className="btn-confirm-pay"
                onClick={handleConfirmPayment}
              >
                <i className="fas fa-check"></i> Confirm & Pay
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showConfirmModal && (
        <div className="modal-overlay" onClick={() => {
          setShowConfirmModal(false);
          onNavigate && onNavigate('my-orders');
        }}>
          <div className="modal-content success-modal" onClick={(e) => e.stopPropagation()}>
            <div className="success-icon">
              <i className="fas fa-check-circle"></i>
            </div>
            <h2>Payment Successful!</h2>
            <p className="success-message">
              Your advance payment of {formatPrice(order?.advanceAmount)} has been processed successfully.
            </p>
            <p className="success-note">
              Your booking is now confirmed. The vendor will contact you shortly.
            </p>
            
            {/* View Invoice and Receipt Buttons */}
            <div style={{ display: 'flex', gap: '10px', marginTop: '20px', justifyContent: 'center' }}>
              <button 
                className="btn-outline"
                onClick={() => {
                  window.open(`?page=invoice&paymentId=${latestPaymentId}&orderId=${order?._id}`, '_blank');
                }}
                style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <i className="fas fa-file-invoice"></i> View Invoice
              </button>
              <button 
                className="btn-outline"
                onClick={() => {
                  window.open(`?page=receipt&paymentId=${latestPaymentId}&orderId=${order?._id}`, '_blank');
                }}
                style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <i className="fas fa-receipt"></i> View Receipt
              </button>
            </div>

            <button 
              className="btn-primary"
              onClick={() => {
                setShowConfirmModal(false);
                onNavigate && onNavigate('my-orders');
              }}
              style={{ marginTop: '16px' }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderDetailPage;


