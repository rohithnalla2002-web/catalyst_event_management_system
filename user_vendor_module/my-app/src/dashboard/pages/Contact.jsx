import React, { useState, useEffect } from 'react'
import '../css/pages/contact.css'
import { usePopup } from '../../utils/popup'

const Contact = ({ onNavigate }) => {
  const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";
  const [isAvailable, setIsAvailable] = useState(true)
  const [showScheduleModal, setShowScheduleModal] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [scheduledCalls, setScheduledCalls] = useState([])
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const { showError, showWarning } = usePopup()

  useEffect(() => {
    const updateAvailabilityStatus = () => {
      const now = new Date()
      const day = now.getDay()
      const hour = now.getHours()
      
      let available = false
      
      if (day >= 1 && day <= 5) {
        available = hour >= 9 && hour < 20
      } else if (day === 6) {
        available = hour >= 10 && hour < 18
      }
      
      setIsAvailable(available)
    }

    updateAvailabilityStatus()
    const interval = setInterval(updateAvailabilityStatus, 60000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    fetchScheduledCalls()
  }, [])

  const fetchScheduledCalls = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem('token')
      if (!token) {
        setLoading(false)
        return
      }

      const response = await fetch(`${API_BASE}/scheduled-calls`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      if (response.ok) {
        const data = await response.json()
        setScheduledCalls(data.scheduledCalls || [])
      }
    } catch (error) {
      console.error('Error fetching scheduled calls:', error)
    } finally {
      setLoading(false)
    }
  }

  const showCallbackForm = () => {
    setShowScheduleModal(true)
  }

  const handleScheduleCall = async () => {
    try {
      setSubmitting(true)
      const token = localStorage.getItem('token')
      if (!token) {
        showWarning('Please login to schedule a call', 'Login Required')
        return
      }

      const response = await fetch(`${API_BASE}/scheduled-calls`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        }
      })

      if (response.ok) {
        const data = await response.json()
        setShowScheduleModal(false)
        setShowSuccessModal(true)
        // Refresh the calls list
        fetchScheduledCalls()
      } else {
        const errorData = await response.json()
        showError(errorData.message || 'Failed to schedule call')
      }
    } catch (error) {
      console.error('Error scheduling call:', error)
      showError('Error scheduling call')
    } finally {
      setSubmitting(false)
    }
  }

  const formatDateTime = (dateString) => {
    if (!dateString) return 'N/A'
    const date = new Date(dateString)
    return date.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getStatusBadge = (status) => {
    const badges = {
      'Pending': { class: 'status-pending', text: 'Pending' },
      'Contacted': { class: 'status-contacted', text: 'Contacted' },
      'No Answer': { class: 'status-no-answer', text: 'No Answer' },
      'Cancelled': { class: 'status-cancelled', text: 'Cancelled' }
    }
    return badges[status] || badges['Pending']
  }

  return (
    <div className="dashboard-content">
      <div className="content-header">
        <h1>Contact Support</h1>
      </div>

      <div className="contact-options">
        <div className="contact-card" onClick={() => onNavigate && onNavigate('messaging')}>
          <div className="contact-icon">
            <i className="fas fa-comments"></i>
          </div>
          <h3>Message Support</h3>
          <p>Get instant help from our support team through our messaging system. We typically respond within minutes during business hours.</p>
          <button className="btn btn-primary">Start Chat</button>
        </div>

        <div className="contact-card" onClick={showCallbackForm}>
          <div className="contact-icon">
            <i className="fas fa-phone-alt"></i>
          </div>
          <h3>Request a Call</h3>
          <p>Schedule a call with our support team at your preferred time. We'll call you back to discuss your concerns in detail.</p>
          <button className="btn btn-primary">Schedule Call</button>
        </div>
      </div>

      <div className="support-hours">
        <h4>Support Hours</h4>
        <p>Monday - Friday: 8:00 AM - 10:00 PM</p>
        <p>Saturday: 6:00 AM - 6:00 PM</p>
        <p>Sunday: Closed</p>
        <div className={`availability-status ${isAvailable ? 'available' : 'offline'}`}>
          <i className="fas fa-circle"></i>
          Support is {isAvailable ? 'currently available' : 'offline'}
        </div>
      </div>

      {/* Calling History Section */}
      <div className="card calling-history-card" style={{ marginTop: '2rem' }}>
        <div className="card-header" style={{ padding: '1.5rem', borderBottom: '2px solid #e5e7eb' }}>
          <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700, color: '#2a2f45' }}>
            <i className="fas fa-history" style={{ marginRight: '10px', color: '#1E88E5' }}></i>
            Calling History
          </h2>
        </div>
        <div className="card-body">
          {loading ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: '#6b7280' }}>
              Loading calling history...
            </div>
          ) : scheduledCalls.length === 0 ? (
            <div style={{ padding: '3rem', textAlign: 'center', color: '#6b7280' }}>
              <i className="fas fa-phone-slash" style={{ fontSize: '3rem', marginBottom: '1rem', opacity: 0.5 }}></i>
              <p>No call requests yet. Schedule a call to get started.</p>
            </div>
          ) : (
            <div className="calling-history-table">
              <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: 0 }}>
                <thead>
                  <tr style={{ background: 'linear-gradient(135deg, #1E88E5 0%, #E91E63 100%)', color: 'white' }}>
                    <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Requested At</th>
                    <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Status</th>
                    <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Contacted At</th>
                    <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Contacted By</th>
                    <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 600 }}>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {scheduledCalls.map((call) => {
                    const statusBadge = getStatusBadge(call.status)
                    return (
                      <tr key={call._id} style={{ borderBottom: '1px solid #f3f4f6', transition: 'all 0.2s ease' }} 
                          onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(30, 136, 229, 0.05)'}
                          onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                        <td style={{ padding: '1rem', color: '#374151' }}>
                          <div style={{ fontWeight: 600, marginBottom: '4px' }}>{formatDateTime(call.requestedAt)}</div>
                          <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                            Phone: {call.vendorPhone}
                          </div>
                        </td>
                        <td style={{ padding: '1rem' }}>
                          <span className={`call-status-badge ${statusBadge.class}`}>
                            {statusBadge.text}
                          </span>
                        </td>
                        <td style={{ padding: '1rem', color: '#374151' }}>
                          {call.contactedAt ? formatDateTime(call.contactedAt) : '—'}
                        </td>
                        <td style={{ padding: '1rem', color: '#374151' }}>
                          {call.adminId ? (
                            <div>
                              <div style={{ fontWeight: 600 }}>{call.adminId.name}</div>
                              <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>{call.adminId.email}</div>
                            </div>
                          ) : '—'}
                        </td>
                        <td style={{ padding: '1rem', color: '#374151' }}>
                          {call.adminNotes || '—'}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Schedule Call Modal */}
      {showScheduleModal && (
        <div className="schedule-call-modal" onClick={() => setShowScheduleModal(false)}>
          <div className="schedule-call-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="schedule-call-modal-header">
              <h2>
                <i className="fas fa-phone-alt" style={{ marginRight: '10px' }}></i>
                Schedule a Call
              </h2>
              <button className="modal-close-btn" onClick={() => setShowScheduleModal(false)}>&times;</button>
            </div>
            <div className="schedule-call-modal-body">
              <div className="schedule-call-info">
                <i className="fas fa-info-circle" style={{ fontSize: '3rem', color: '#1E88E5', marginBottom: '1rem' }}></i>
                <h3>Ready to Schedule Your Call?</h3>
                <p>Our support team will contact you at your registered mobile number within 4-5 hours.</p>
                <div className="schedule-call-details">
                  <div className="detail-item">
                    <i className="fas fa-clock"></i>
                    <span>Response Time: 4-5 hours</span>
                  </div>
                  <div className="detail-item">
                    <i className="fas fa-phone"></i>
                    <span>We'll call your registered number</span>
                  </div>
                  <div className="detail-item">
                    <i className="fas fa-headset"></i>
                    <span>Expert support available</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="schedule-call-modal-footer">
              <button 
                className="btn btn-secondary" 
                onClick={() => setShowScheduleModal(false)}
              >
                Cancel
              </button>
              <button 
                className="btn btn-primary" 
                onClick={handleScheduleCall}
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    Scheduling...
                  </>
                ) : (
                  <>
                    <i className="fas fa-check"></i>
                    Confirm Schedule
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="schedule-call-modal" onClick={() => setShowSuccessModal(false)}>
          <div className="schedule-call-modal-content success-modal" onClick={(e) => e.stopPropagation()}>
            <div className="schedule-call-modal-header" style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' }}>
              <h2 style={{ color: 'white' }}>
                <i className="fas fa-check-circle" style={{ marginRight: '10px' }}></i>
                Call Scheduled!
              </h2>
              <button className="modal-close-btn" onClick={() => setShowSuccessModal(false)}>&times;</button>
            </div>
            <div className="schedule-call-modal-body">
              <div className="schedule-call-success">
                <div className="success-icon">
                  <i className="fas fa-check-circle"></i>
                </div>
                <h3>Your call has been scheduled successfully!</h3>
                <p className="success-message">
                  Our team will contact you within <strong>4-5 hours</strong> at your registered mobile number.
                </p>
                <div className="success-details">
                  <div className="success-detail-item">
                    <i className="fas fa-phone"></i>
                    <div>
                      <strong>We'll call:</strong>
                      <span>Your registered mobile number</span>
                    </div>
                  </div>
                  <div className="success-detail-item">
                    <i className="fas fa-clock"></i>
                    <div>
                      <strong>Response time:</strong>
                      <span>Within 4-5 hours</span>
                    </div>
                  </div>
                  <div className="success-detail-item">
                    <i className="fas fa-calendar-check"></i>
                    <div>
                      <strong>Status:</strong>
                      <span>Pending</span>
                    </div>
                  </div>
                </div>
                <p className="success-note">
                  <i className="fas fa-info-circle"></i>
                  You can track your call request in the Calling History section below.
                </p>
              </div>
            </div>
            <div className="schedule-call-modal-footer">
              <button 
                className="btn btn-primary" 
                onClick={() => setShowSuccessModal(false)}
                style={{ width: '100%' }}
              >
                Got it!
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Contact
