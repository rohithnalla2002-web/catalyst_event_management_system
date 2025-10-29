import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../css/pages/completed-events.css'

const CompletedEvents = () => {
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [dateRangeFilter, setDateRangeFilter] = useState('30')
  const [ratingFilter, setRatingFilter] = useState('all')

  const events = [
    {
      id: '1',
      title:'Tech Innovation Summit: ',
      date:'October 20-21, 2025: ',
      location:'Convention Center: ',
      attendees: 500,
      speakers: 24,
      satisfaction: 98,
      rating: 5,
      feedback: "Outstanding organization and execution. The team handled everything professionally and the event was a huge success. Will definitely work with them again",
      category: 'conference',
      month: 'October 2025'
    },
    {
      id: '2',
      title:'Anderson-Smith Wedding: ',
      date:'September 15, 2025: ',
      location:'Grand Ballroom: ',
      attendees: 200,
      vendors: 8,
      satisfaction: 100,
      rating: 5,
      feedback: "Our dream wedding came true Every detail was perfect. Thank you for making our special day absolutely magical.",
      category: 'wedding',
      month: 'September 2025'
    }
  ]

  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <i key={i} className={`fas fa-star completed-events-star ${i < rating ? 'active' : ''}`}></i>
    ))
  }

  return (
    <div className="dashboard-content">
      <div className="completed-events-header">
        <div>
          <h1>Completed Events</h1>
          <p>Review and analyze your past events</p>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="completed-events-stats-grid">
        <div className="completed-events-stat-card">
          <div className="completed-events-stat-icon">
            <i className="fas fa-calendar-check"></i>
          </div>
          <div>
            <h3 className="completed-events-stat-value">248</h3>
            <p className="completed-events-stat-label">Total Events</p>
          </div>
        </div>
        <div className="completed-events-stat-card">
          <div className="completed-events-stat-icon">
            <i className="fas fa-star"></i>
          </div>
          <div>
            <h3 className="completed-events-stat-value">4.8</h3>
            <p className="completed-events-stat-label">Average Rating</p>
          </div>
        </div>
        <div className="completed-events-stat-card">
          <div className="completed-events-stat-icon">
            <i className="fas fa-users"></i>
          </div>
          <div>
            <h3 className="completed-events-stat-value">15.2K</h3>
            <p className="completed-events-stat-label">Total Attendees</p>
          </div>
        </div>
        <div className="completed-events-stat-card">
          <div className="completed-events-stat-icon">
            <i className="fas fa-dollar-sign"></i>
          </div>
          <div>
            <h3 className="completed-events-stat-value">$1.2M</h3>
            <p className="completed-events-stat-label">Total Revenue</p>
          </div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="completed-events-filters">
        <div className="completed-events-filter-group">
          <span className="completed-events-filter-label">Category:</span>
          <select className="completed-events-filter-select" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>  
            <option value="all">All Categories</option>
            <option value="wedding">Wedding</option>
            <option value="corporate">Corporate</option>
            <option value="birthday">Birthday</option>
            <option value="conference">Conference</option>
          </select>
        </div>
        <div className="completed-events-filter-group">
          <span className="completed-events-filter-label">Date Range:</span>
          <select className="completed-events-filter-select" value={dateRangeFilter} onChange={(e) => setDateRangeFilter(e.target.value)}>
            <option value="30">Last 30 Days</option>
            <option value="90">Last 90 Days</option>
            <option value="180">Last 6 Months</option>
            <option value="365">Last Year</option>
          </select>
        </div>
        <div className="completed-events-filter-group">
          <span className="completed-events-filter-label">Rating:</span>
          <select className="completed-events-filter-select" value={ratingFilter} onChange={(e) => setRatingFilter(e.target.value)}>
            <option value="all">All Ratings</option>
            <option value="5">5 Stars</option>
            <option value="4">4+ Stars</option>
            <option value="3">3+ Stars</option>
          </select>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="completed-events-timeline">
        <div className="completed-events-timeline-container">
          {/* Timeline Line */}
          <div className="completed-events-timeline-line"></div>
          
          {events.map((event, idx) => (
            <div key={event.id} className="completed-events-timeline-item">
              {/* Month Badge */}
              <div className="completed-events-month-badge">
                {event.month}
              </div>
              
              {/* Timeline Dot */}
              <div className="completed-events-timeline-dot">
                <i className="fas fa-calendar-check"></i>
              </div>
              
              {/* Timeline Content */}
              <div className="completed-events-timeline-content">
                <div className="completed-events-timeline-header">
                  <div>
                    <h3 className="completed-events-event-title">{event.title}</h3>
                    <p className="completed-events-event-meta">{event.date} • {event.location}</p>
                  </div>
                </div>
                
                {/* Event Stats */}
                <div className="completed-events-stats">
                  <div className="completed-events-stat">
                    <div className="completed-events-stat-number">{event.attendees}+</div>
                    <div className="completed-events-stat-label">Attendees</div>
                  </div>
                  {event.speakers && (
                    <div className="completed-events-stat">
                      <div className="completed-events-stat-number">{event.speakers}</div>
                      <div className="completed-events-stat-label">Speakers</div>
                    </div>
                  )}
                  {event.vendors && (
                    <div className="completed-events-stat">
                      <div className="completed-events-stat-number">{event.vendors}</div>
                      <div className="completed-events-stat-label">Vendors</div>
                    </div>
                  )}
                  <div className="completed-events-stat">
                    <div className="completed-events-stat-number">{event.satisfaction}%</div>
                    <div className="completed-events-stat-label">Satisfaction</div>
                  </div>
                </div>

                {/* Feedback Section */}
                <div className="completed-events-feedback">
                  <div className="completed-events-feedback-header">
                    <i className="fas fa-comment"></i>
                    Client Feedback
                  </div>
                  <div style={{ display: 'flex', gap: '4px', color: '#FFC107', marginBottom: '8px' }}>
                    {renderStars(event.rating)}
                  </div>
                  <p className="completed-events-feedback-text">
                    "{event.feedback}"
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="completed-events-actions">
                  <Link to="/event-ledger" className="completed-events-action-btn primary">
                    <i className="fas fa-chart-bar"></i>
                    View Analytics
                  </Link>
                  <Link to={`/completed-events/${event.id}`} className="completed-events-action-btn outline">
                    <i className="fas fa-eye"></i>
                    View Details
                  </Link>
                  <button className="completed-events-action-btn outline">
                    <i className="fas fa-download"></i>
                    Download Report
                  </button>
                  <button className="completed-events-action-btn outline">
                    <i className="fas fa-images"></i>
                    View Gallery
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CompletedEvents
