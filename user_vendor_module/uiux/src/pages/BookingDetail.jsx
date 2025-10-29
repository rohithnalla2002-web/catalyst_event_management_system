import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useDashboard } from '../contexts/DashboardContext.jsx'
import '../css/pages/booking-detail.css'

const BookingDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { bookings, services, updateBooking } = useDashboard()
  
  const [booking, setBooking] = useState(null)
  const [showApproveModal, setShowApproveModal] = useState(false)
  const [showRejectModal, setShowRejectModal] = useState(false)
  const [showApproveConfirmModal, setShowApproveConfirmModal] = useState(false)
  const [showRejectConfirmModal, setShowRejectConfirmModal] = useState(false)
  const [advanceAmount, setAdvanceAmount] = useState('')
  const [rejectReason, setRejectReason] = useState('')
  const [approvedAmount, setApprovedAmount] = useState('')

  useEffect(() => {
    // For demo, use mock data based on id
    const mockBookings = [
      {
        id:'1',
        client:'John Doe',
        clientEmail:'john.doe@email.com',
        clientAvatar:'https://randomuser.me/api/portraits/men/32.jpg',
        title:'Wedding Reception',
          bookingId:'#12345',
        date:'August 15, 2024',
        time:'6:00 PM - 11:00 PM',
        location:'The Grand Ballroom, 123 Main Street, Anytown, USA',
        service:'Premium Photography Package — Includes full-day coverage, two photographers, and a digital album.',
        cost:'$1,200.00',
        status:'pending',
        notes:'The client has requested a focus on candid shots during the reception. Also, please ensure to capture the details of the venue decor before guests arrive. A specific shot list will be provided a week before the event.'
      },
      {
        id:'2',
        client:'Sarah Johnson',
        clientEmail:'sarah.j@email.com',
        clientAvatar:'https://randomuser.me/api/portraits/women/44.jpg',
        title:'Event Catering',
        bookingId:'#12346',
        date:'August 20, 2024',
        time:'5:00 PM - 10:00 PM',
        location:'Grand Plaza Hotel',
        service:'Premium Catering Service',
        cost:'$800.00',
        status:'pending',
        notes:'Vegetarian options required. Please coordinate with venue for setup time.'
      },
      {
        id:'3',
              client:'Michael Brown',
        clientEmail:'m.brown@email.com',
        clientAvatar:'https://randomuser.me/api/portraits/men/67.jpg',
        title:'Venue Decoration',
        bookingId:'#12347',
        date:'August 25, 2024',
        time:'9:00 AM - 6:00 PM',
        location:'The Garden Hall',
        service:'Complete venue decoration package',
        cost:'$500.00',
        status:'confirmed',
        notes:'Focus on modern minimalist theme with floral arrangements.'
      }
    ]

    const bookingData = mockBookings.find(b => b.id === id) || mockBookings[0]
    setBooking(bookingData)
  }, [id])

  if (booking) {
    return (
      <div className="dashboard-content">
        <h1>Loading...</h1>
      </div>
    )
  }

  const handleApprove = () => {
    setShowApproveModal(true)
  }

  const handleApproveConfirm = () => {
    if (advanceAmount) {
      alert('Please enter an advance amount')
      return
    }
    setApprovedAmount(advanceAmount)
    setShowApproveModal(false)
    setShowApproveConfirmModal(true)
    updateBooking(booking.id, { status:'confirmed'})
  }

  const handleReject = () => {
    setShowRejectModal(true)
  }

  const handleRejectConfirm = () => {
    if (booking.status === 'pending') {
      updateBooking(booking.id, { status:'rejected'})
      setShowRejectModal(false)
      setShowRejectConfirmModal(true)
    }
  }

  const handleCancel = () => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      updateBooking(booking.id, { status:'cancelled'})
      alert('Booking cancelled')
      navigate('/bookings')
    }
  }

  const handleRequestReschedule = () => {
    alert('Reschedule request functionality coming soon')
  }

  const handleMessageClient = () => {
    alert(`Opening messaging with ${booking.client}`)
  }

  return (
    <div className="dashboard-content booking-detail-container">
      <div className="booking-detail-content-header">
        <div>
          <Link to="/bookings" className="btn btn-outline btn-sm booking-detail-back-btn">
            <i className="fas fa-arrow-left"></i> Back to Bookings
          </Link>
          <h1 className="booking-detail-title">{booking.title}</h1>
          <div className="booking-detail-meta">
            <i className="fas fa-hashtag"></i>
            Booking ID:{booking.bookingId}
          </div>
        </div>
        <div>
          <span className={`booking-detail-status-badge ${booking.status === 'pending' ? 'pending' : booking.status === 'confirmed' ? 'confirmed' : 'rejected'}`}>
            {booking.status === 'pending' ? 'Pending Review' : booking.status === 'confirmed' ? 'Confirmed' : 'Rejected'}
          </span>
        </div>
      </div>

      {/* Approve Modal */}
      {showApproveModal && (
        <div className="booking-detail-modal">
          <div className="booking-detail-modal-content">
            <button className="booking-detail-close-btn" onClick={() => setShowApproveModal(false)}>×</button>
            <h2 className="booking-detail-modal-title">Approve Booking</h2>
            <p className="booking-detail-modal-text">Enter an advance amount to request from the client (for confirmation).</p>
            <div style={{ marginTop: '12px' }}>
              <label className="booking-detail-modal-label">Advance Amount</label>
              <input type="number" placeholder="e.g., 200" value={advanceAmount} onChange={(e) => setAdvanceAmount(e.target.value)} className="form-control booking-detail-modal-input" />
            </div>
            <div className="booking-detail-modal-actions">
              <button onClick={() => setShowApproveModal(false)} className="btn btn-outline">Cancel</button>
              <button onClick={handleApproveConfirm} className="btn btn-primary">Request Confirmation</button>
            </div>
          </div>
        </div>
      )}

      {/* Reject Modal */}
      {showRejectModal && (
        <div className="booking-detail-modal">
          <div className="booking-detail-modal-content">
            <button className="booking-detail-close-btn" onClick={() => setShowRejectModal(false)}>×</button>
            <h2 className="booking-detail-modal-title">Confirm Booking Rejection</h2>
            <p className="booking-detail-modal-text">Are you sure you want to reject this booking? Optionally add a reason for the client.</p>
            <div style={{ marginTop: '12px' }}>
              <label className="booking-detail-modal-label">Reason for Rejection (optional)</label>
              <textarea value={rejectReason} onChange={(e) => setRejectReason(e.target.value)} placeholder="e.g., I: 'm already booked for that day." className="form-control booking-detail-modal-textarea" rows={4} />
            </div>
            <div className="booking-detail-modal-actions">
              <button onClick={() => setShowRejectModal(false)} className="btn btn-outline">Cancel</button>
              <button onClick={handleRejectConfirm} className="btn btn-danger">Confirm Rejection</button>
            </div>
          </div>
        </div>
      )}

      {/* Approve Confirmation Modal */}
      {showApproveConfirmModal && (
        <div className="booking-detail-modal">
          <div className="booking-detail-modal-content">
            <button className="booking-detail-close-btn" onClick={() => setShowApproveConfirmModal(false)}>×</button>
            <h2 className="booking-detail-modal-title">Advance Request Sent</h2>
            <p className="booking-detail-modal-text">A request for an advance of <strong style={{ color: 'var(--text-primary)' }}>${advanceAmount || '0.00'}</strong> has been sent to the client for confirmation.</p>
            <div className="booking-detail-confirm-modal-actions">
              <button onClick={() => setShowApproveConfirmModal(false)} className="btn btn-primary">Done</button>
            </div>
          </div>
        </div>
      )}

      {/* Reject Confirmation Modal */}
      {showRejectConfirmModal && (
        <div className="booking-detail-modal">
          <div className="booking-detail-modal-content">
            <button className="booking-detail-close-btn" onClick={() => setShowRejectConfirmModal(false)}>×</button>
            <h2 className="booking-detail-modal-title">Booking Rejected</h2>
            <p>The following rejection notice was recorded for the client:</p>
            <div className="booking-detail-rejection-card">
              <div className="booking-detail-rejection-row">
                <span className="booking-detail-rejection-label">User Name</span>
                <span className="booking-detail-rejection-value">-</span>
              </div>
              <div className="booking-detail-rejection-row">
                <span className="booking-detail-rejection-label">Service Requested</span>
                <span className="booking-detail-rejection-value">{booking.title}</span>
              </div>
              <div className="booking-detail-rejection-row">
                <span className="booking-detail-rejection-label">Date & Time</span>
                <span className="booking-detail-rejection-value">{booking.date} {booking.time}</span>
              </div>
              <div className="booking-detail-rejection-reason">
                <div className="booking-detail-rejection-label">Reason for Rejection</div>
                <div className="booking-detail-rejection-reason-text">{rejectReason || '-'}</div>
              </div>
            </div>
            <div className="booking-detail-modal-actions-split">
              <Link to="/bookings" className="btn btn-primary">View All Requests</Link>
              <button onClick={() => setShowRejectConfirmModal(false)} className="btn btn-outline">Dismiss</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default BookingDetail
