import React, { useEffect, useMemo, useState } from "react";
import "./VendorSignupPage.css";
import "./VendorDetailPage.css";
import { vendorCategories } from "./vendorData";
import { FaCalendarAlt, FaClock, FaUsers, FaMapMarkerAlt, FaPhone, FaEnvelope, FaStar, FaCheck, FaHeart, FaInfoCircle, FaGlobe, FaWhatsapp } from "react-icons/fa";

function VendorDetailPage() {
  const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";
  const [service, setService] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedCalendarEntry, setSelectedCalendarEntry] = useState(null);
  const [vendorCalendar, setVendorCalendar] = useState([]);
  const [form, setForm] = useState({ 
    fromName: "", 
    fromEmail: "", 
    fromPhone: "", 
    message: "",
    eventType: "",
    eventDate: "",
    eventTime: "",
    guestCount: ""
  });
  const [toast, setToast] = useState("");
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [showConfirmationPopup, setShowConfirmationPopup] = useState(false);
  const [showChatPanel, setShowChatPanel] = useState(false);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [userId, setUserId] = useState(null);

  const params = useMemo(() => new URLSearchParams(window.location.search), []);
  const id = params.get('id');
  const type = params.get('type');

  useEffect(() => {
    if (!id) return;
    fetch(`${API_BASE}/vendor-services/${id}`)
      .then(async (r) => {
        if (r.ok) return r.json();
        throw new Error('not-found');
      })
      .then(d => {
        setService(d.service || null);
        // Fetch vendor calendar if service has vendorId
        if (d.service?.vendorId) {
          fetchVendorCalendar(d.service.vendorId);
        }
      })
      .catch(() => {
        const cat = vendorCategories[type || 'photographers'];
        const found = cat?.vendors?.find(v => String(v.id) === String(id));
        if (found) {
          setService({
            _id: id,
            name: found.name,
            city: found.city,
            location: found.location,
            image: found.image,
            price: found.price,
            priceUnit: found.priceUnit,
            services: found.services,
            vegPrice: found.vegPrice,
            nonVegPrice: found.nonVegPrice,
            capacity: found.capacity,
            rooms: found.rooms,
            venueTypes: found.venueTypes,
            features: found.features || [],
            rating: found.rating || 4.5,
            reviews: found.reviews || 10,
            phone: found.phone || '+91 1234567890',
            email: found.email || 'vendor@example.com',
            description: found.description || 'Experience exceptional service with our premium offerings. We are committed to providing the best quality and memorable experiences for your special occasions.',
            website: found.website || 'www.vendorwebsite.com',
          });
        }
      });
  }, [API_BASE, id, type]);

  const fetchVendorCalendar = async (vendorId) => {
    try {
      // Use public endpoint to get vendor's calendar without authentication
      const res = await fetch(`${API_BASE}/vendor/${vendorId}/calendar`);
      if (res.ok) {
        const data = await res.json();
        setVendorCalendar(data.calendars || []);
      }
    } catch (error) {
      console.error('Error fetching vendor calendar:', error);
      setVendorCalendar([]); // Set empty array on error
    }
  };

  const handleDateClick = (dayData) => {
    setSelectedDate(dayData);
    setSelectedCalendarEntry(dayData.calendarEntry || null);
  };

  const update = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const bookNow = async (e) => {
    e.preventDefault();
    if (!service?._id) return;
    
    // Check if user is logged in
    const token = localStorage.getItem('token');
    if (!token) {
      setToast('Please login to book this service');
      setTimeout(() => {
        setToast('');
        // Redirect to login page
        window.location.href = '/?page=login';
      }, 2000);
      return;
    }
    
    // Calculate review deadline (48 hours from now)
    const reviewDeadline = new Date();
    reviewDeadline.setHours(reviewDeadline.getHours() + 48);
    
    try {
      const res = await fetch(`${API_BASE}/vendor-services/${service._id}/orders`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ 
          ...form, 
          type: 'booking',
          reviewDeadline: reviewDeadline.toISOString()
        })
      });
      const data = await res.json();
      
      if (!res.ok) {
        // If error is due to authentication, redirect to login
        if (res.status === 401) {
          setToast('Session expired. Please login again.');
          setTimeout(() => {
            localStorage.removeItem('token');
            window.location.href = '/?page=login';
          }, 2000);
          return;
        }
        return setToast(data.message || 'Booking failed');
      }
      
      // Show confirmation popup
      setShowConfirmationPopup(true);
      setShowBookingForm(false);
      
      // Reset form after a delay
      setTimeout(() => {
        setForm({ fromName: "", fromEmail: "", fromPhone: "", message: "", eventType: "", eventDate: "", eventTime: "", guestCount: "" });
      }, 1000);
    } catch (error) {
      console.error('Booking error:', error);
      setToast('Failed to submit booking. Please try again.');
      setTimeout(() => setToast(''), 3000);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!service?._id) return;
    
    // Check if user is logged in
    const token = localStorage.getItem('token');
    if (!token) {
      setToast('Please login to send a message');
      setTimeout(() => {
        setToast('');
        window.location.href = '/?page=login';
      }, 2000);
      return;
    }
    
    try {
    const res = await fetch(`${API_BASE}/vendor-services/${service._id}/orders`, {
      method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ fromName: form.fromName, fromEmail: form.fromEmail, fromPhone: form.fromPhone, message: form.message, type: 'message' })
    });
    const data = await res.json();
      
      if (!res.ok) {
        if (res.status === 401) {
          setToast('Session expired. Please login again.');
          setTimeout(() => {
            localStorage.removeItem('token');
            window.location.href = '/?page=login';
          }, 2000);
          return;
        }
        return setToast(data.message || 'Failed');
      }
      
      setToast('Message sent successfully!');
      setTimeout(() => {
        setToast('');
        setShowBookingForm(false);
      }, 2000);
    } catch (error) {
      console.error('Message error:', error);
      setToast('Failed to send message. Please try again.');
      setTimeout(() => setToast(''), 3000);
    }
  };

  // Chat messaging functions
  const openChatPanel = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      setToast('Please login to send a message');
      setTimeout(() => {
        setToast('');
        window.location.href = '/?page=login';
      }, 2000);
      return;
    }

    // Get user ID from token
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      setUserId(payload.id);
      
      // Fetch existing messages
      if (service?.vendorId) {
        const response = await fetch(`${API_BASE}/messages/${payload.id}/${service.vendorId}`);
        if (response.ok) {
          const data = await response.json();
          setMessages(data.messages || []);
        }
      }
      
      setShowChatPanel(true);
    } catch (error) {
      console.error('Error opening chat:', error);
      setToast('Failed to open chat');
    }
  };

  const sendChatMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !userId || !service?.vendorId) return;

    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`${API_BASE}/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          receiverId: service.vendorId,
          message: newMessage
        })
      });

      if (response.ok) {
        const data = await response.json();
        setMessages([...messages, data.message]);
        setNewMessage("");
      } else {
        setToast('Failed to send message');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      setToast('Failed to send message');
    }
  };

  const handlePrevMonth = () => {
    setCurrentMonth((prev) => {
      if (prev === 0) {
        setCurrentYear((y) => y - 1);
        return 11;
      }
      return prev - 1;
    });
  };

  const handleNextMonth = () => {
    setCurrentMonth((prev) => {
      if (prev === 11) {
        setCurrentYear((y) => y + 1);
        return 0;
      }
      return prev + 1;
    });
  };

  // Refresh calendar when month/year changes
  useEffect(() => {
    if (service?.vendorId) {
      fetchVendorCalendar(service.vendorId);
    }
  }, [currentMonth, currentYear, service?.vendorId]);

  const getDaysInMonth = () => {
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const days = [];
    
    const prevMonthDays = new Date(currentYear, currentMonth, 0).getDate();
    for (let i = firstDay - 1; i >= 0; i--) {
      const dayDate = new Date(currentYear, currentMonth - 1, prevMonthDays - i);
      days.push({ day: prevMonthDays - i, otherMonth: true, booked: false, blocked: false, fullDate: dayDate });
    }
    
    for (let i = 1; i <= daysInMonth; i++) {
      const dayDate = new Date(currentYear, currentMonth, i);
      const dateStr = dayDate.toISOString().split('T')[0];
      
      // Check if this date is in vendor calendar (blocked or booked)
      const calendarEntry = vendorCalendar.find(c => {
        const calDate = new Date(c.date).toISOString().split('T')[0];
        return calDate === dateStr;
      });
      
      const isBooked = calendarEntry?.status === 'frozen_auto';
      const isBlocked = calendarEntry?.status === 'frozen_manual';
      
      days.push({ 
        day: i, 
        otherMonth: false, 
        booked: isBooked,
        blocked: isBlocked,
        isToday: new Date().getDate() === i && new Date().getMonth() === currentMonth && new Date().getFullYear() === currentYear,
        fullDate: dayDate,
        calendarEntry: calendarEntry
      });
    }
    
    const remaining = 42 - days.length;
    for (let i = 1; i <= remaining; i++) {
      const dayDate = new Date(currentYear, currentMonth + 1, i);
      days.push({ day: i, otherMonth: true, booked: false, fullDate: dayDate });
    }
    
    return days;
  };

  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  if (!service) return <div style={{ padding: 24 }}>Loading...</div>;

  return (
    <div className="vendor-detail-page">
      {toast && (
        <div className="success-toast floating-toast">{toast}</div>
      )}

      {/* Hero Section */}
      <div className="vendor-hero-header">
        <div className="hero-image-wrapper">
          <img src={service.image} alt={service.name} className="hero-image" />
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <div className="hero-rating">
            <FaStar /> {service.rating} ({service.reviews} reviews)
          </div>
          <h1 className="hero-title">{service.name}</h1>
          <p className="hero-location">
            <FaMapMarkerAlt /> {service.city}{service.location ? `, ${service.location}` : ''}
          </p>
              {(service.vegPrice || service.nonVegPrice) && (
            <div className="hero-pricing">
              {service.vegPrice && <span className="price-tag">Veg: {service.vegPrice}</span>}
              {service.nonVegPrice && <span className="price-tag">Non-Veg: {service.nonVegPrice}</span>}
                </div>
              )}
            </div>
          </div>

             <div className="vendor-content-wrapper">
         <div className="vendor-main-column">
           {/* Vendor Information */}
          {service.vendor && (
            <div className="service-info-card">
              <h2 className="card-title">Business Information</h2>
              <div className="service-info-grid">
                {service.vendor.businessName && (
                  <div className="info-item">
                    <div className="info-icon"><FaInfoCircle /></div>
                    <div>
                      <h4>Business Name</h4>
                      <p>{service.vendor.businessName}</p>
                    </div>
                  </div>
                )}
                {service.vendor.contactName && (
                  <div className="info-item">
                    <div className="info-icon"><FaUsers /></div>
                    <div>
                      <h4>Contact Person</h4>
                      <p>{service.vendor.contactName}</p>
                    </div>
                  </div>
                )}
                {service.vendor.city && (
                  <div className="info-item">
                    <div className="info-icon"><FaMapMarkerAlt /></div>
                    <div>
                      <h4>Location</h4>
                      <p>{service.vendor.city}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* About Section */}
          <div className="service-info-card">
            <h2 className="card-title">About This Service</h2>
            <p className="about-description">
              {service.description || 'Experience exceptional service with our premium offerings. We are committed to providing the best quality and memorable experiences for your special occasions. Our team of professionals ensures every detail is perfect, making your event truly special and unforgettable.'}
            </p>
          </div>

          {/* Contact Information */}
          <div className="service-info-card">
            <h2 className="card-title">Contact Information</h2>
            <div className="contact-details-grid">
              {service.vendor?.phone && (
                <div className="contact-detail-item">
                  <div className="contact-icon phone-icon">
                    <FaPhone />
                  </div>
                  <div className="contact-info">
                    <h4>Phone</h4>
                    <p>{service.vendor.phone}</p>
                    <a href={`tel:${service.vendor.phone}`} className="contact-link">Call Now</a>
                  </div>
                </div>
              )}

              {service.vendor?.email && (
                <div className="contact-detail-item">
                  <div className="contact-icon email-icon">
                    <FaEnvelope />
                  </div>
                  <div className="contact-info">
                    <h4>Email</h4>
                    <p>{service.vendor.email}</p>
                    <a href={`mailto:${service.vendor.email}`} className="contact-link">Send Email</a>
                  </div>
                </div>
              )}

              {service.vendor?.phone && (
                <div className="contact-detail-item">
                  <div className="contact-icon whatsapp-icon">
                    <FaWhatsapp />
                  </div>
                  <div className="contact-info">
                    <h4>WhatsApp</h4>
                    <p>{service.vendor.phone}</p>
                    <a href={`https://wa.me/${service.vendor.phone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="contact-link">Chat Now</a>
                  </div>
            </div>
          )}

              {service.website && (
                <div className="contact-detail-item">
                  <div className="contact-icon website-icon">
                    <FaGlobe />
                  </div>
                  <div className="contact-info">
                    <h4>Website</h4>
                    <p>{service.website}</p>
                    <a href={`https://${service.website.replace(/^https?:\/\//, '')}`} target="_blank" rel="noopener noreferrer" className="contact-link">Visit Website</a>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Tags */}
          {(service.venueTypes?.length > 0 || service.features?.length > 0) && (
            <div className="service-info-card">
          {service.venueTypes?.length > 0 && (
                <div>
                  <h3 className="tags-heading">Venue Types</h3>
                  <div className="tags-container">
                    {service.venueTypes.map((type, i) => (
                      <span key={i} className="service-tag">{type}</span>
                    ))}
                  </div>
            </div>
          )}
          {service.features?.length > 0 && (
                <div style={{ marginTop: '20px' }}>
                  <h3 className="tags-heading">Features</h3>
                  <div className="tags-container">
                    {service.features.map((feature, i) => (
                      <span key={i} className="feature-tag">
                        <FaCheck /> {feature}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Calendar - Small & Compact */}
          <div className="service-info-card">
            <div className="calendar-header-small">
              <h2 className="card-title" style={{ margin: 0 }}>Check Availability</h2>
              <div className="calendar-nav-small">
                <button onClick={handlePrevMonth} className="calendar-nav-btn-small">&lt;</button>
                <span className="calendar-month-small">{months[currentMonth]} {currentYear}</span>
                <button onClick={handleNextMonth} className="calendar-nav-btn-small">&gt;</button>
              </div>
            </div>
            
            <div className="calendar-compact">
              <div className="calendar-weekdays-compact">
                <div className="weekday-compact">S</div>
                <div className="weekday-compact">M</div>
                <div className="weekday-compact">T</div>
                <div className="weekday-compact">W</div>
                <div className="weekday-compact">T</div>
                <div className="weekday-compact">F</div>
                <div className="weekday-compact">S</div>
              </div>
              <div className="calendar-days-compact">
                {getDaysInMonth().map((day, idx) => {
                  const isSelected = selectedDate?.fullDate && day.fullDate && 
                    selectedDate.fullDate.getTime() === day.fullDate.getTime();
                  
                  return (
                    <div
                      key={idx}
                      className={`calendar-day-compact ${day.otherMonth ? 'other-month' : ''} ${day.isToday ? 'today' : ''} ${day.booked ? 'booked' : ''} ${day.blocked ? 'blocked' : ''} ${isSelected ? 'selected' : ''}`}
                      onClick={() => !day.otherMonth && !day.booked && !day.blocked && handleDateClick(day)}
                      title={day.calendarEntry ? 
                        `${day.calendarEntry.status === 'frozen_auto' ? 'Booked - ' : 'Blocked - '}${day.calendarEntry.reason || 'Not available'}` : 
                        'Available'}
                    >
                      {day.day}
                    </div>
                  );
                })}
              </div>
              {selectedDate && (
                <div className="selected-date-text">
                  Selected: {months[currentMonth]} {selectedDate.day}, {currentYear}
                </div>
              )}
        </div>

            <div className="calendar-legend-compact">
              <div className="legend-compact"><div className="legend-dot-compact available"></div> Available</div>
              <div className="legend-compact"><div className="legend-dot-compact blocked"></div> Blocked</div>
              <div className="legend-compact"><div className="legend-dot-compact booked"></div> Booked</div>
            </div>
          </div>

          {/* Event Details Section - Show when booked date is selected */}
          {selectedCalendarEntry && selectedCalendarEntry.status === 'frozen_auto' && (
            <div className="service-info-card" style={{ marginTop: '20px' }}>
              <h2 className="card-title">Event Details</h2>
              <div className="event-details-grid">
                <div className="detail-item">
                  <div className="detail-label">Event</div>
                  <div className="detail-value">{selectedCalendarEntry.serviceName || 'Service'}</div>
                </div>
                {selectedCalendarEntry.userName && (
                  <div className="detail-item">
                    <div className="detail-label">Client</div>
                    <div className="detail-value">{selectedCalendarEntry.userName}</div>
                  </div>
                )}
                {selectedCalendarEntry.eventId?.eventTime && (
                  <div className="detail-item">
                    <div className="detail-label">Time</div>
                    <div className="detail-value">{selectedCalendarEntry.eventId.eventTime}</div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="service-info-card">
            <div className="action-buttons-row">
              <button onClick={() => setShowBookingForm(!showBookingForm)} className="btn-book-now-main">
                <FaCalendarAlt /> Book Now
              </button>
              <button onClick={openChatPanel} className="btn-message-main">
                <FaEnvelope /> Send Message
              </button>
                </div>
                </div>
              </div>

        {/* Booking Form Sidebar */}
        {showBookingForm && (
          <div className="booking-form-sidebar">
            <div className="booking-form-card-stylish">
              <h2 className="form-title-stylish">Book This Service</h2>
              <form onSubmit={bookNow} className="booking-form-stylish">
                <div className="form-group-stylish">
                  <label>Your Name *</label>
                  <input type="text" value={form.fromName} onChange={(e) => update('fromName', e.target.value)} required />
                </div>
                
                <div className="form-group-stylish">
                  <label>Email *</label>
                  <input type="email" value={form.fromEmail} onChange={(e) => update('fromEmail', e.target.value)} required />
                </div>
                
                <div className="form-group-stylish">
                  <label>Phone *</label>
                  <input type="tel" value={form.fromPhone} onChange={(e) => update('fromPhone', e.target.value)} required />
                </div>

                <div className="form-row-stylish">
                  <div className="form-group-stylish">
                    <label>Event Type *</label>
                    <select value={form.eventType} onChange={(e) => update('eventType', e.target.value)} required>
                      <option value="">Select</option>
                      <option value="Wedding">Wedding</option>
                      <option value="Birthday">Birthday</option>
                      <option value="Corporate">Corporate Event</option>
                      <option value="Anniversary">Anniversary</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="form-group-stylish">
                    <label>Guests *</label>
                    <input type="number" value={form.guestCount} onChange={(e) => update('guestCount', e.target.value)} required min="1" />
                  </div>
                </div>

                <div className="form-row-stylish">
                  <div className="form-group-stylish">
                    <label>Event Date *</label>
                    <input type="date" value={form.eventDate} onChange={(e) => update('eventDate', e.target.value)} required min={new Date().toISOString().split('T')[0]} />
                  </div>
                  <div className="form-group-stylish">
                    <label>Event Time *</label>
                    <input type="time" value={form.eventTime} onChange={(e) => update('eventTime', e.target.value)} required />
                </div>
              </div>

                <div className="form-group-stylish">
                  <label>Additional Message</label>
                  <textarea value={form.message} onChange={(e) => update('message', e.target.value)} rows="3" placeholder="Any special requirements..."></textarea>
                </div>

                <button type="submit" className="btn-submit-booking">
                  <FaCheck /> Book Now
                </button>
            </form>
          </div>
        </div>
        )}
      </div>

      {/* Booking Confirmation Popup */}
      {showConfirmationPopup && (
        <div className="booking-confirmation-popup-overlay">
          <div className="booking-confirmation-popup">
            <div className="popup-icon success-icon">
              <FaCheck />
            </div>
            <h2 className="popup-title">Booking Request Sent!</h2>
            <p className="popup-message">
              Your booking request has been successfully submitted to the vendor. 
              The vendor will review and respond to your request within <strong>24-48 hours</strong>.
            </p>
            <div className="popup-details">
              <h3>What happens next?</h3>
              <ul>
                <li>The vendor will review your booking request</li>
                <li>You'll receive a confirmation email once they respond</li>
                <li>Check your email for updates on the booking status</li>
              </ul>
            </div>
            <button onClick={() => setShowConfirmationPopup(false)} className="popup-close-btn">
              Got it!
            </button>
      </div>
        </div>
      )}

      {/* Chat Panel Sidebar */}
      {showChatPanel && (
        <div className="chat-panel-container">
          <div className="chat-panel-header">
            <h3>Chat with {service?.vendor?.businessName || service?.vendor?.contactName || 'Vendor'}</h3>
            <button className="chat-close-btn" onClick={() => setShowChatPanel(false)}>×</button>
          </div>
          <div className="chat-messages-container">
            {messages.map((msg, idx) => (
              <div key={idx} className={`chat-message ${msg.senderId === userId ? 'sent' : 'received'}`}>
                <div className="chat-message-content">{msg.message}</div>
                <div className="chat-message-time">{new Date(msg.createdAt).toLocaleString()}</div>
              </div>
            ))}
          </div>
          <form onSubmit={sendChatMessage} className="chat-input-form">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type your message..."
              className="chat-input"
            />
            <button type="submit" className="chat-send-btn">Send</button>
          </form>
        </div>
      )}
    </div>
  );
}

export default VendorDetailPage;


