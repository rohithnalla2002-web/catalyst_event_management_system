import React, { useState, useEffect } from 'react'
import '../css/pages/ongoing-event-detail.css'

const OngoingEventDetail = ({ eventId, onNavigate, onBack }) => {
  const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";
  
  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchEventDetail()
  }, [eventId])

  const fetchEventDetail = async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem('token')
      const res = await fetch(`${API_BASE}/vendor-orders/${eventId}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      const data = await res.json()
      
      if (data.order) {
        const order = data.order
        setEvent({
          id: order._id,
          client: order.fromName,
          clientEmail: order.fromEmail,
          clientPhone: order.fromPhone,
          title: order.eventType || 'Event',
          bookingId: `#${order._id.slice(-8)}`,
          date: order.eventDate ? new Date(order.eventDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : 'Date TBD',
          time: order.eventTime || 'All Day',
          location: order.vendorServiceId?.name || 'Location TBD',
          service: order.vendorServiceId?.name || 'Service',
          cost: order.totalAmount ? `$${order.totalAmount.toFixed(2)}` : order.advanceAmount ? `$${order.advanceAmount.toFixed(2)}` : 'N/A',
          guests: order.guestCount || 'N/A',
          status: order.status,
          notes: order.message || 'No additional notes',
          rawData: order
        })
      }
    } catch (error) {
      console.error('Error fetching event details:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="dashboard-content">
        <p>Loading event details...</p>
      </div>
    )
  }

  if (!event) {
    return (
      <div className="dashboard-content">
        <p>Event not found.</p>
      </div>
    )
  }

  return (
    <div className="dashboard-content ongoing-event-detail-container">
      <div className="ongoing-event-header">
        <div className="ongoing-event-header-left">
          <button onClick={onBack} className="ongoing-event-back-btn">
            <i className="fas fa-arrow-left"></i> Back to Ongoing Events
          </button>
          <h1 className="ongoing-event-title">{event.title}</h1>
          <div className="ongoing-event-meta">
            <i className="fas fa-hashtag"></i>
            Booking ID: {event.bookingId}
          </div>
          <div className="ongoing-event-meta">
            Service: {event.service}
          </div>
        </div>
        <div>
          <div className="ongoing-status-badge">Ongoing</div>
        </div>
      </div>

      <div className="ongoing-event-content">
        <div className="card">
          <h3><i className="fas fa-calendar-day"></i> Event Details</h3>
          <div className="ongoing-event-details-grid">
            <div>
              <div className="ongoing-event-detail-label">Date</div>
              <div className="ongoing-event-detail-value">{event.date}</div>
            </div>
            <div>
              <div className="ongoing-event-detail-label">Time</div>
              <div className="ongoing-event-detail-value">{event.time}</div>
            </div>
            <div>
              <div className="ongoing-event-detail-label">Service</div>
              <div className="ongoing-event-detail-value">{event.service}</div>
            </div>
            <div>
              <div className="ongoing-event-detail-label">Guests</div>
              <div className="ongoing-event-detail-value">{event.guests}</div>
            </div>
            <div>
              <div className="ongoing-event-detail-label">Total Cost</div>
              <div className="ongoing-event-detail-value">{event.cost}</div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3><i className="fas fa-user"></i> Client Information</h3>
          <div className="client-info">
            <div className="client-name">{event.client}</div>
            <div className="client-email">{event.clientEmail}</div>
            <div className="client-phone">{event.clientPhone}</div>
          </div>
        </div>

        {event.notes && (
          <div className="card">
            <h3><i className="fas fa-sticky-note"></i> Additional Notes</h3>
            <p className="notes-text">{event.notes}</p>
          </div>
        )}

        <div className="card">
          <h3><i className="fas fa-map-marker-alt"></i> Location</h3>
          <p>{event.location}</p>
        </div>
      </div>
    </div>
  )
}

export default OngoingEventDetail
