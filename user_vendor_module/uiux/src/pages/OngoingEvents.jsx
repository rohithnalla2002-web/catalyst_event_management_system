import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../css/pages/ongoing-events.css'

const OngoingEvents = () => {
  const events = [
    {
      id: '1',
      title: 'Corporate Conference',
      client: 'Tech Corp',
      startTime: '9:00 AM',
      endTime: '6:00 PM',
      location: 'Convention Center',
      attendees: 250,
      status: 'ongoing'
    }
  ]

  return (
    <div className="dashboard-content">
      <h1>Ongoing Events</h1>
      <div className="card">
        <p className="ongoing-events-intro">
          You currently have {events.length} ongoing event{events.length !== 1 ? 's' : ''}
        </p>
        {events.map((event) => (
          <div key={event.id} className="ongoing-event-card">
            <div className="ongoing-event-header">
              <div>
                <h3 className="ongoing-event-title">{event.title}</h3>
                <p className="ongoing-event-client">{event.client}</p>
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
              <Link to={`/ongoing-events/${event.id}`} className="btn btn-primary">
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default OngoingEvents
