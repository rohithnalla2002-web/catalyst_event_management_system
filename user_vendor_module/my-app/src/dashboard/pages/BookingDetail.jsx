import { useState, useEffect } from 'react'
import React from 'react'
import '../css/pages/booking-detail.css'
import { usePopup } from '../../utils/popup'

const BookingDetail = ({ bookingId, onBack, onNavigate }) => {
  const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";
  const [booking, setBooking] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showApproveModal, setShowApproveModal] = useState(false)
  const [showRejectModal, setShowRejectModal] = useState(false)
  const [showApproveConfirmModal, setShowApproveConfirmModal] = useState(false)
  const [showRejectConfirmModal, setShowRejectConfirmModal] = useState(false)
  const [advanceAmount, setAdvanceAmount] = useState('')
  const [rejectReason, setRejectReason] = useState('')
  const { showError, showSuccess, showWarning, showInfo, showConfirm } = usePopup()

  useEffect(() => {
    if (bookingId) {
      fetchBookingDetail(bookingId)
    }
  }, [bookingId])

  // Debug useEffect for modal states
  useEffect(() => {
    console.log('Modal states:', { showApproveModal, showRejectModal, showApproveConfirmModal, showRejectConfirmModal })
  }, [showApproveModal, showRejectModal, showApproveConfirmModal, showRejectConfirmModal])

  const fetchBookingDetail = async (id) => {
    setLoading(true)
    try {
      const token = localStorage.getItem('token')
      const res = await fetch(`${API_BASE}/vendor-orders/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      const data = await res.json()
      
      if (!res.ok) throw new Error(data.message || 'Failed to load booking')
      setBooking(data.order)
    } catch (e) {
      console.error('Error fetching booking:', e)
    } finally {
      setLoading(false)
    }
  }

  const handleApprove = () => {
    setShowApproveModal(true)
  }

  const handleApproveConfirm = async () => {
    if (!advanceAmount || advanceAmount === '0') {
      showWarning('Please enter an advance amount', 'Amount Required')
      return
    }

    try {
      const token = localStorage.getItem('token')
      
      // Get the total amount from the service price
      const totalAmount = booking.vendorServiceId?.price 
        ? parseFloat(booking.vendorServiceId.price.toString().replace(/[^\d.]/g, ''))
        : advanceAmount * 2 // Default to 2x advance amount if price not available
      
      const res = await fetch(`${API_BASE}/vendor-orders/${booking._id}`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ 
          status: 'accepted',
          advanceAmount: parseFloat(advanceAmount),
          totalAmount: totalAmount
        })
      })

      if (res.ok) {
        setShowApproveModal(false)
        setShowApproveConfirmModal(true)
        fetchBookingDetail(booking._id)
      }
    } catch (e) {
      console.error('Error approving booking:', e)
      showError('Failed to approve booking')
    }
  }

  const handleReject = () => {
    setShowRejectModal(true)
  }

  const handleRejectConfirm = async () => {
    try {
      const token = localStorage.getItem('token')
      const res = await fetch(`${API_BASE}/vendor-orders/${booking._id}`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status: 'rejected' })
      })

      if (res.ok) {
        setShowRejectModal(false)
        setShowRejectConfirmModal(true)
        fetchBookingDetail(booking._id)
      }
    } catch (e) {
      console.error('Error rejecting booking:', e)
      showError('Failed to reject booking')
    }
  }

  const handleMessageClient = () => {
    showInfo(`Opening messaging with ${booking?.fromName}`, 'Messaging')
  }

  const handleManagePayments = () => {
    // Navigate to payments-client page with the booking ID
    if (onNavigate) {
      onNavigate(`payments-client-${bookingId}`)
    }
  }

  const handleRequestReschedule = () => {
    showInfo('Request reschedule functionality coming soon', 'Coming Soon')
  }

  const handleCancel = () => {
    showConfirm(
      'Are you sure you want to cancel this booking?',
      'Cancel Booking',
      () => {
        showSuccess('Booking cancelled')
      },
      () => {}
    )
  }

  if (loading) {
    return (
      <div className="dashboard-content">
        <div style={{ padding: '40px', textAlign: 'center' }}>Loading booking details...</div>
      </div>
    )
  }

  if (!booking) {
    return (
      <div className="dashboard-content">
        <div style={{ padding: '40px', textAlign: 'center', color: '#666' }}>
          Booking not found
        </div>
      </div>
    )
  }

  const getStatusDisplay = (status) => {
    switch(status) {
      case 'pending': return { text: 'Pending Review', class: 'pending' }
      case 'accepted': return { text: 'Accepted', class: 'confirmed' }
      case 'rejected': return { text: 'Rejected', class: 'rejected' }
      case 'confirmed': return { text: 'Confirmed', class: 'confirmed-stamp' }
      default: return { text: status, class: 'pending' }
    }
  }

  const statusDisplay = getStatusDisplay(booking.status)

  // Format date as DD/MM/YYYY
  const formatDate = (dateString) => {
    if (!dateString) return 'Date not set'
    const date = new Date(dateString)
    const day = String(date.getDate()).padStart(2, '0')
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const year = date.getFullYear()
    return `${day}/${month}/${year}`
  }

  // Format price
  const formatPrice = (price) => {
    if (!price) return '$0.00'
    // Extract numeric value from string like "₹80,000 per day" or "80000"
    const numericValue = parseFloat(price.toString().replace(/[^\d.]/g, ''))
    if (isNaN(numericValue)) return price // Return as-is if can't parse
    return `$${numericValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  }

  return (
    <div className="dashboard-content">
      {/* Header */}
      <div className="booking-detail-header">
        <div>
          <h1 className="booking-detail-title">{booking.eventType || booking.vendorServiceId?.name || 'Booking Request'}</h1>
          <div className="booking-meta">
            <i className="fas fa-hashtag"></i>
            Booking ID: #{booking._id.slice(-8).toUpperCase()}
          </div>
        </div>
        {booking.status === 'confirmed' && (
          <div className="confirmed-stamp-container">
            <div className="confirmed-stamp">
              <i className="fas fa-check-circle"></i>
              <span>CONFIRMED</span>
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="grid-container two-col-360">
        {/* Left Column */}
        <div>
          {/* Event Details Card */}
          <div className="card">
            <h3>
              <i className="fas fa-calendar-day"></i>
              Event Details
            </h3>
            <div className="grid-container col-2" style={{ gap: '12px', marginTop: '12px' }}>
              <div>
                <div className="form-hint">DATE</div>
                <div style={{ fontWeight: '600', marginTop: '6px', color: '#2c3e50' }}>
                  {formatDate(booking.eventDate)}
                </div>
              </div>
              <div>
                <div className="form-hint">TIME</div>
                <div style={{ fontWeight: '600', marginTop: '6px', color: '#2c3e50' }}>
                  {booking.eventTime || 'Time not set'}
                </div>
              </div>
            </div>
            <div style={{ marginTop: '12px' }}>
              <div className="form-hint">LOCATION</div>
              <div style={{ fontWeight: '600', marginTop: '6px', color: '#2c3e50' }}>
                Location not set
              </div>
            </div>
          </div>

          {/* Service Details Card */}
          <div className="card" style={{ marginTop: '16px' }}>
            <h3>
              <i className="fas fa-concierge-bell"></i>
              Service Details
            </h3>
            <div style={{ marginTop: '10px' }}>
              <div style={{ fontWeight: '600', color: '#2c3e50', fontSize: '1.05rem' }}>
                {booking.fromName}
              </div>
              <div style={{ color: '#7f8c8d', fontSize: '0.95rem', marginTop: '4px' }}>
                {booking.eventType || 'Event'}
              </div>
            </div>
            <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <div>
                <div className="form-hint">TOTAL COST</div>
                <div className="price-highlight" style={{ marginTop: '8px' }}>
                  {formatPrice(booking.vendorServiceId?.price)}
                </div>
              </div>
              <button onClick={handleManagePayments} className="btn btn-primary btn-sm">
                MANAGE PAYMENTS
              </button>
            </div>
          </div>

          {/* Special Notes & Requirements Card */}
          <div className="card" style={{ marginTop: '16px' }}>
            <h3>
              <i className="fas fa-sticky-note"></i>
              Special Notes & Requirements
            </h3>
            <div style={{ marginTop: '10px', color: '#2c3e50', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              {booking.message || 'No special notes provided'}
            </div>
          </div>
        </div>

        {/* Right Column (Sidebar) */}
        <aside>
          {/* Client Information Card */}
          <div className="card">
            <h3>Client Information</h3>
            <div style={{ display: 'flex', gap: '14px', alignItems: 'center', marginTop: '16px' }}>
              <div className="avatar-lg">
                {booking.fromName.charAt(0).toUpperCase()}
              </div>
              <div>
                <div style={{ fontWeight: '700', color: '#2c3e50', fontSize: '1.05rem' }}>
                  {booking.fromName}
                </div>
                <div style={{ color: '#7f8c8d', fontSize: '0.9rem', marginTop: '4px' }}>
                  {booking.fromEmail}
                </div>
                {booking.fromPhone && (
                  <div style={{ color: '#7f8c8d', fontSize: '0.9rem', marginTop: '2px' }}>
                    {booking.fromPhone}
                  </div>
                )}
              </div>
            </div>
            <div style={{ marginTop: '20px' }}>
              <button onClick={handleMessageClient} className="btn btn-outline" style={{ width: '100%' }}>
                MESSAGE CLIENT
              </button>
            </div>
          </div>

          {/* Actions Card */}
          <div className="card" style={{ marginTop: '16px' }}>
            <h3>Actions</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '16px' }}>
              {booking.status === 'pending' && (
                <>
                  <button onClick={handleApprove} className="btn btn-primary">
                    APPROVE BOOKING
                  </button>
                  <button onClick={handleReject} className="btn btn-outline">
                    REJECT BOOKING
                  </button>
                  <button onClick={handleRequestReschedule} className="btn btn-primary">
                    REQUEST RESCHEDULE
                  </button>
                  <button onClick={handleCancel} className="btn btn-danger">
                    CANCEL BOOKING
                  </button>
                </>
              )}
              {booking.status === 'accepted' && (
                <div className="success-message">
                  This booking has been accepted
                </div>
              )}
              {booking.status === 'rejected' && (
                <div className="error-message">
                  This booking has been rejected
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>

      {/* Modals - Same as before */}
      {showApproveModal && (
        <div className="booking-detail-modal" onClick={(e) => {
          if (e.target.classList.contains('booking-detail-modal')) {
            setShowApproveModal(false)
          }
        }}>
          <div className="booking-detail-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="booking-detail-close-btn" onClick={() => setShowApproveModal(false)}>×</button>
            <h2>Accept Booking</h2>
            <p>Enter an advance amount to request from the client (for confirmation).</p>
            <div style={{ marginTop: '12px' }}>
              <label className="form-hint">Advance Amount (₹)</label>
              <input
                type="number"
                placeholder="e.g., 2000"
                value={advanceAmount}
                onChange={(e) => setAdvanceAmount(e.target.value)}
                className="form-control"
                style={{ marginTop: '6px' }}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '18px' }}>
              <button onClick={() => setShowApproveModal(false)} className="btn btn-outline">Cancel</button>
              <button onClick={handleApproveConfirm} className="btn btn-primary">Request Confirmation</button>
            </div>
          </div>
        </div>
      )}

      {showRejectModal && (
        <div className="booking-detail-modal" onClick={(e) => {
          if (e.target.classList.contains('booking-detail-modal')) {
            setShowRejectModal(false)
          }
        }}>
          <div className="booking-detail-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="booking-detail-close-btn" onClick={() => setShowRejectModal(false)}>×</button>
            <h2>Confirm Booking Rejection</h2>
            <p>Are you sure you want to reject this booking? Optionally add a reason for the client.</p>
            <div style={{ marginTop: '12px' }}>
              <label className="form-hint">Reason for Rejection (optional)</label>
              <textarea
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="e.g., I'm already booked for that day."
                className="form-control"
                rows={4}
                style={{ marginTop: '6px' }}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '18px' }}>
              <button onClick={() => setShowRejectModal(false)} className="btn btn-outline">Cancel</button>
              <button onClick={handleRejectConfirm} className="btn btn-danger">Confirm Rejection</button>
            </div>
          </div>
        </div>
      )}

      {showApproveConfirmModal && (
        <div className="booking-detail-modal" onClick={(e) => {
          if (e.target.classList.contains('booking-detail-modal')) {
            setShowApproveConfirmModal(false)
          }
        }}>
          <div className="booking-detail-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="booking-detail-close-btn" onClick={() => setShowApproveConfirmModal(false)}>×</button>
            <h2>Booking Accepted</h2>
            <p style={{ color: '#7f8c8d' }}>
              A request for an advance of <strong style={{ color: '#2c3e50' }}>₹{advanceAmount || '0.00'}</strong> has been sent to the client for confirmation.
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
              <button onClick={() => { setShowApproveConfirmModal(false); onBack && onBack(); }} className="btn btn-primary">Done</button>
            </div>
          </div>
        </div>
      )}

      {showRejectConfirmModal && (
        <div className="booking-detail-modal" onClick={(e) => {
          if (e.target.classList.contains('booking-detail-modal')) {
            setShowRejectConfirmModal(false)
          }
        }}>
          <div className="booking-detail-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="booking-detail-close-btn" onClick={() => setShowRejectConfirmModal(false)}>×</button>
            <h2>Booking Rejected</h2>
            <p>The booking has been rejected.</p>
            <div className="booking-detail-rejection-card">
              <div className="booking-detail-rejection-row">
                <strong>Client:</strong>
                <span>{booking.fromName}</span>
              </div>
              <div className="booking-detail-rejection-row">
                <strong>Service:</strong>
                <span>{booking.vendorServiceId?.name || 'N/A'}</span>
              </div>
              <div className="booking-detail-rejection-row">
                <strong>Date:</strong>
                <span>
                  {formatDate(booking.eventDate)} {booking.eventTime && ` at ${booking.eventTime}`}
                </span>
              </div>
              {rejectReason && (
                <div className="booking-detail-rejection-reason">
                  <div className="booking-detail-rejection-label">Reason:</div>
                  <div style={{ marginTop: '6px', color: '#7f8c8d' }}>{rejectReason}</div>
                </div>
              )}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '16px' }}>
              <button onClick={() => { setShowRejectConfirmModal(false); onBack && onBack(); }} className="btn btn-primary">
                View All Requests
              </button>
              <button onClick={() => setShowRejectConfirmModal(false)} className="btn btn-outline">
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default BookingDetail

