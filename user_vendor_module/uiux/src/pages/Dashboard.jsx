import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useDashboard } from '../contexts/DashboardContext.jsx'
import { Line, Bar } from 'react-chartjs-2'
import '../css/pages/dashboard.css'
import {
  Chart,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js'

Chart.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
)

const Dashboard = () => {
  const { services, bookings } = useDashboard()
  const [currentMonth, setCurrentMonth] = useState(10)
  const [currentYear, setCurrentYear] = useState(2023)
  const [selectedDay, setSelectedDay] = useState(null)

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]

  // --- Calendar mock data matching the HTML structure ---
  const getDaysInMonth = () => {
    const days = []
    // Week 1 - 29, 30, 31 from previous month
    for (let i = 29; i <= 31; i++) {
      days.push({ day: i, otherMonth: true, events: [], isBlocked: false })
    }
    // Days 1-30 of current month
    for (let i = 1; i <= 30; i++) {
      const events = []
      if (i === 10) events.push('Wedding Photography')
      if (i === 15) events.push('Johnson Wedding Photography')
      if (i === 20) events.push('Event Catering')
      if (i === 25) events.push('Venue Decoration')
      const isBlocked = i >= 28
      days.push({ day: i, otherMonth: false, events, isBlocked, isToday: i === 14, isBooked: [10, 15, 20, 25].includes(i) })
    }
    // Days 1-2 of next month
    for (let i = 1; i <= 2; i++) {
      days.push({ day: i, otherMonth: true, events: [], isBlocked: false })
    }
    return days
  }

  // --- Charts ---
  const bookingOverviewData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Bookings',
        data: [12, 19, 15, 17, 22, 30, 35, 40, 35, 30, 25, 20],
        backgroundColor: 'rgba(30, 136, 229, 0.2)',
        borderColor: '#1E88E5',
        borderWidth: 2,
        tension: 0.4
      }
    ]
  }

  const revenueData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Revenue',
        data: [1200, 1900, 1500, 1700, 2200, 3000, 3500, 4000, 3500, 3000, 2500, 2000],
        backgroundColor: 'rgba(30, 136, 229, 0.7)',
        borderColor: '#1E88E5',
        borderWidth: 1
      }
    ]
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: { y: { beginAtZero: true } }
  }

  // --- Upcoming Events & Bookings ---
  const upcomingEvents = [
    {
      id: 1,
      client: 'John Doe',
      clientImage: 'https://randomuser.me/api/portraits/men/32.jpg',
      service: 'Wedding Photography',
      date: 'Nov 15, 2023',
      timeLeft: '22 days',
      amount: '$1,200'
    },
    {
      id: 2,
      client: 'Sarah Johnson',
      clientImage: 'https://randomuser.me/api/portraits/women/44.jpg',
      service: 'Event Catering',
      date: 'Nov 20, 2023',
      timeLeft: '27 days',
      amount: '$800'
    },
    {
      id: 3,
      client: 'Michael Brown',
      clientImage: 'https://randomuser.me/api/portraits/men/67.jpg',
      service: 'Venue Decoration',
      date: 'Nov 25, 2023',
      timeLeft: '32 days',
      amount: '$500'
    }
  ]

  const [recentBookings, setRecentBookings] = useState([
    {
      id: 1,
      client: 'John Doe',
      clientImage: 'https://randomuser.me/api/portraits/men/32.jpg',
      service: 'Wedding Photography',
      date: 'Nov 15, 2023',
      amount: '$1,200',
      status: 'pending'
    },
    {
      id: 2,
      client: 'Sarah Johnson',
      clientImage: 'https://randomuser.me/api/portraits/women/44.jpg',
      service: 'Event Catering',
      date: 'Nov 20, 2023',
      amount: '$800',
      status: 'pending'
    },
    {
      id: 3,
      client: 'Michael Brown',
      clientImage: 'https://randomuser.me/api/portraits/men/67.jpg',
      service: 'Venue Decoration',
      date: 'Nov 25, 2023',
      amount: '$500',
      status: 'confirmed'
    }
  ])

  const handleAccept = (id) => {
    setRecentBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: 'confirmed' } : b))
    )
    alert('Booking accepted.')
  }

  const handleReject = (id) => {
    const reason = prompt('Please provide a reason for rejection:')
    if (reason) {
      setRecentBookings((prev) =>
        prev.map((b) => (b.id === id ? { ...b, status: 'rejected' } : b))
      )
      alert('Booking rejected.')
    }
  }

  const handlePrevMonth = () => {
    setCurrentMonth((prev) => {
      if (prev === 0) {
        setCurrentYear((y) => y - 1)
        return 11
      }
      return prev - 1
    })
  }

  const handleNextMonth = () => {
    setCurrentMonth((prev) => {
      if (prev === 11) {
        setCurrentYear((y) => y + 1)
        return 0
      }
      return prev + 1
    })
  }

  const calendarDays = getDaysInMonth()

  return (
    <div className="dashboard-content">
      <h1>Vendor Dashboard</h1>

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
        <p style={{ margin: 0 }}>Welcome back, Jane!</p>
        <div style={{ 
          background: 'linear-gradient(135deg, var(--primary-pink), var(--dark-pink))', 
          padding: '4px 12px', 
          borderRadius: '999px', 
          color: 'white', 
          fontSize: '0.875rem', 
          fontWeight: '600', 
          display: 'flex', 
          alignItems: 'center', 
          gap: '6px' 
        }}>
          <i className="fas fa-star"></i>
          Standard Plan
        </div>
        <span style={{ color: 'var(--muted-gray)', fontSize: '0.875rem' }}>
          (Validity ends on Nov 23, 2025)
        </span>
      </div>

      <p>Here's an overview of your business.</p>

      {/* Stats Cards */}
      <div className="grid-container col-4">
        <div className="card stats-card">
          <div className="card-header">
            <div className="card-icon">
              <i className="fas fa-concierge-bell"></i>
            </div>
          </div>
          <div className="stats-value">12</div>
          <div className="stats-label">Total Services</div>
          <div className="stats-change positive">
            <i className="fas fa-arrow-up"></i> 2 new this month
          </div>
        </div>
        
        <div className="card stats-card">
          <div className="card-header">
            <div className="card-icon">
              <i className="fas fa-clock"></i>
            </div>
          </div>
          <div className="stats-value">8</div>
          <div className="stats-label">Pending Bookings</div>
          <div className="stats-change positive">
            <i className="fas fa-arrow-up"></i> 3 new this week
          </div>
        </div>
        
        <div className="card stats-card">
          <div className="card-header">
            <div className="card-icon">
              <i className="fas fa-calendar-check"></i>
            </div>
          </div>
          <div className="stats-value">24</div>
          <div className="stats-label">Confirmed Bookings</div>
          <div className="stats-change positive">
            <i className="fas fa-arrow-up"></i> 5 new this month
          </div>
        </div>
        
        <div className="card stats-card">
          <div className="card-header">
            <div className="card-icon">
              <i className="fas fa-dollar-sign"></i>
            </div>
          </div>
          <div className="stats-value">$12,450</div>
          <div className="stats-label">Total Earnings</div>
          <div className="stats-change positive">
            <i className="fas fa-arrow-up"></i> 15% from last month
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid-container col-2">
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Booking Overview</h2>
          </div>
          <div className="chart-container">
            <Line data={bookingOverviewData} options={chartOptions} />
          </div>
        </div>
        
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Revenue Overview</h2>
          </div>
          <div className="chart-container">
            <Bar data={revenueData} options={chartOptions} />
          </div>
        </div>
      </div>

      {/* Calendar Section */}
      <div className="calendar-section">
        <div className="calendar-page-layout">
          <div className="calendar-container">
            <div className="calendar-header">
              <div className="calendar-title">
                <i className="fas fa-calendar-alt"></i>
                Schedule 
              </div>
              <div className="calendar-controls">
                <div className="calendar-nav">
                  <button className="prev-month" aria-label="Previous month" onClick={handlePrevMonth}>
                    <i className="fas fa-chevron-left"></i>
                  </button>
                  <div className="calendar-month">{months[currentMonth]} {currentYear}</div>
                  <button className="next-month" aria-label="Next month" onClick={handleNextMonth}>
                    <i className="fas fa-chevron-right"></i>
                  </button>
                </div>
               
              </div>
            </div>
            
            <div className="calendar-weekdays">
              <div className="weekday">Sun</div>
              <div className="weekday">Mon</div>
              <div className="weekday">Tue</div>
              <div className="weekday">Wed</div>
              <div className="weekday">Thu</div>
              <div className="weekday">Fri</div>
              <div className="weekday">Sat</div>
            </div>
            
            <div className="calendar-days">
              {calendarDays.map((dayData, idx) => (
                <div 
                  key={idx}
                  className={`calendar-day ${dayData.otherMonth ? 'other-month' : ''} ${dayData.isToday ? 'today' : ''} ${dayData.isBlocked ? 'blocked' : ''} ${dayData.isBooked ? 'booked' : ''} ${selectedDay === dayData.day ? 'selected' : ''}`}
                  onClick={() => !dayData.otherMonth && setSelectedDay(dayData.day)}
                >
                  <div className="day-number">{dayData.day}</div>
                  {dayData.events.length > 0 && (
                    <div className="day-events">
                      {dayData.events.map((event, i) => (
                        <div key={i} className="day-event">{event}</div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="calendar-legend">
              <div className="legend-item">
                <div className="legend-color blocked"></div>
                <span>Blocked</span>
              </div>
              <div className="legend-item">
                <div className="legend-color unblocked"></div>
                <span>Available</span>
              </div>
              <div className="legend-item">
                <div className="legend-color booked"></div>
                <span>Booked</span>
              </div>
            </div>
          </div>

          {/* Event Details Sidebar */}
          <aside className="event-details card">
            <div className="event-details-header">
              <h2 className="event-details-title" style={{ fontSize: '1rem', marginBottom: '4px' }}>
                November {selectedDay || 15}, 2023
              </h2>
            </div>
            
            <div className="event-date" style={{ fontSize: '0.813rem', marginBottom: '8px' }}>
              <i className="fas fa-calendar-day"></i>
              <span>Wednesday, November {selectedDay || 15}, 2023</span>
            </div>
            
            <h3 style={{ fontSize: '0.875rem', marginBottom: '8px' }}>Events</h3>
            <div className="event-list">
              {selectedDay === 15 && (
                <div className="event-item" style={{ padding: '8px' }}>
                  <div className="event-time" style={{ fontSize: '0.813rem' }}>10:00 AM</div>
                  <div className="event-info">
                    <div className="event-title" style={{ fontSize: '0.875rem' }}>Johnson Wedding</div>
                    <div className="event-client" style={{ fontSize: '0.75rem' }}>Client: Sarah Johnson</div>
                  </div>
                </div>
              )}
            </div>
            
            <div className="event-details-content">
              <div className="form-group">
                <label className="form-label">Event & Time</label>
                <p>Johnson Wedding Photography<br />10:00 AM - 4:00 PM</p>
              </div>
              
              <div className="form-group">
                <label className="form-label">Location & Amount</label>
                <p>Grand Plaza Hotel • $1,200</p>
              </div>
            </div>
            
            <div className="date-actions">
              <Link to="/bookings/1" className="btn btn-primary btn-icon btn-sm">
                <i className="fas fa-eye"></i> View Details
              </Link>
            </div>
          </aside>
        </div>
      </div>

      {/* Upcoming Events Section */}
      <div className="upcoming-orders">
        <div className="card">
          <div className="section-header">
            <h3 className="section-title">
              <i className="fas fa-calendar-alt"></i>
              Upcoming Events
            </h3>
            <Link to="/bookings" className="btn btn-outline">
              <i className="fas fa-external-link-alt"></i>
              View All
            </Link>
          </div>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Client</th>
                  <th>Service</th>
                  <th>Date</th>
                  <th>Time Left</th>
                  <th>Amount</th>
                  <th>View</th>
                </tr>
              </thead>
              <tbody>
                {upcomingEvents.map((event) => (
                  <tr key={event.id}>
                    <td>
                      <div className="client-info">
                        <img src={event.clientImage} alt="Client" />
                        <span>{event.client}</span>
                      </div>
                    </td>
                    <td>{event.service}</td>
                    <td>{event.date}</td>
                    <td>
                      <span className="time-left">
                        <i className="far fa-clock"></i>
                        {event.timeLeft}
                      </span>
                    </td>
                    <td>{event.amount}</td>
                    <td>
                      <Link to={`/bookings/${event.id}`} className="btn btn-outline btn-sm">
                        <i className="fas fa-eye"></i>
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Recent Bookings Section */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Recent Booking Requests</h2>
          <Link to="/bookings" className="btn btn-outline">View All</Link>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Client</th>
                <th>Service</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
                <th style={{ minWidth: '200px' }}>Actions</th>
                <th>View</th>
              </tr>
            </thead>
            <tbody>
              {recentBookings.map((b) => (
                <tr key={b.id}>
                  <td>
                    <div className="client-info">
                      <img src={b.clientImage} alt="Client" width="30" height="30" style={{ borderRadius: '50%' }} />
                      <span>{b.client}</span>
                    </div>
                  </td>
                  <td>{b.service}</td>
                  <td>{b.date}</td>
                  <td>{b.amount}</td>
                  <td><span className={`status-badge ${b.status === 'pending' ? 'pending' : 'confirmed'}`}>{b.status}</span></td>
                  <td style={{ whiteSpace: 'nowrap' }}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        className="btn btn-success btn-sm"
                        style={{ padding: '6px 12px' }}
                        onClick={() => handleAccept(b.id)}
                        disabled={b.status === 'confirmed'}
                      >
                        <i className="fas fa-check"></i> Accept
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        style={{ padding: '6px 12px' }}
                        onClick={() => handleReject(b.id)}
                        disabled={b.status === 'confirmed'}
                      >
                        <i className="fas fa-times"></i> Reject
                      </button>
                    </div>
                  </td>
                  <td>
                    <Link to={`/bookings/${b.id}`} className="btn btn-outline btn-sm" style={{ padding: '6px 12px' }}>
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

export default Dashboard
