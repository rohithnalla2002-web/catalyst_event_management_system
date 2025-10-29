import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../css/pages/services.css'

const Services = () => {
  const [view, setView] = useState('grid')

  const serviceData = [
    {
      id: 'wedding-photography',
      title: 'Wedding Photography',
      price: '$1,200',
      bookings: 15,
      rating: '4.9',
      reviews: 28,
      status: 'active',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80'
    },
    {
      id: 'event-catering',
      title: 'Event Catering',
      price: '$800',
      bookings: 10,
      rating: '4.7',
      reviews: 15,
      status: 'active',
      image: 'https://images.unsplash.com/photo-1555244162-803834f70033?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80'
    },
    {
      id: 'venue-decoration',
      title: 'Venue Decoration',
      price: '$500',
      bookings: 8,
      rating: '4.8',
      reviews: 12,
      status: 'active',
      image: 'https://images.unsplash.com/photo-1478146059778-26028b07395a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80'
    },
    {
      id: 'dj-services',
      title: 'DJ Services',
      price: '$350',
      bookings: 5,
      rating: '4.5',
      reviews: 8,
      status: 'inactive',
      image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80'
    }
  ]

  return (
    <div className="dashboard-content">
      <div className="content-header">
        <div>
          <h1>My Services</h1>
          <p>Manage your event services and packages.</p>
        </div>
        <Link to="/add-service" className="btn btn-primary btn-icon">
          <i className="fas fa-plus"></i> Add New Service
        </Link>
      </div>

      <div className="view-toggle">
        <button 
          className={`btn btn-outline ${view === 'grid' ? 'active' : ''}`} 
          onClick={() => setView('grid')}
        >
          <i className="fas fa-th-large"></i> Grid View
        </button>
        <button 
          className={`btn btn-outline ${view === 'list' ? 'active' : ''}`} 
          onClick={() => setView('list')}
        >
          <i className="fas fa-list"></i> List View
        </button>
      </div>

      {view === 'grid' ? (
        <div className="services-grid">
          {serviceData.map((service) => (
            <div key={service.id} className="card service-card">
              <div className="service-image">
                <img src={service.image} alt={service.title} />
                <div className={`service-status ${service.status}`}>
                  {service.status === 'active' ? 'Active' : 'Inactive'}
                </div>
              </div>
              <div className="service-details">
                <h3>
                  <Link
                    to={`/services/${service.id}`}
                    style={{ color: 'inherit', textDecoration: 'none' }}
                  >
                    {service.title}
                  </Link>
                </h3>
                <div className="service-price">{service.price}</div>
                <div className="service-stats">
                  <div className="stat">
                    <i className="fas fa-calendar-check"></i> {service.bookings} Bookings
                  </div>
                  <div className="stat">
                    <i className="fas fa-star"></i> {service.rating} ({service.reviews})
                  </div>
                </div>
                <div className="service-actions">
                  <Link to={`/services/${service.id}`} className="btn btn-outline btn-icon">
                    <i className="fas fa-edit"></i> Edit
                  </Link>
                  <Link to={`/service-performance/${service.id}`} className="btn btn-outline btn-icon">
                    <i className="fas fa-chart-line"></i> Analytics
                  </Link>
                </div>
              </div>
            </div>
          ))}

          <div className="card service-card add-service-card">
            <div className="add-service-content">
              <i className="fas fa-plus-circle"></i>
              <h3>Add New Service</h3>
              <p>Create a new service or package for your clients</p>
              <Link to="/add-service" className="btn btn-primary">Add Service</Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="services-list">
          <div className="card">
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Service</th>
                    <th>Price</th>
                    <th>Bookings</th>
                    <th>Rating</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {serviceData.map((service) => (
                    <tr key={service.id}>
                      <td>
                        <div className="service-info">
                          <img
                            src={service.image}
                            alt={service.title}
                            width="50"
                            height="50"
                            style={{ borderRadius: '8px', marginRight: '10px' }}
                          />
                          {service.title}
                        </div>
                      </td>
                      <td>{service.price}</td>
                      <td>{service.bookings}</td>
                      <td>{service.rating}</td>
                      <td>
                        <span
                          className={`status-badge ${
                            service.status === 'active' ? 'confirmed' : 'pending'
                          }`}
                        >
                          {service.status === 'active' ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <Link to={`/services/${service.id}`} className="btn btn-outline btn-icon">
                            <i className="fas fa-eye"></i>
                          </Link>
                          <Link to={`/services/${service.id}`} className="btn btn-outline btn-icon">
                            <i className="fas fa-edit"></i>
                          </Link>
                          <Link to={`/service-performance/${service.id}`} className="btn btn-outline btn-icon">
                            <i className="fas fa-chart-line"></i>
                          </Link>
                          <button className="btn btn-outline btn-icon">
                            <i className="fas fa-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Services
