import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../css/pages/upcoming-events.css'

const UpcomingEvents = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [dateRange, setDateRange] = useState({ from: '', to: '' })
  const [statusFilter, setStatusFilter] = useState('all')

  const events = [
    {
      id: '1',
      bannerImage: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      status: 'confirmed',
      statusColor: 'var(--primary-pink)',
      date: { month: 'NOV', day: 15, time: '2:00 PM' },
      category: 'Wedding',
      title: "Sarah & John: 's Wedding",
      bookingId: '#wedding-ord-1',
      description: 'Elegant wedding ceremony and reception at Crystal Garden Venue with 200 guests.',
      meta: { location: 'Crystal Garden', guests: '200 Guests' },
      price: '$1,200.00',
      details: '2:00 PM • 200 guests'
    },
    {
      id: '2',
      bannerImage: 'https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      status: 'pending',
      statusColor: '#D97706',
      date: { month: 'NOV', day: 20, time: '9:00 AM' },
      category: 'Corporate',
      title: 'Tech Summit 2025',
      bookingId: '#tech-summit-2025',
      description: 'Annual technology conference featuring keynote speakers, workshops, and networking sessions.',
      meta: { location: 'Convention Center', guests: '500 Guests' },
      price: '$9,500.00',
      details: '9:00 AM • 500 guests'
    },
    {
      id: '3',
      bannerImage: 'https://images.unsplash.com/photo-1496337589254-7e19d01cec44?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      status: 'confirmed',
      statusColor: 'var(--primary-pink)',
      date: { month: 'DEC', day: 5, time: '7:00 PM' },
      category: 'Birthday',
      title: "Emma's Sweet 16",
      bookingId: '#birthday-dec-5',
      description: 'Sweet sixteen celebration with dinner, dancing, and entertainment.',
      meta: { location: 'Riverside Hall', guests: '100 Guests' },
      price: '$2,500.00',
      details: '7:00 PM • 100 guests'
    }
  ]

  return (
    <div className="dashboard-content">
      <div className="upcoming-events-header-flex">
        <div className="upcoming-events-header-left">
          <h1>Upcoming Events</h1>
          <p>You have <strong>3</strong> upcoming events scheduled</p>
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
        {events.map((event) => (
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
                  <Link to={`/upcoming-events/${event.id}`} className="btn btn-outline upcoming-events-view-details-link">
                    <i className="fas fa-eye"></i> View Details
                  </Link>
                  <Link to="/payments-client" className="btn btn-primary upcoming-events-manage-payments-link">
                    <i className="fas fa-wallet"></i> Manage Payments
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default UpcomingEvents
