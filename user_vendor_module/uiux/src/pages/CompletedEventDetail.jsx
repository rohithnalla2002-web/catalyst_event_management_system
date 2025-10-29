import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import '../css/pages/completed-event-detail.css'

const CompletedEventDetail = () => {
  const { id } = useParams()
  const [showPaymentModal, setShowPaymentModal] = useState(false)

  const formatCurrency = (v) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD'}).format(v)
  }

  return (
    <div className="dashboard-content completed-event-detail-wrapper">
      <div className="completed-event-header">
        <div>
          <Link to="/completed-events" className="btn btn-outline btn-sm completed-event-back-button">
            <i className="fas fa-arrow-left"></i> Back to Completed Events
          </Link>
          <h1 className="completed-event-title">Wedding Reception</h1>
          <div className="completed-event-meta">
            <i className="fas fa-hashtag"></i>Booking ID#12345
          </div>
        </div>
        <div>
          <div className="completed-stamp">Completed</div>
          <div className="completed-status-badge">Settled</div>
        </div>
      </div>

      <div className="completed-event-content">
        <div>
          <div className="card completed-event-card">
            <h3>
              <i className="fas fa-calendar-day"></i> Event Details
            </h3>
            <div className="completed-event-details-grid">
              <div>
                <div className="completed-event-detail-label">Date</div>
                <div className="completed-event-detail-value">August 15, 2024</div>
              </div>
              <div>
                <div className="completed-event-detail-label">Time</div>
                <div className="completed-event-detail-value">6- 11)}</div>
              </div>
              <div>
                <Link to="/payments-client" className="btn btn-primary completed-event-manage-payments">Manage Payments</Link>
              </div>
            </div>
          </div>

          <div className="card completed-event-card">
            <h3 className="notes">
              <i className="fas fa-sticky-note"></i> Special Notes & Requirements
            </h3>
            <div className="completed-event-notes-content">
              The client has requested a focus on candid shots during the reception. Also, please ensure to capture the details of the venue decor before guests arrive. A specific shot list will be provided a week before the event.
            </div>
          </div>
        </div>

        <aside>
          <div className="card client-info-section">
            <h3 className="client-info-header">Client Information</h3>
            <div className="client-avatar-container">
              <div className="client-avatar">
                <img src="https://randomuser.me/api/portraits/women/65.jpg" alt="Client" />
              </div>
              <div>
                <div className="client-name">Jane Doe</div>
                <div className="client-email">jane.doe@email.com</div>
              </div>
            </div>
            <button className="btn btn-outline client-message-button">Message client</button>
          </div>

          <div className="card actions-section">
            <h3 className="actions-header">Actions</h3>
            <div className="actions-list">
              <Link to="/event-ledger" className="btn btn-outline action-link">
                <i className="fas fa-chart-line"></i>
                View Analytics
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default CompletedEventDetail
