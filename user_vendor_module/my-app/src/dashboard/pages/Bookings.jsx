import React, { useState, useEffect } from 'react'
import '../css/pages/bookings.css'

const Bookings = ({ onNavigate }) => {
  const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('newest')
  const [bookingData, setBookingData] = useState([])
  const [loading, setLoading] = useState(true)
  const [statsCards, setStatsCards] = useState([
    { label: 'Pending Requests', value: 0, icon: 'fa-hourglass-half', change: '0 pending' },
    { label: 'Approved Requests', value: 0, icon: 'fa-check-circle', change: '0 approved' },
    { label: 'Total Requests', value: 0, icon: 'fa-inbox', change: '0 total' }
  ])

  // Fetch bookings from API
  useEffect(() => {
    fetchBookings(filter);
  }, [filter]);

  const fetchBookings = async (status) => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      console.log('Fetching bookings for status:', status);
      console.log('API_BASE:', API_BASE);
      
      const url = status === 'all' 
        ? `${API_BASE}/vendor-orders`
        : `${API_BASE}/vendor-orders?status=${status}`;
      
      console.log('Fetch URL:', url);
      
      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      console.log('Response status:', res.status);
      
      const data = await res.json();
      console.log('Bookings data received:', data);
      
      if (!res.ok) throw new Error(data.message || 'Failed to load bookings');
      
      const bookings = data.orders || [];
      console.log('Total bookings found:', bookings.length);
      
      // Log sample booking to see structure
      if (bookings.length > 0) {
        console.log('Sample booking:', bookings[0]);
      }
      
      setBookingData(bookings);
      
      // Update stats
      const pending = bookings.filter(b => b.status === 'pending').length;
      const approved = bookings.filter(b => b.status === 'accepted' || b.status === 'confirmed').length;
      
      console.log('Stats - Pending:', pending, 'Approved:', approved);
      
      setStatsCards([
        { label: 'Pending Requests', value: pending, icon: 'fa-hourglass-half', change: `${pending} pending` },
        { label: 'Approved & Confirmed', value: approved, icon: 'fa-check-circle', change: `${approved} active` },
        { label: 'Total Requests', value: bookings.length, icon: 'fa-inbox', change: `${bookings.length} total` }
      ]);
    } catch (e) {
      console.error('Error fetching bookings:', e);
      console.error('Error details:', e.message, e.stack);
      setBookingData([]);
    } finally {
      setLoading(false);
    }
  };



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
            className={`bookings-filter-btn btn btn-outline ${filter === 'accepted' ? 'active' : ''}`}
            onClick={() => setFilter('accepted')}
          >
            <i className="fas fa-check-circle"></i> <span className="btn-text">Accepted</span>
          </button>
          <button 
            className={`bookings-filter-btn btn btn-outline ${filter === 'confirmed' ? 'active' : ''}`}
            onClick={() => setFilter('confirmed')}
          >
            <i className="fas fa-check-double"></i> <span className="btn-text">Confirmed</span>
          </button>
          <button 
            className={`bookings-filter-btn btn btn-outline ${filter === 'rejected' ? 'active' : ''}`}
            onClick={() => setFilter('rejected')}
          >
            <i className="fas fa-times-circle"></i> <span className="btn-text">Rejected</span>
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
          {loading ? (
            <div style={{ padding: '40px', textAlign: 'center' }}>Loading bookings...</div>
          ) : bookingData.length === 0 ? (
            <div style={{ padding: '40px', textAlign: 'center', color: '#666' }}>
              No bookings found
            </div>
          ) : (
            <table className="bookings-table">
              <thead>
                <tr>
                  <th>Client</th>
                  <th>Contact</th>
                  <th>Event Details</th>
                  <th>Requested On</th>
                  <th>Event Date</th>
                  <th>Service</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookingData.map((booking) => (
                  <tr key={booking._id}>
                    <td>{booking.fromName}</td>
                    <td>
                      <div style={{ fontSize: '0.9em' }}>
                        <div>{booking.fromEmail}</div>
                        <div style={{ color: '#666' }}>{booking.fromPhone}</div>
                      </div>
                    </td>
                    <td>
                      {booking.eventType ? (
                        <div style={{ fontSize: '0.9em' }}>
                          <div><strong>{booking.eventType}</strong></div>
                          {booking.guestCount && <div>{booking.guestCount} guests</div>}
                          {booking.eventTime && <div>Time: {booking.eventTime}</div>}
                        </div>
                      ) : 'N/A'}
                    </td>
                    <td>
                      {new Date(booking.createdAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </td>
                    <td>
                      {booking.eventDate ? (
                        new Date(booking.eventDate).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })
                      ) : 'N/A'}
                    </td>
                    <td>
                      {booking.vendorServiceId?.name || booking.vendorServiceId?.type || 'N/A'}
                    </td>
                    <td>
                      <span className={`bookings-status-badge ${booking.status}`}>
                        {booking.status === 'pending' && 'Pending'}
                        {booking.status === 'accepted' && 'Accepted'}
                              {booking.status === 'rejected' && 'Rejected'}
                        {booking.status === 'confirmed' && 'Confirmed'}
                      </span>
                    </td>
                    <td>
                      <button 
                        onClick={() => onNavigate && onNavigate(`booking-detail-${booking._id}`)} 
                        className="bookings-view-btn"
                        style={{
                          padding: '8px 16px',
                          background: 'linear-gradient(135deg, #3498db 0%, #2980b9 100%)',
                          color: 'white',
                          border: 'none',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontSize: '0.85em',
                          fontWeight: '600',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          transition: 'all 0.3s ease',
                          boxShadow: '0 2px 4px rgba(52, 152, 219, 0.2)'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.transform = 'translateY(-2px)';
                          e.target.style.boxShadow = '0 4px 8px rgba(52, 152, 219, 0.3)';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.transform = 'translateY(0)';
                          e.target.style.boxShadow = '0 2px 4px rgba(52, 152, 219, 0.2)';
                        }}
                      >
                        <i className="fas fa-eye"></i> View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}

export default Bookings
