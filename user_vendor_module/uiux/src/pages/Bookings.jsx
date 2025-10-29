import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../css/pages/bookings.css'

const Bookings = () => {
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('newest')

  const bookingData = [
    {
      id: 'wedding-photography-ord-1',
      client: 'Emily Wilson',
      eventDetails: 'Austin • 180 Guests',
      requestedOn: '2023-11-10',
      eventDate: '2024-01-27',
      service: 'Wedding Coordination',
      amount: 4750,
      status: 'pending'
    },
    {
      id: 'dj-services-ord-1',
      client: 'Daniel Kim',
      eventDetails: 'Seattle • 90 Guests',
      requestedOn: '2023-11-09',
      eventDate: '2023-12-22',
      service: 'Live DJ Services',
      amount: 1900,
      status: 'approved'
    },
    {
      id: 'venue-decoration-ord-1',
      client: 'Ashley Brown',
      eventDetails: 'Dallas • 60 Guests',
      requestedOn: '2023-11-06',
      eventDate: '2023-12-09',
      service: 'Photo Booth',
      amount: 850,
      status: 'declined'
    },
    {
      id: 'event-catering-ord-1',
      client: 'Luis Martinez',
      eventDetails: 'Miami • 220 Guests',
      requestedOn: '2023-11-04',
      eventDate: '2024-02-14',
      service: 'Full Event Production',
      amount: 12400,
      status: 'negotiating'
    },
    {
      id: 'floral-design-ord-1',
      client: 'Olivia Chen',
      eventDetails: 'Los Angeles • 150 Guests',
      requestedOn: '2023-11-02',
      eventDate: '2024-03-30',
      service: 'Floral Design',
      amount: 5100,
      status: 'approved'
    }
  ]

  const statsCards = [
    { label: 'Pending Requests', value: 18, icon: 'fa-hourglass-half', change: '+5% vs last week' },
    { label: 'Approved This Month', value: 42, icon: 'fa-check-circle', change: '8 approvals' },
    { label: 'Value in Pipeline', value: '$24,560', icon: 'fa-dollar-sign', change: '+12%' }
  ]

  return (
    <div className="dashboard-content">
      <div className="bookings-header">
        <div>
          <h1>Booking Requests</h1>
          <p>Review and respond to new client requests quickly.</p>
        </div>
        <button className="btn btn-primary btn-icon bookings-create-btn">
          <i className="fas fa-plus"></i> Create Manual Booking
        </button>
      </div>

      {/* Request Overview Cards */}
      <div className="grid-container col-3 bookings-stats-grid">
        {statsCards.map((stat, idx) => (
          <div key={idx} className="card stats-card">
            <div className="bookings-stats-card-header">
              <div className="bookings-stats-card-icon">
                <i className={`fas ${stat.icon}`}></i>
              </div>
              <span className="bookings-stats-change">
                <i className="fas fa-arrow-up"></i> {stat.change}
              </span>
            </div>
            <div className="bookings-stats-value">{stat.value}</div>
            <div className="bookings-stats-label">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Filters & Controls */}
      <div className="card bookings-filters-card">
        <div className="bookings-filter-options">
          <button 
            className={`bookings-filter-btn btn btn-outline ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            <i className="fas fa-inbox"></i> <span className="btn-text">All</span>
          </button>
          <button 
            className={`bookings-filter-btn btn btn-outline ${filter === 'pending' ? 'active' : ''}`}
            onClick={() => setFilter('pending')}
          >
            <i className="fas fa-hourglass-half"></i> <span className="btn-text">Pending</span>
          </button>
          <button 
            className={`bookings-filter-btn btn btn-outline ${filter === 'approved' ? 'active' : ''}`}
            onClick={() => setFilter('approved')}
          >
            <i className="fas fa-check-circle"></i> <span className="btn-text">Approved</span>
          </button>
          <button 
            className={`bookings-filter-btn btn btn-outline ${filter === 'declined' ? 'active' : ''}`}
            onClick={() => setFilter('declined')}
          >
            <i className="fas fa-times-circle"></i> <span className="btn-text">Declined</span>
          </button>
        </div>

        <div className="bookings-filter-bar">
          <select 
            className="bookings-filter-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option>Sort by: Newest First</option>
            <option>Sort by: Oldest First</option>
            <option>Sort by: Highest Value</option>
            <option>Sort by: Event Date</option>
            <option>Sort by: Client Name</option>
          </select>
          
          <div className="bookings-date-range">
            <span>Date Range:</span>
            <input type="date" className="bookings-date-input" />
            <span>-</span>
            <input type="date" className="bookings-date-input" />
          </div>
          
          <button className="bookings-advanced-filters-btn">
            <i className="fas fa-filter"></i> <span className="btn-text">Advanced Filters</span>
          </button>
        </div>
      </div>

      {/* Booking Requests Table */}
      <div className="card bookings-table-card">
        <div className="bookings-table-card-header">
          <h2 className="bookings-table-title">All Booking Requests</h2>
          <div className="bookings-table-filters">
            <button className="bookings-table-filter-btn active">This Week</button>
            <button className="bookings-table-filter-btn">This Month</button>
            <button className="bookings-table-filter-btn">Last 3 Months</button>
          </div>
        </div>

        <div className="bookings-table-container">
          <table className="bookings-table">
            <thead>
              <tr>
                <th>Client</th>
                <th>Event Details</th>
                <th>Requested On</th>
                <th>Event Date</th>
                <th>Service</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookingData.map((booking) => (
                <tr key={booking.id}>
                  <td>{booking.client}</td>
                  <td>{booking.eventDetails}</td>
                  <td>
                    {new Date(booking.requestedOn).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </td>
                  <td>
                    {new Date(booking.eventDate).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </td>
                  <td>{booking.service}</td>
                  <td className="bookings-amount">${booking.amount.toLocaleString()}</td>
                  <td>
                    <span className={`bookings-status-badge ${booking.status}`}>
                      {booking.status === 'pending' && 'Pending'}
                      {booking.status === 'approved' && 'Approved'}
                      {booking.status === 'declined' && 'Declined'}
                      {booking.status === 'negotiating' && 'Negotiating'}
                    </span>
                  </td>
                  <td>
                    <Link to={`/bookings/${booking.id}`} className="bookings-view-btn">
                      <i className="fas fa-eye"></i> View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Bookings
