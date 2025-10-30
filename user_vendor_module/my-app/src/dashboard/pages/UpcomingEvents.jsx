import React, { useState, useEffect } from 'react'
import '../css/pages/upcoming-events.css'
import { formatINR } from '../../utils/currency'

const UpcomingEvents = ({ onNavigate }) => {
  const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";
  
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [dateRange, setDateRange] = useState({ from: '', to: '' })
  const [statusFilter, setStatusFilter] = useState('all')
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchUpcomingEvents()
  }, [])

  const fetchUpcomingEvents = async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem('token')
      const res = await fetch(`${API_BASE}/vendor-orders`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      const data = await res.json()
      
      // Filter for upcoming events (eventDate > currentDate)
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      
      const upcomingEvents = data.orders
        .filter(order => {
          if (!order.eventDate) return false
          const eventDate = new Date(order.eventDate)
          eventDate.setHours(0, 0, 0, 0)
          return eventDate > today && order.status === 'confirmed'
        })
        .map(order => ({
          id: order._id,
          bannerImage: `https://images.unsplash.com/photo-${Math.floor(Math.random() * 9 + 1511795)}+ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80`,
          status: order.status || 'pending',
          statusColor: order.status === 'confirmed' ? 'var(--primary-pink)' : '#D97706',
          date: order.eventDate ? {
            month: new Date(order.eventDate).toLocaleDateString('en-US', { month: 'short' }).toUpperCase(),
            day: new Date(order.eventDate).getDate(),
            time: order.eventTime || 'All Day'
          } : { month: 'N/A', day: '--', time: 'All Day' },
          category: order.eventType || 'Event',
          title: order.eventType || 'Event',
          clientName: order.fromName || order.userId?.name || order.fromEmail || 'Unknown Client',
          serviceName: order.vendorServiceId?.name || 'Service',
          bookingId: `#${order._id.slice(-8)}`,
          description: order.message || `Event at ${order.vendorServiceId?.name || 'location'}`,
          meta: { 
            location: order.vendorServiceId?.name || 'Location TBD', 
            guests: order.guestCount ? `${order.guestCount} Guests` : 'N/A' 
          },
          price: order.totalAmount ? formatINR(order.totalAmount) : order.advanceAmount ? formatINR(order.advanceAmount) : 'N/A',
          details: `${order.eventTime || 'All Day'} • ${order.guestCount || 0} guests`,
          rawData: order
        }))
      
      setEvents(upcomingEvents)
    } catch (error) {
      console.error('Error fetching upcoming events:', error)
      setEvents([])
    } finally {
      setLoading(false)
    }
  }


  return (
    <div className="dashboard-content">
      <div className="upcoming-events-header-flex">
        <div className="upcoming-events-header-left">
          <h1>Upcoming Events</h1>
          <p>You have <strong>{events.length}</strong> upcoming event{events.length !== 1 ? 's' : ''} scheduled</p>
        </div>
        <div className="upcoming-events-header-right">
          <button className="btn btn-outline" title="Filters">
            <i className="fas fa-filter"></i> Filters
          </button>
          <button className="btn btn-primary upcoming-events-create-btn">
            <i className="fas fa-plus"></i> Create Event
          </button>
        </div>
      </div>

      <div className="upcoming-events-filters-bar">
        <div className="upcoming-events-search-box">
          <i className="fas fa-search"></i>
          <input 
            type="text" 
            className="upcoming-events-search-input"
            placeholder="Search events..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="upcoming-events-filter-group">
          <span className="upcoming-events-filter-label">Category:</span>
          <select 
            className="upcoming-events-filter-select" 
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="all">All Categories</option>
            <option value="wedding">Wedding</option>
            <option value="corporate">Corporate</option>
            <option value="birthday">Birthday</option>
            <option value="conference">Conference</option>
          </select>
        </div>
        <div className="upcoming-events-filter-group">
          <span className="upcoming-events-filter-label">Date Range:</span>
          <input type="date" className="upcoming-events-filter-select" />
          <input type="date" className="upcoming-events-filter-select" />
        </div>
        <div className="upcoming-events-filter-group">
          <span className="upcoming-events-filter-label">Status:</span>
          <select 
            className="upcoming-events-filter-select" 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="confirmed">Confirmed</option>
            <option value="pending">Pending</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      <div className="upcoming-events-event-grid">
        {loading ? (
          <p>Loading events...</p>
        ) : events.length === 0 ? (
          <p>No upcoming events found.</p>
        ) : (
          events.map((event) => (
          <div key={event.id} className="event-card card upcoming-events-event-card">
            <div 
              className="event-banner upcoming-events-event-banner" 
              style={{ backgroundImage: `url(${event.bannerImage})` }}
            >
              <span className={`upcoming-events-status-badge ${event.status === 'confirmed' ? 'confirmed' : 'pending'}`}>
                <i className="fas fa-circle"></i> 
                {event.status === 'confirmed' ? 'Confirmed' : 'Pending'}
              </span>
              
              <div className="upcoming-events-event-date-badge">
                <div className="upcoming-events-date-month">{event.date.month}</div>
                <div className="upcoming-events-date-day">{event.date.day}</div>
                <div className="upcoming-events-date-time">{event.date.time}</div>
              </div>
            </div>

            <div className="event-content upcoming-events-event-content">
              <div className="event-top upcoming-events-event-top">
                <div>
                  <span className="event-category upcoming-events-event-category">
                    {event.category}
                  </span>
                  <h3 className="event-title upcoming-events-event-title">{event.title}</h3>
                  <div className="booking-id upcoming-events-event-booking-id">
                    Service: <strong>{event.serviceName}</strong>
                  </div>
                  <div className="booking-id upcoming-events-event-booking-id">Booking ID: <strong>{event.bookingId}</strong></div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="price upcoming-events-event-price">{event.price}</div>
                  <div className="small-muted upcoming-events-event-muted">{event.details}</div>
                </div>
              </div>

              <p className="event-description upcoming-events-event-description">{event.description}</p>

              <div className="event-meta upcoming-events-event-meta">
                <div className="meta-item upcoming-events-meta-item">
                  <i className="fas fa-map-marker-alt"></i>
                  <span>{event.meta.location}</span>
                </div>
                <div className="meta-item upcoming-events-meta-item">
                  <i className="fas fa-users"></i>
                  <span>{event.meta.guests}</span>
                </div>
              </div>

              <div className="event-footer upcoming-events-event-footer">
                <div className="event-actions upcoming-events-event-actions">
                  <button 
                    onClick={() => onNavigate && onNavigate(`upcoming-event-detail-${event.id}`)} 
                    className="btn btn-outline upcoming-events-view-details-link"
                  >
                    <i className="fas fa-eye"></i> View Details
                  </button>
                  <button 
                    onClick={() => onNavigate && onNavigate(`payments-client-${event.id}`)} 
                    className="btn btn-primary upcoming-events-manage-payments-link"
                  >
                    <i className="fas fa-wallet"></i> Manage Payments
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))
        )}
      </div>
    </div>
  )
}

export default UpcomingEvents

