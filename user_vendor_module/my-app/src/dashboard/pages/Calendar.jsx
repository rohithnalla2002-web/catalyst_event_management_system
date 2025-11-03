// src/pages/Calendar.jsx
import { useState, useEffect } from 'react'
import '../css/pages/calendar.css'
import { usePopup } from '../../utils/popup'

const Calendar = () => {
  const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";
  
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(null)
  const [calendarData, setCalendarData] = useState([])
  const [loading, setLoading] = useState(true)
  const [showFreezeModal, setShowFreezeModal] = useState(false)
  const [freezeReason, setFreezeReason] = useState('')
  const [actionType, setActionType] = useState('freeze') // 'freeze' or 'unfreeze'
  const [selectedCalendarEntry, setSelectedCalendarEntry] = useState(null)
  const { showError, showSuccess, showWarning } = usePopup()

  // Get current month and year
  const month = currentDate.getMonth()
  const year = currentDate.getFullYear()

  // Get first day of month and number of days
  const firstDayOfMonth = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const daysInPrevMonth = new Date(year, month, 0).getDate()

  // Generate calendar days
  const generateCalendarDays = () => {
    const days = []
    
    // Previous month days
    for (let i = firstDayOfMonth - 1; i >= 0; i--) {
      days.push({
        day: daysInPrevMonth - i,
        otherMonth: true,
        fullDate: new Date(year, month - 1, daysInPrevMonth - i)
      })
    }
    
    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({
        day: i,
    otherMonth: false,
        fullDate: new Date(year, month, i)
      })
    }
    
    // Next month days to fill the grid
    const remainingDays = 42 - days.length // 6 weeks * 7 days
    for (let i = 1; i <= remainingDays; i++) {
      days.push({
        day: i,
        otherMonth: true,
        fullDate: new Date(year, month + 1, i)
      })
    }
    
    return days
  }

  const days = generateCalendarDays()

  useEffect(() => {
    fetchCalendarData()
  }, [year, month])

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

  const getCalendarEntry = (fullDate) => {
    if (!fullDate) return null
    const dateStr = fullDate.toISOString().split('T')[0]
    return calendarData.find(c => {
      const calDate = new Date(c.date).toISOString().split('T')[0]
      return calDate === dateStr
    })
  }

  const handleDateClick = (fullDate, entry) => {
    setSelectedDate(fullDate)
    setSelectedCalendarEntry(entry)
  }

  const handleFreezeClick = () => {
    if (!selectedDate) {
      showWarning('Please select a date first', 'Date Selection Required')
      return
    }
    
    if (selectedCalendarEntry) {
      // Date is already frozen, offer to unfreeze
      if (selectedCalendarEntry.status === 'frozen_auto') {
        showWarning('Cannot unfreeze date with confirmed booking. Please cancel the booking first.', 'Cannot Unfreeze')
        return
      }
      setActionType('unfreeze')
    } else {
      setActionType('freeze')
    }
    setShowFreezeModal(true)
  }

  const handleFreezeConfirm = async () => {
    if (actionType === 'freeze' && !freezeReason) {
      showWarning('Please provide a reason for blocking the date', 'Reason Required')
      return
    }

    try {
      const token = localStorage.getItem('token')
      const endpoint = actionType === 'freeze' 
        ? `${API_BASE}/vendor/calendar/freeze` 
        : `${API_BASE}/vendor/calendar/unfreeze`
      
      const body = {
        date: selectedDate.toISOString().split('T')[0]
      }
      
      if (actionType === 'freeze') {
        body.reason = freezeReason
      }

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(body)
      })

      const data = await res.json()
      
      if (res.ok) {
        await fetchCalendarData()
        setShowFreezeModal(false)
        setFreezeReason('')
        setSelectedDate(null)
        setSelectedCalendarEntry(null)
        showSuccess(data.message || 'Success!')
      } else {
        showError(data.message || 'Error updating calendar')
      }
    } catch (error) {
      console.error('Error updating calendar:', error)
      showError('Error updating calendar')
    }
  }

  const navigateMonth = (direction) => {
    const newDate = new Date(currentDate)
    newDate.setMonth(month + direction)
    setCurrentDate(newDate)
    setSelectedDate(null)
    setSelectedCalendarEntry(null)
  }

  const formatDateForDisplay = (date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  const isToday = (date) => {
    const today = new Date()
    return date && 
           date.getDate() === today.getDate() && 
           date.getMonth() === today.getMonth() && 
           date.getFullYear() === today.getFullYear()
  }

  const monthNames = ["January", "February", "March", "April", "May", "June", 
                      "July", "August", "September", "October", "November", "December"]
  const currentMonth = `${monthNames[month]} ${year}`

  return (
    <div className="dashboard-content calendar-page">
      <div className="calendar-hero" style={{ marginBottom: '24px' }}>
        <div className="calendar-hero-text">
          <h1>Calendar</h1>
          <p>Manage your availability and bookings with an immersive, full-width planner.</p>
        </div>
      </div>

      <div
        className="grid-container calendar-page-layout"
        style={{ gridTemplateColumns: '1fr 320px', gap: '24px' }}
      >
        {/* Main Calendar */}
        <div className="calendar-container calendar-container-xl">
          <div className="calendar-header">
            <div className="calendar-title">{currentMonth}</div>
            <div className="calendar-controls">
              <div className="calendar-nav">
                <button className="prev-month" aria-label="Previous month" onClick={() => navigateMonth(-1)}>
                  <i className="fas fa-chevron-left"></i>
                </button>
                <div className="calendar-month">{currentMonth}</div>
                <button className="next-month" aria-label="Next month" onClick={() => navigateMonth(1)}>
                  <i className="fas fa-chevron-right"></i>
                </button>
              </div>
              <button className="btn btn-outline freeze-toggle" type="button" onClick={handleFreezeClick}>
                <i className="fas fa-snowflake"></i>
                {selectedCalendarEntry ? 'Unblock Date' : 'Block Date'}
              </button>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="calendar-grid">
            {/* Weekday headers */}
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, i) => (
              <div key={i} className="calendar-weekday">{day}</div>
            ))}
            
            {/* Calendar days */}
            {days.map((d, i) => {
              const calendarEntry = getCalendarEntry(d.fullDate)
              const isSelected = selectedDate && 
                                selectedDate.getDate() === d.fullDate.getDate() && 
                                selectedDate.getMonth() === d.fullDate.getMonth() &&
                                selectedDate.getFullYear() === d.fullDate.getFullYear()
              
              let statusClass = 'unblocked'
              if (calendarEntry) {
                if (calendarEntry.status === 'frozen_auto') {
                  statusClass = 'blocked-auto'
                } else if (calendarEntry.status === 'frozen_manual') {
                  statusClass = 'blocked'
                }
              }

              return (
                <div
                  key={i}
                  className={`calendar-day
                    ${d.otherMonth ? 'other-month' : ''}
                    ${isToday(d.fullDate) ? 'today' : ''}
                    ${statusClass}
                    ${isSelected ? 'selected' : ''}
                  `}
                  onClick={() => handleDateClick(d.fullDate, calendarEntry)}
                  title={calendarEntry ? 
                    `${calendarEntry.status === 'frozen_auto' ? 'Booked - ' : 'Blocked - '}${calendarEntry.reason}` : 
                    'Available'}
                >
                  <div className="day-number" style={statusClass === 'blocked-auto' ? {color: 'white'} : {}}>{d.day}</div>
                  {calendarEntry && (
                    <div className={`day-event ${calendarEntry.status === 'frozen_auto' ? 'auto-blocked' : 'manual-blocked'}`}>
                      <i className={`fas ${calendarEntry.status === 'frozen_auto' ? 'fa-calendar-check' : 'fa-snowflake'}`}></i>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Legend */}
          <div className="calendar-legend">
            <div className="legend-item">
              <div className="legend-color unblocked"></div>
              <span>Available</span>
            </div>
            <div className="legend-item">
              <div className="legend-color blocked"></div>
              <span>Manually Blocked</span>
            </div>
            <div className="legend-item">
              <div className="legend-color blocked-auto"></div>
              <span>Booked (Auto-blocked)</span>
            </div>
          </div>
        </div>

        {/* Sidebar with event details */}
        <aside className="event-details card">
          <div className="event-details-header">
            <h2 className="event-details-title">
              {selectedDate ? formatDateForDisplay(selectedDate) : 'Select a Date'}
            </h2>
          </div>

          {selectedDate && (
            <>
          <div className="event-date">
            <i className="fas fa-calendar-day"></i>
                <span>{formatDateForDisplay(selectedDate)}</span>
          </div>

              {selectedCalendarEntry ? (
                <div className="event-details-content">
                  <div className="form-group">
                    <label className="form-label">Status</label>
                    <p className={`status-badge ${selectedCalendarEntry.status === 'frozen_auto' ? 'blocked-auto' : 'blocked'}`}>
                      {selectedCalendarEntry.status === 'frozen_auto' ? 'Booked' : 'Blocked'}
                    </p>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Reason</label>
                    <p>{selectedCalendarEntry.reason || 'N/A'}</p>
                  </div>
                  {selectedCalendarEntry.status === 'frozen_auto' && (
                    <>
                      {selectedCalendarEntry.userName && (
                        <div className="form-group">
                          <label className="form-label">Client</label>
                          <p>{selectedCalendarEntry.userName}</p>
                        </div>
                      )}
                      {selectedCalendarEntry.serviceName && (
                        <div className="form-group">
                          <label className="form-label">Service</label>
                          <p>{selectedCalendarEntry.serviceName}</p>
                        </div>
                      )}
                      {selectedCalendarEntry.userEmail && (
                        <div className="form-group">
                          <label className="form-label">Email</label>
                          <p>{selectedCalendarEntry.userEmail}</p>
                        </div>
                      )}
                      {selectedCalendarEntry.eventId && (
                        <>
                          {selectedCalendarEntry.eventId.location && (
                            <div className="form-group">
                              <label className="form-label">Location</label>
                              <p>{selectedCalendarEntry.eventId.location}</p>
                            </div>
                          )}
                          {selectedCalendarEntry.eventId.price && (
                            <div className="form-group">
                              <label className="form-label">Amount</label>
                              <p>${selectedCalendarEntry.eventId.price}</p>
                            </div>
                          )}
                        </>
                      )}
                    </>
                  )}
                  {selectedCalendarEntry.status === 'frozen_auto' && (
                    <div className="form-group">
                      <p style={{fontSize: '0.9rem', color: '#666', marginTop: '10px'}}>
                        <i className="fas fa-info-circle"></i> This date is auto-blocked due to a confirmed booking.
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="event-details-content">
                  <p style={{color: '#666'}}>This date is available. Click "Block Date" to block it.</p>
                </div>
              )}
            </>
          )}
        </aside>
      </div>

      {/* Freeze Modal */}
      {showFreezeModal && (
        <div className="modal-overlay" onClick={() => setShowFreezeModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{actionType === 'freeze' ? 'Block Date' : 'Unblock Date'}</h2>
              <button className="modal-close" onClick={() => setShowFreezeModal(false)}>×</button>
            </div>
            <div className="modal-body">
              {selectedDate && (
                <p>Date: {formatDateForDisplay(selectedDate)}</p>
              )}
              {actionType === 'freeze' && (
                <div className="form-group">
                  <label className="form-label">Reason for Blocking</label>
                  <textarea
                    className="form-control"
                    rows={3}
                    value={freezeReason}
                    onChange={(e) => setFreezeReason(e.target.value)}
                    placeholder="e.g., Personal leave, Out of station, Equipment maintenance"
                  />
        </div>
              )}
              {actionType === 'unfreeze' && (
                <p>Are you sure you want to unblock this date?</p>
              )}
          </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowFreezeModal(false)}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={handleFreezeConfirm}>
                {actionType === 'freeze' ? 'Block Date' : 'Unblock Date'}
              </button>
          </div>
        </div>
      </div>
      )}
    </div>
  )
}

export default Calendar
