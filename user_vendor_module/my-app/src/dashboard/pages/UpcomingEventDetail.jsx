import React, { useState, useEffect } from 'react'
import '../css/pages/upcoming-event-detail.css'
import { usePopup } from '../../utils/popup'

const UpcomingEventDetail = ({ eventId, onNavigate, onBack }) => {
  const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";
  
  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showCancelModal, setShowCancelModal] = useState(false)
  const { showSuccess } = usePopup()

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
          serviceDescription: order.vendorServiceId?.description || 'Service Package',
          cost: order.totalAmount ? order.totalAmount : (order.advanceAmount ? order.advanceAmount : 0),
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

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)
  }

  const statusBadgeClass = event.status === 'confirmed' ? 'confirmed' : event.status === 'pending' ? 'pending' : ''

  return (
    <div className="dashboard-content">
      <div className="content-header">
        <div>
          <button onClick={onBack} className="btn btn-outline btn-sm" style={{ marginBottom: '12px' }}>
            <i className="fas fa-arrow-left"></i> Back to Upcoming Events
          </button>
          <h1 className="content-header-title">{event.title}</h1>
          <div className="booking-meta">
            <i className="fas fa-hashtag icon-pink"></i>
            Booking ID: {event.bookingId}
          </div>
        </div>
        <div>
          <div className={`status-badge ${statusBadgeClass}`}>
            {event.status === 'confirmed' ? 'Confirmed' : event.status === 'pending' ? 'Pending Review' : event.status}
          </div>
        </div>
      </div>

      <div className="grid-container two-col-360">
        <div>
          <div className="card">
            <h3>
              <i className="fas fa-calendar-day icon-pink"></i> Event Details
            </h3>
            <div className="grid-container col-2 mt-12" style={{gap:'12px'}}>
              <div>
                <div className="form-hint">Date</div>
                <div className="small-muted" style={{fontWeight:600, marginTop:'6px'}}>{event.date}</div>
              </div>
              <div>
                <div className="form-hint">Time</div>
                <div className="small-muted" style={{fontWeight:600, marginTop:'6px'}}>{event.time}</div>
              </div>
            </div>
            <div style={{marginTop:'12px'}}>
              <div className="form-hint">Location</div>
              <div className="small-muted" style={{fontWeight:600, marginTop:'6px'}}>{event.location}</div>
            </div>
          </div>

          <div className="card mt-16">
            <h3>
              <i className="fas fa-concierge-bell icon-pink"></i> Service Details
            </h3>
            <div className="mt-10 small-muted">{event.serviceDescription}</div>
            <div className="flex-between">
              <div>
                <div className="form-hint">Total Cost</div>
                <div className="price-highlight">{formatCurrency(event.cost)}</div>
              </div>
              <div>
                <button 
                  onClick={() => onNavigate && onNavigate(`payments-client-${event.id}`)} 
                  className="btn btn-primary"
                >
                  Manage Payments
                </button>
              </div>
            </div>
          </div>

          <div className="card mt-16">
            <h3>
              <i className="fas fa-sticky-note" style={{color:'var(--primary-pink)'}}></i> Special Notes & Requirements
            </h3>
            <div className="form-hint" style={{marginTop:'10px'}}>
              <div style={{color:'var(--text-secondary)',fontWeight:'normal',textTransform:'none', lineHeight:'1.6'}}>
                {event.notes}
              </div>
            </div>
          </div>
        </div>

        <aside>
          <div className="card">
            <h3>Client Information</h3>
            <div className="mt-10" style={{display:'flex',gap:'12px',alignItems:'center'}}>
              <div className="user-avatar avatar-lg">
                <img 
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(event.client)}&background=e91e63&color=fff`} 
                  alt={event.client}
                  style={{width:'100%',height:'100%',objectFit:'cover'}}
                />
              </div>
              <div>
                <div style={{fontWeight:700}}>{event.client}</div>
                <div style={{color:'var(--text-secondary)',fontSize:'13px',fontWeight:500}}>
                  {event.clientEmail}
                </div>
              </div>
            </div>
            <div style={{marginTop:'12px'}}>
              <button className="btn btn-outline">Message client</button>
            </div>
          </div>

          <div className="card" style={{marginTop:'16px'}}>
            <h3>Actions</h3>
            <div style={{display:'flex',flexDirection:'column',gap:'10px',marginTop:'12px'}}>
              <button className="btn btn-primary">Request Reschedule</button>
              <button 
                className="btn btn-danger"
                onClick={() => setShowCancelModal(true)}
              >
                Cancel Booking
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* Cancel Booking Modal */}
      {showCancelModal && (
        <div className="modal" style={{display:'flex'}} onClick={() => setShowCancelModal(false)}>
          <div className="modal-content card" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowCancelModal(false)}>×</button>
            <h2 style={{color:'var(--primary-pink)'}}>Confirm Booking Cancellation</h2>
            <p>Are you sure you want to cancel this booking? This action cannot be undone.</p>
            <div style={{display:'flex',justifyContent:'flex-end',gap:'10px',marginTop:'18px'}}>
              <button 
                className="btn btn-outline" 
                onClick={() => setShowCancelModal(false)}
              >
                Cancel
              </button>
              <button 
                className="btn btn-danger"
                  onClick={() => {
                  showSuccess('Booking cancelled')
                  setShowCancelModal(false)
                  onBack()
                }}
              >
                Confirm Cancellation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default UpcomingEventDetail
