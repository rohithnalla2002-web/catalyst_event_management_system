// src/pages/Calendar.jsx
import { useState } from 'react'
import '../css/pages/calendar.css'

const Calendar = () => {
  const [selectedDate, setSelectedDate] = useState(15)

  const currentMonth = 'November 2023'

  const days = Array.from({ length: 30 }).map((_, i) => ({
    day: i + 1,
    otherMonth: false,
    blocked: false
  }))

  const events = [
    { day: 10, title: 'Wedding Photography', type: 'wedding' },
    { day: 15, title: 'Johnson Wedding', type: 'wedding' },
    { day: 20, title: 'Corporate Event', type: 'corporate' },
    { day: 25, title: 'Birthday Party', type: 'birthday' },
    { day: 28, blocked: true },
    { day: 29, blocked: true },
    { day: 30, blocked: true }
  ]

  const getDayEvent = (day) => events.find((e) => e.day === day)
  const isToday = (day) => day === 14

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
                <button className="prev-month" aria-label="Previous month">
                  <i className="fas fa-chevron-left"></i>
                </button>
                <div className="calendar-month">{currentMonth}</div>
                <button className="next-month" aria-label="Next month">
                  <i className="fas fa-chevron-right"></i>
                </button>
              </div>
              <button className="btn btn-outline freeze-toggle" type="button">
                <i className="fas fa-snowflake"></i>
                Block/unblock Date
              </button>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="calendar-grid">
            {days.map((d, i) => {
              const event = getDayEvent(d.day)
              const isBlocked = event?.blocked
              const isSelected = selectedDate === d.day

              return (
                <div
                  key={i}
                  className={`calendar-day
                    ${d.otherMonth ? 'other-month' : ''}
                    ${isToday(d.day) ? 'today' : ''}
                    ${event && !isBlocked ? 'booked' : ''}
                    ${isBlocked ? 'blocked' : ''}
                    ${isSelected ? 'selected' : ''}
                  `}
                  onClick={() => setSelectedDate(d.day)}
                >
                  <div className="day-number">{d.day}</div>
                  {event && event.title && (
                    <div className={`day-event ${event.type}`}>{event.title}</div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Legend */}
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

        {/* Sidebar with event details */}
        <aside className="event-details card">
          <div className="event-details-header">
            <h2 className="event-details-title">November 15, 2023</h2>
          </div>

          <div className="event-date">
            <i className="fas fa-calendar-day"></i>
            <span>Wednesday, November 15, 2023</span>
          </div>

          <h3>Events</h3>
          <div className="event-list">
            <div className="event-item selected">
              <div className="event-time">10:00 AM</div>
              <div className="event-info">
                <div className="event-title">Johnson Wedding</div>
                <div className="event-client">Client: Sarah Johnson</div>
              </div>
              <span className="event-type wedding">Wedding</span>
            </div>
          </div>

          <div className="event-details-content">
            <div className="form-group">
              <label className="form-label">Event</label>
              <p>Johnson Wedding Photography</p>
            </div>
            <div className="form-group">
              <label className="form-label">Time</label>
              <p>10:00 AM - 4:00 PM</p>
            </div>
            <div className="form-group">
              <label className="form-label">Location</label>
              <p>Grand Plaza Hotel, 123 Main St</p>
            </div>
            <div className="form-group">
              <label className="form-label">Client</label>
              <p>Sarah Johnson</p>
            </div>
            <div className="form-group">
              <label className="form-label">Amount</label>
              <p>$1,200</p>
            </div>
          </div>
        </aside>
      </div>

      {/* Manage Availability Section */}
      <div className="card calendar-availability-card">
        <div className="card-header">
          <h2 className="card-title">Manage Availability</h2>
        </div>
        <div className="grid-container col-2">
          <div>
            <h3>Block/Unblock Dates</h3>
            <button className="btn btn-outline">Manage Dates</button>
          </div>
          <div>
            <h3>View Schedule</h3>
            <button className="btn btn-outline">View Schedule</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Calendar
