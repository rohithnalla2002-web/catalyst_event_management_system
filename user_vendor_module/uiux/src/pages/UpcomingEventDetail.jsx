import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useDashboard } from '../contexts/DashboardContext.jsx'
import '../css/pages/upcoming-event-detail.css'

const UpcomingEventDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { bookings, services, updateBooking } = useDashboard()
  
  const [booking, setBooking] = useState(null)
  const [showCancelModal, setShowCancelModal] = useState(false)

  useEffect(() => {
    // For demo, use mock data based on id
    const mockBookings = [
      {
        id: '1',
        client: 'John Doe',
        clientEmail: 'john.doe@email.com',
        clientAvatar: 'https://randomuser.me/api/portraits/men/32.jpg',
        title: 'Wedding Reception',
        bookingId: '#12345',
        date: 'August 15, 2024',
        time: '6:00 PM - 11:00 PM',
        location: 'The Grand Ballroom, 123 Main Street, Anytown, USA',
        service: 'Premium Photography Package — Includes full-day coverage, two photographers, and a digital album',
        cost: '$1,200.00',
        status: 'confirmed',
        notes: 'The client has requested a focus on candid shots during the reception. Also, please ensure to capture the details of the venue decor before guests arrive. A specific shot list will be provided a week before the event'
      },
      {
        id: '2',
        client: 'Sarah Johnson',
        clientEmail: 'sarah.j@email.com',
        clientAvatar: 'https://randomuser.me/api/portraits/women/44.jpg',
        title: 'Event Catering',
        bookingId: '#12346',
        date: 'August 20, 2024',
        time: '5:00 PM - 10:00 PM',
        location: 'Grand Plaza Hotel',
        service: 'Premium Catering Service',
        cost: '$800.00',
        status: 'confirmed',
        notes: 'Vegetarian options required. Please coordinate with venue for setup time'
      },
      {
        id: '3',
        client: 'Michael Brown',
        clientEmail: 'm.brown@email.com',
        clientAvatar: 'https://randomuser.me/api/portraits/men/67.jpg',
        title: 'Venue Decoration',
        bookingId: '#12347',
        date: 'August 25, 2024',
        time: '9:00 AM - 6:00 PM',
        location: 'The Garden Hall',
        service: 'Complete venue decoration package',
        cost: '$500.00',
        status: 'confirmed',
        notes: 'Focus on modern minimalist theme with floral arrangements'
      }
    ]

    const bookingData = mockBookings.find(b => b.id === id) || mockBookings[0]
    setBooking(bookingData)
  }, [id])

  if (!booking) {
    return (
      <div className="dashboard-content">
        <h1>Loading...</h1>
      </div>
    )
  }

  const handleCancel = () => {
    if (window.confirm('Are you sure you want to cancel this upcoming event?')) {
      updateBooking(booking.id, { status: 'cancelled' });
      alert('Event cancelled');
      navigate('/upcoming-events');
    }
  }

  const handleRequestReschedule = () => {
    alert('Reschedule request functionality coming soon');
  }

  const handleMessageClient = () => {
    alert(`Opening messaging with ${booking.client}`);
  }

  return (
    <div className="dashboard-content upcoming-event-detail-container">
      <div className="upcoming-event-detail-header">
        <div>
          <Link to="/upcoming-events" className="btn btn-outline btn-sm upcoming-event-detail-back-btn">
            <i className="fas fa-arrow-left"></i> Back to Bookings
          </Link>
          <h1 className="upcoming-event-detail-title">{booking.title}</h1>
          <div className="upcoming-event-detail-meta">
            <i className="fas fa-hashtag"></i>
            <span>Booking ID: {booking.bookingId}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UpcomingEventDetail;