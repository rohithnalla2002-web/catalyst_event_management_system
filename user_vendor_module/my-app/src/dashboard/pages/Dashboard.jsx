import React, { useState, useEffect } from 'react'
import { useDashboard } from '../contexts/DashboardContext.jsx'
import { Line, Bar } from 'react-chartjs-2'
import '../css/pages/dashboard.css'
import { usePopup } from '../../utils/popup'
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

const Dashboard = ({ onNavigate }) => {
  const { services, bookings } = useDashboard()
  const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";
  const { showInfo } = usePopup();
  
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth())
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear())
  const [selectedDay, setSelectedDay] = useState(null)
  const [calendarData, setCalendarData] = useState([])
  const [loading, setLoading] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState(null)
  
  // Dashboard data from database
  const [totalServices, setTotalServices] = useState(0)
  const [pendingBookings, setPendingBookings] = useState(0)
  const [confirmedBookings, setConfirmedBookings] = useState(0)
  const [totalEarnings, setTotalEarnings] = useState(0)
  const [upcomingEvents, setUpcomingEvents] = useState([])
  const [recentBookings, setRecentBookings] = useState([])
  const [bookingChartData, setBookingChartData] = useState([])
  const [revenueChartData, setRevenueChartData] = useState([])

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]

  // Fetch all dashboard data from database
  useEffect(() => {
    fetchDashboardData()
  }, [])

  // Fetch calendar data from database
  useEffect(() => {
    fetchCalendarData()
  }, [currentMonth, currentYear])

  // Helper function for calculating time left
  const getTimeLeft = (eventDate) => {
    if (!eventDate) return 'N/A'
    const now = new Date()
    const event = new Date(eventDate)
    const diffTime = Math.abs(event - now)
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    // If event date is in the future, show "in X days", if past, show "X days ago"
    if (event > now) {
      return `In ${diffDays} ${diffDays === 1 ? 'day' : 'days'}`
    } else {
      return `${diffDays} ${diffDays === 1 ? 'day' : 'days'} ago`
    }
  }

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('token')
      console.log('Fetching dashboard data... Token:', token ? 'exists' : 'missing')
      
      if (!token) {
        console.error('No token found!')
        return
      }
      
      // Fetch services
      const servicesRes = await fetch(`${API_BASE}/vendor-services/mine`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      
      if (!servicesRes.ok) {
        console.error('Services fetch failed:', servicesRes.status, servicesRes.statusText)
      }
      
      const servicesData = await servicesRes.json()
      console.log('Services data:', servicesData)
      const serviceCount = servicesData.services?.length || 0
      console.log('Setting total services to:', serviceCount)
      setTotalServices(serviceCount)
      
      // Fetch all orders
      const ordersRes = await fetch(`${API_BASE}/vendor-orders`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      
      if (!ordersRes.ok) {
        console.error('Orders fetch failed:', ordersRes.status, ordersRes.statusText)
      }
      
      const ordersData = await ordersRes.json()
      console.log('Orders data:', ordersData)
      const allOrders = ordersData.orders || []
      console.log('Total orders found:', allOrders.length)
      
      // Log sample order structure
      if (allOrders.length > 0) {
        console.log('Sample order structure:', allOrders[0])
        console.log('Order statuses:', allOrders.map(o => ({ _id: o._id, status: o.status })))
      }
      
      // Calculate stats
      const pending = allOrders.filter(o => o.status === 'pending').length
      const confirmed = allOrders.filter(o => o.status === 'confirmed' || o.status === 'accepted').length
      console.log('Calculated - Pending bookings:', pending, 'Confirmed bookings:', confirmed)
      setPendingBookings(pending)
      setConfirmedBookings(confirmed)
      
      // Fetch payments for revenue calculation
      const paymentsRes = await fetch(`${API_BASE}/vendor/payments`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      
      if (!paymentsRes.ok) {
        console.error('Payments fetch failed:', paymentsRes.status, paymentsRes.statusText)
      }
      
      const paymentsData = await paymentsRes.json()
      console.log('Payments data:', paymentsData)
      const allPayments = paymentsData.payments || []
      
      // Calculate total earnings from payments (actual received payments)
      const earnings = allPayments.reduce((sum, p) => {
        const amount = p.amount || 0
        return sum + amount
      }, 0)
      
      // Fallback: if no payments, calculate from confirmed orders
      const fallbackEarnings = earnings === 0 ? allOrders
        .filter(o => o.status === 'confirmed' || o.status === 'accepted')
        .reduce((sum, o) => {
          const price = o.vendorServiceId?.price || o.price || 0
          return sum + price
        }, 0) : earnings
      
      console.log('Total earnings from payments:', earnings, 'Fallback:', fallbackEarnings)
      setTotalEarnings(fallbackEarnings)
      
      // Get upcoming events (all bookings with future dates, not just confirmed)
      const upcoming = allOrders
        .filter(o => o.eventDate && new Date(o.eventDate) >= new Date())
        .sort((a, b) => new Date(a.eventDate) - new Date(b.eventDate))
        .slice(0, 3)
        .map(o => {
          console.log('Processing upcoming event:', o)
          return {
            id: o._id,
            client: o.fromName || o.userId?.name || o.fromEmail || 'Unknown',
            clientImage: `https://ui-avatars.com/api/?name=${encodeURIComponent(o.fromName || o.userId?.name || o.fromEmail || 'User')}&background=667eea&color=fff`,
            service: o.vendorServiceId?.name || 'Service',
            date: o.eventDate ? new Date(o.eventDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Date TBD',
            timeLeft: getTimeLeft(o.eventDate),
            amount: `$${o.vendorServiceId?.price || o.price || 0}`,
            status: o.status
          }
        })
      
      console.log('Upcoming events:', upcoming)
      setUpcomingEvents(upcoming)
      
      // Get recent bookings (last 3 bookings)
      // Sort orders by requested date (eventDate, newest first) and get the 3 most recent unique bookings
      const recent = [...allOrders]
        .sort((a, b) => {
          const dateA = new Date(a.eventDate || a.createdAt || 0)
          const dateB = new Date(b.eventDate || b.createdAt || 0)
          return dateB - dateA
        })
        .slice(0, 3)
        .map(o => {
          console.log('Processing recent booking:', o)
          return {
            id: o._id,
            client: o.fromName || o.userId?.name || o.fromEmail || 'Unknown',
            clientImage: `https://ui-avatars.com/api/?name=${encodeURIComponent(o.fromName || o.userId?.name || o.fromEmail || 'User')}&background=667eea&color=fff`,
            service: o.vendorServiceId?.name || 'Service',
            date: (o.eventDate || o.createdAt) ? new Date(o.eventDate || o.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Date TBD',
            amount: `$${o.vendorServiceId?.price || o.price || 0}`,
            status: o.status
          }
        })
      
      console.log('Recent bookings:', recent)
      setRecentBookings(recent)
      
      // Calculate chart data (last 12 months)
      const now = new Date()
      const monthlyData = []
      const monthlyRevenue = []
      
      for (let i = 11; i >= 0; i--) {
        const monthDate = new Date(now.getFullYear(), now.getMonth() - i, 1)
        const monthStr = monthDate.toLocaleDateString('en-US', { month: 'short' })
        
        const monthOrders = allOrders.filter(o => {
          const orderDate = new Date(o.eventDate || o.createdAt)
          return orderDate.getMonth() === monthDate.getMonth() && 
                 orderDate.getFullYear() === monthDate.getFullYear()
        })
        
        monthlyData.push(monthStr)
      }
      
      // Now set the chart data with complete arrays
      const bookingCounts = monthlyData.map((monthStr, idx) => {
        const monthDate = new Date(now.getFullYear(), now.getMonth() - (11 - idx), 1)
        return allOrders.filter(o => {
          const orderDate = new Date(o.eventDate || o.createdAt)
          return orderDate.getMonth() === monthDate.getMonth() && 
                 orderDate.getFullYear() === monthDate.getFullYear()
        }).length
      })
      
      const revenueAmounts = monthlyData.map((monthStr, idx) => {
        const monthDate = new Date(now.getFullYear(), now.getMonth() - (11 - idx), 1)
        return allOrders
          .filter(o => {
            const orderDate = new Date(o.eventDate || o.createdAt)
            return orderDate.getMonth() === monthDate.getMonth() && 
                   orderDate.getFullYear() === monthDate.getFullYear()
          })
          .filter(o => o.status === 'confirmed' || o.status === 'accepted')
          .reduce((sum, o) => sum + (o.vendorServiceId?.price || o.price || 0), 0)
      })
      
      setBookingChartData(bookingCounts)
      setRevenueChartData(revenueAmounts)
      
      console.log('Dashboard data fetch complete!')
      console.log('Summary:', {
        totalServices: serviceCount,
        pendingBookings: pending,
        confirmedBookings: confirmed,
        totalEarnings: earnings,
        upcomingEventsCount: upcoming.length,
        recentBookingsCount: recent.length
      })
      
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
      console.error('Error details:', error.message, error.stack)
    }
  }

  const fetchCalendarData = async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem('token')
      const res = await fetch(`${API_BASE}/vendor/calendar`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      const data = await res.json()
      setCalendarData(data.calendars || [])
    } catch (error) {
      console.error('Error fetching calendar data:', error)
    } finally {
      setLoading(false)
    }
  }

  // Get first day of month and number of days
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay()
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate()
  const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate()

  // Get calendar entry for a specific date
  const getCalendarEntry = (fullDate) => {
    if (!fullDate) return null
    const dateStr = fullDate.toISOString().split('T')[0]
    return calendarData.find(c => {
      const calDate = new Date(c.date).toISOString().split('T')[0]
      return calDate === dateStr
    })
  }

  // --- Calendar data with real database information ---
  const getDaysInMonth = () => {
    const days = []
    
    // Previous month days
    for (let i = firstDayOfMonth - 1; i >= 0; i--) {
      days.push({ 
        day: daysInPrevMonth - i, 
        otherMonth: true, 
        events: [],
        isBlocked: false,
        fullDate: new Date(currentYear, currentMonth - 1, daysInPrevMonth - i)
      })
    }
    
    // Current month days
    const today = new Date()
    for (let i = 1; i <= daysInMonth; i++) {
      const fullDate = new Date(currentYear, currentMonth, i)
      const calendarEntry = getCalendarEntry(fullDate)
      const isToday = fullDate.getDate() === today.getDate() && 
                     fullDate.getMonth() === today.getMonth() && 
                     fullDate.getFullYear() === today.getFullYear()
      
      const events = []
      let isBlocked = false
      let isBooked = false
      
      if (calendarEntry) {
        if (calendarEntry.status === 'frozen_auto') {
          isBooked = true
          events.push(calendarEntry.serviceName || 'Booked Event')
        } else if (calendarEntry.status === 'frozen_manual') {
          isBlocked = true
        }
      }
      
      days.push({ 
        day: i, 
        otherMonth: false, 
        events, 
        isBlocked, 
        isToday,
        isBooked,
        fullDate,
        calendarEntry
      })
    }
    
    // Next month days to fill the grid
    const remainingDays = 42 - days.length
    for (let i = 1; i <= remainingDays; i++) {
      days.push({ 
        day: i, 
        otherMonth: true, 
        events: [],
        isBlocked: false,
        fullDate: new Date(currentYear, currentMonth + 1, i)
      })
    }
    
    return days
  }

  // --- Charts ---
  const bookingOverviewData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Bookings',
        data: bookingChartData,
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
        data: revenueChartData,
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

  // Upcoming events and recent bookings are fetched from database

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
          <div className="stats-value">{totalServices}</div>
          <div className="stats-label">Total Services</div>
          <div className="stats-change positive">
            <i className="fas fa-concierge-bell"></i> Active services
          </div>
        </div>
        
        <div className="card stats-card">
          <div className="card-header">
            <div className="card-icon">
              <i className="fas fa-clock"></i>
            </div>
          </div>
          <div className="stats-value">{pendingBookings}</div>
          <div className="stats-label">Pending Bookings</div>
          <div className="stats-change positive">
            <i className="fas fa-hourglass-half"></i> Awaiting response
          </div>
        </div>
        
        <div className="card stats-card">
          <div className="card-header">
            <div className="card-icon">
              <i className="fas fa-calendar-check"></i>
            </div>
          </div>
          <div className="stats-value">{confirmedBookings}</div>
          <div className="stats-label">Confirmed Bookings</div>
          <div className="stats-change positive">
            <i className="fas fa-check-circle"></i> Confirmed
          </div>
        </div>
        
        <div className="card stats-card">
          <div className="card-header">
            <div className="card-icon">
              <i className="fas fa-dollar-sign"></i>
            </div>
          </div>
          <div className="stats-value">₹{Number(totalEarnings||0).toLocaleString('en-IN')}</div>
          <div className="stats-label">Total Earnings</div>
          <div className="stats-change positive">
            <i className="fas fa-chart-line"></i> Total revenue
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
                  onClick={() => {
                    if (!dayData.otherMonth) {
                      setSelectedDay(dayData.day)
                      setSelectedEvent(dayData.calendarEntry || null)
                    }
                  }}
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
                {selectedDay 
                  ? `${months[currentMonth]} ${selectedDay}, ${currentYear}` 
                  : `Select a Date`}
              </h2>
            </div>
            
            {selectedDay && (
              <>
            <div className="event-date" style={{ fontSize: '0.813rem', marginBottom: '8px' }}>
              <i className="fas fa-calendar-day"></i>
                  <span>{new Date(currentYear, currentMonth, selectedDay).toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</span>
            </div>
            
                {selectedEvent && selectedEvent.status === 'frozen_auto' ? (
                  <>
            <h3 style={{ fontSize: '0.875rem', marginBottom: '8px' }}>Events</h3>
            <div className="event-list">
                <div className="event-item" style={{ padding: '8px' }}>
                  <div className="event-info">
                          <div className="event-title" style={{ fontSize: '0.875rem' }}>
                            {selectedEvent.eventId?.fromName || 'Client'}
                          </div>
                          <div className="event-client" style={{ fontSize: '0.75rem' }}>
                            {selectedEvent.serviceName || 'Service'}
                          </div>
                  </div>
                </div>
            </div>
            
            <div className="event-details-content">
              <div className="form-group">
                        <label className="form-label">Client</label>
                        <p>{selectedEvent.userName || selectedEvent.eventId?.fromName || 'N/A'}</p>
              </div>
              
              <div className="form-group">
                        <label className="form-label">Service</label>
                        <p>{selectedEvent.serviceName || 'N/A'}</p>
                      </div>
                      
                      {selectedEvent.userEmail && (
                        <div className="form-group">
                          <label className="form-label">Email</label>
                          <p>{selectedEvent.userEmail}</p>
                        </div>
                      )}
                      
                      {selectedEvent.eventId?.location && (
                        <div className="form-group">
                          <label className="form-label">Location</label>
                          <p>{selectedEvent.eventId.location}</p>
                        </div>
                      )}
                      
                      {selectedEvent.eventId?.price && (
                        <div className="form-group">
                          <label className="form-label">Amount</label>
                          <p>${selectedEvent.eventId.price}</p>
                        </div>
                      )}
                    </div>
                  </>
                ) : selectedEvent && selectedEvent.status === 'frozen_manual' ? (
                  <div className="event-details-content">
                    <p style={{color: '#666'}}>This date is manually blocked.</p>
                    <div className="form-group">
                      <label className="form-label">Reason</label>
                      <p>{selectedEvent.reason || 'N/A'}</p>
              </div>
            </div>
                ) : (
                  <div className="event-details-content">
                    <p style={{color: '#666'}}>This date is available.</p>
            </div>
                )}
              </>
            )}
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
            <button 
              onClick={() => onNavigate && onNavigate('bookings')} 
              className="btn btn-outline"
            >
              <i className="fas fa-external-link-alt"></i>
              View All
            </button>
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
                {upcomingEvents.length > 0 ? upcomingEvents.map((event) => (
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
                      <button 
                        onClick={() => onNavigate && onNavigate('booking-detail')} 
                        className="btn btn-outline btn-sm"
                      >
                        <i className="fas fa-eye"></i>
                        View
                      </button>
                    </td>
                  </tr>
                )) : (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
                    No upcoming events
                  </td>
                </tr>
              )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Recent Bookings Section */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Recent Booking Requests</h2>
          <button 
            onClick={() => onNavigate && onNavigate('bookings')} 
            className="btn btn-outline"
          >
            View All
          </button>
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
              {recentBookings.length > 0 ? recentBookings.map((b) => (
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
                        onClick={() => showInfo('Please go to Bookings page to accept/reject orders', 'Navigate to Bookings')}
                        disabled={b.status === 'confirmed'}
                      >
                        <i className="fas fa-check"></i> Accept
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        style={{ padding: '6px 12px' }}
                        onClick={() => showInfo('Please go to Bookings page to accept/reject orders', 'Navigate to Bookings')}
                        disabled={b.status === 'confirmed'}
                      >
                        <i className="fas fa-times"></i> Reject
                      </button>
                    </div>
                  </td>
                  <td>
                    <button 
                      onClick={() => onNavigate && onNavigate('booking-detail')} 
                      className="btn btn-outline btn-sm" 
                      style={{ padding: '6px 12px' }}
                    >
                      <i className="fas fa-eye"></i> View
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
                    No recent bookings
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

