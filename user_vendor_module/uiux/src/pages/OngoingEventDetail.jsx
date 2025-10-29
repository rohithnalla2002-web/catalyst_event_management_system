import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import '../css/pages/ongoing-event-detail.css'

const OngoingEventDetail = () => {
  const { id } = useParams()
  const [showApproveModal, setShowApproveModal] = useState(false)
  const [showRejectModal, setShowRejectModal] = useState(false)
  const [advanceAmount, setAdvanceAmount] = useState('')
  const [rejectReason, setRejectReason] = useState('')

  const handleApprove = () => {
    setShowApproveModal(true)
  }

  const handleReject = () => {
    setShowRejectModal(true)
  }

  const handleApproveConfirm = () => {
    alert(`Advance request of $${advanceAmount} sent to client`)
    setShowApproveModal(false)
    setAdvanceAmount('')
  }

  const handleRejectConfirm = () => {
    alert(`Booking rejected. Reason: ${rejectReason}`)
    setShowRejectModal(false)
    setRejectReason('')
  }

  const formatCurrency = (v) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD'}).format(v)
  }

  return (
    <div className="dashboard-content ongoing-event-detail-container">
      <div className="ongoing-event-header">
        <div className="ongoing-event-header-left">
          <Link to="/ongoing-events" className="ongoing-event-back-btn">
            <i className="fas fa-arrow-left"></i> Back to Ongoing Events
          </Link>
          <h1 className="ongoing-event-title">Wedding Reception</h1>
          <div className="ongoing-event-meta">
            <i className="fas fa-hashtag"></i>Booking ID#12345
          </div>
        </div>
        <div>
          <div className="ongoing-event-status-badge">Pending Review</div>
        </div>
      </div>

      <div className="ongoing-event-layout">
        <div>
          <div className="card ongoing-event-card">
            <h3>
              <i className="fas fa-calendar-day"></i> Event Details
            </h3>
            <div className="ongoing-event-grid">
              <div>
                <div className="ongoing-event-label">Date</div>
                <div className="ongoing-event-value">August 15, 2024</div>
              </div>
              <div>
                <div className="ongoing-event-label">Time</div>
                <div className="ongoing-event-value">6- 11)}</div>
              </div>
              <div>
                <Link to="/payments-client" className="btn btn-primary">Manage Payments</Link>
              </div>
            </div>
          </div>

          <div className="card ongoing-event-card">
            <h3>
              <i className="fas fa-sticky-note"></i> Special Notes & Requirements
            </h3>
            <div className="ongoing-event-notes">
              <div className="ongoing-event-notes-text">
                The client has requested a focus on candid shots during the reception. Also, please ensure to capture the details of the venue decor before guests arrive. A specific shot list will be provided a week before the event.
              </div>
            </div>
          </div>
        </div>

        <aside className="ongoing-event-aside">
          <div className="card ongoing-event-client-info">
            <h3>Client Information</h3>
            <div className="ongoing-event-client-header">
              <div className="ongoing-event-client-avatar">
                <img src="https://randomuser.me/api/portraits/women/65.jpg" alt="Client" />
              </div>
              <div>
                <div className="ongoing-event-client-name">Jane Doe</div>
                <div className="ongoing-event-client-email">jane.doe@email.com</div>
              </div>
            </div>
            <button className="btn btn-outline ongoing-event-message-btn">Message client</button>
          </div>
        </aside>
      </div>

      {/* Approve Modal */}
      {showApproveModal && (
        <div className="ongoing-modal">
          <div className="card ongoing-modal-content">
            <button onClick={() => setShowApproveModal(false)} className="ongoing-modal-close">×</button>
            <h2>Approve Booking</h2>
            <p>Enter an advance amount to request from the client (for confirmation).</p>
            <div className="ongoing-modal-form-group">
              <label className="ongoing-modal-label">Advance Amount</label>
              <input 
                type="number" 
                className="form-control" 
                placeholder="e.g., 200" 
                value={advanceAmount}
                onChange={(e) => setAdvanceAmount(e.target.value)}
              />
            </div>
            <div className="ongoing-modal-actions">
              <button className="btn btn-outline" onClick={() => setShowApproveModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleApproveConfirm}>Request Confirmation</button>
            </div>
          </div>
        </div>
      )}

      {/* Reject Modal */}
      {showRejectModal && (
        <div className="ongoing-modal">
          <div className="card ongoing-modal-content">
            <button onClick={() => setShowRejectModal(false)} className="ongoing-modal-close">×</button>
            <h2>Confirm Booking Rejection</h2>
            <p>Are you sure you want to reject this booking? Optionally add a reason for the client.</p>
            <div className="ongoing-modal-form-group">
              <label className="ongoing-modal-label">Reason for Rejection (optional)</label>
              <textarea 
                className="form-control" 
                rows={4} 
                placeholder="e.g., I: 'm already booked for that day."
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
              />
            </div>
            <div className="ongoing-modal-actions">
              <button className="btn btn-outline" onClick={() => setShowRejectModal(false)}>Cancel</button>
              <button className="btn btn-danger" onClick={handleRejectConfirm}>Confirm Rejection</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default OngoingEventDetail

