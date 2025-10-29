import React, { useState, useEffect } from 'react'
import '../css/pages/ongoing-events.css'

const OngoingEvents = ({ onNavigate }) => {
  const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";
  
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchOngoingEvents()
  }, [])

  const fetchOngoingEvents = async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem('token')
      const res = await fetch(`${API_BASE}/vendor-orders`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      const data = await res.json()
      
      // Filter for ongoing events (eventDate = currentDate)
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      
      const ongoingEvents = data.orders
        .filter(order => {
          if (!order.eventDate) return false
          const eventDate = new Date(order.eventDate)
          eventDate.setHours(0, 0, 0, 0)
          return eventDate.getTime() === today.getTime() && order.status === 'confirmed'
        })
        .map(order => ({
          id: order._id,
          title: order.eventType || 'Event',
          serviceName: order.vendorServiceId?.name || 'Service',
          client: order.fromName || 'Unknown Client',
          startTime: order.eventTime || '9:00 AM',
          endTime: order.eventTime ? getEndTime(order.eventTime) : '6:00 PM',
          location: order.vendorServiceId?.name || 'Location TBD',
          attendees: order.guestCount ? parseInt(order.guestCount) : 0,
          status: 'ongoing',
          rawData: order
        }))
      
      setEvents(ongoingEvents)
    } catch (error) {
      console.error('Error fetching ongoing events:', error)
      setEvents([])
    } finally {
      setLoading(false)
    }
  }

  const getEndTime = (startTime) => {
    // Simple logic to calculate end time
    // You can enhance this with actual duration from database
    return '6:00 PM'
  }

  return (
    <div className="dashboard-content">
      <h1>Ongoing Events</h1>
      <div className="card">
        <p className="ongoing-events-intro">
          You currently have {events.length} ongoing event{events.length !== 1 ? 's' : ''}
        </p>
        {loading ? (
          <p>Loading events...</p>
        ) : events.length === 0 ? (
          <p>No ongoing events today.</p>
        ) : (
          events.map((event) => (
          <div key={event.id} className="ongoing-event-card">
            <div className="ongoing-event-header">
              <div>
                <h3 className="ongoing-event-title">{event.title}</h3>
                <p className="ongoing-event-client">Service: {event.serviceName}</p>
                <p className="ongoing-event-client">Client: {event.client}</p>
              </div>
              <div className="ongoing-event-info">
                <p>
                  <i className="fas fa-clock"></i>
                  {event.startTime} - {event.endTime}
                </p>
                <p>
                  <i className="fas fa-map-marker-alt"></i>
                  {event.location}
                </p>
                <p>
                  <i className="fas fa-users"></i>
                  {event.attendees} Attendees
                </p>
              </div>
            </div>
            <div className="ongoing-event-actions">
              <button 
                onClick={() => onNavigate && onNavigate(`ongoing-event-detail-${event.id}`)} 
                className="btn btn-primary"
              >
                View Details
              </button>
            </div>
          </div>
        ))
        )}
      </div>
    </div>
  )
}

export default OngoingEvents

