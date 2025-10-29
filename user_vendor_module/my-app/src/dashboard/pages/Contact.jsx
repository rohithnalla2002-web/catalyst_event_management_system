import React, { useState, useEffect } from 'react'
import '../css/pages/contact.css'

const Contact = ({ onNavigate }) => {
  const [isAvailable, setIsAvailable] = useState(true)

  useEffect(() => {
    const updateAvailabilityStatus = () => {
      const now = new Date()
      const day = now.getDay()
      const hour = now.getHours()
      
      let available = false
      
      if (day >= 1 && day <= 5) {
        available = hour >= 9 && hour < 20
      } else if (day === 6) {
        available = hour >= 10 && hour < 18
      }
      
      setIsAvailable(available)
    }

    updateAvailabilityStatus()
    const interval = setInterval(updateAvailabilityStatus, 60000)
    return () => clearInterval(interval)
  }, [])

  const showCallbackForm = () => {
    alert('Schedule a Call feature coming soon')
  }

  return (
    <div className="dashboard-content">
      <div className="content-header">
        <h1>Contact Support</h1>
      </div>

      <div className="contact-options">
        <div className="contact-card" onClick={() => onNavigate && onNavigate('messaging')}>
          <div className="contact-icon">
            <i className="fas fa-comments"></i>
          </div>
          <h3>Message Support</h3>
          <p>Get instant help from our support team through our messaging system. We typically respond within minutes during business hours.</p>
          <button className="btn btn-primary">Start Chat</button>
        </div>

        <div className="contact-card" onClick={showCallbackForm}>
          <div className="contact-icon">
            <i className="fas fa-phone-alt"></i>
          </div>
          <h3>Request a Call</h3>
          <p>Schedule a call with our support team at your preferred time. We: 'll call you back to discuss your concerns in detail.</p>
          <button className="btn btn-primary">Schedule Call</button>
        </div>
      </div>

      <div className="support-hours">
        <h4>Support Hours</h4>
        <p>Monday - Friday: 8:00 AM - 10:00 PM</p>
        <p>Saturday: 6:00 AM - 6:00 PM</p>
        <p>Sunday: Closed</p>
        <div className={`availability-status ${isAvailable ? 'available' : 'offline'}`}>
          <i className="fas fa-circle"></i>
          Support is {isAvailable ? 'currently available' : 'offline'}
        </div>
      </div>
    </div>
  )
}

export default Contact

