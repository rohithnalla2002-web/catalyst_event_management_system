import React, { useState, useEffect } from 'react'
import '../css/pages/services.css'

const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";

const Services = ({ onNavigate }) => {
  const [view, setView] = useState('grid')
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchServices()
  }, [])

  const fetchServices = async () => {
    try {
      const token = localStorage.getItem("token")
      if (!token) {
        alert("You are not logged in. Please login first.")
        return
      }
      
      const res = await fetch(API_BASE + "/vendor-services/mine", {
        headers: { Authorization: `Bearer ${token}` }
      })
      
      const data = await res.json()
      
      if (res.ok) {
        setServices(data.services || [])
      } else {
        console.error("Error fetching services:", data)
      }
    } catch (e) {
      console.error("Exception:", e)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (serviceId) => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      try {
        const token = localStorage.getItem("token")
        const res = await fetch(API_BASE + `/vendor-services/${serviceId}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` }
        })
        if (res.ok) {
          fetchServices()
        }
      } catch (e) {
        console.error("Failed to delete service:", e)
      }
    }
  }

  if (loading) {
    return (
      <div className="dashboard-content">
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <p>Loading services...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="dashboard-content">
      <div className="content-header">
        <div>
          <h1>My Services</h1>
          <p>Manage your event services and packages.</p>
        </div>
        <button 
          onClick={() => onNavigate && onNavigate('add-service')} 
          className="btn btn-primary btn-icon"
        >
          <i className="fas fa-plus"></i> Add New Service
        </button>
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

      {services.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
          <h3>No services yet</h3>
          <p>Add your first service to get started!</p>
          <button 
            onClick={() => onNavigate && onNavigate('add-service')} 
            className="btn btn-primary"
          >
            Add Service
          </button>
        </div>
      ) : view === 'grid' ? (
        <div className="services-grid">
          {services.map((service) => (
            <div key={service._id} className="card service-card">
              <div 
                className="service-image" 
                onClick={() => onNavigate && onNavigate(`service-overview-${service._id}`)}
                style={{ cursor: 'pointer' }}
              >
                <img src={service.image || 'https://via.placeholder.com/400x300'} alt={service.name} />
                <div className="service-status active">Active</div>
              </div>
              <div className="service-details">
                <h3>
                  <button
                    onClick={() => onNavigate && onNavigate(`service-overview-${service._id}`)}
                    style={{ color: 'inherit', textDecoration: 'none', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', fontWeight: '600' }}
                  >
                    {service.name}
                  </button>
                </h3>
                <div className="service-price">
                  {service.vegPrice && service.nonVegPrice ? (
                    <>₹{service.vegPrice} / ₹{service.nonVegPrice}</>
                  ) : service.price ? (
                    <>₹{service.price}</>
                  ) : (
                    'Contact for price'
                  )}
                </div>
                <div className="service-info-text">
                  <div className="service-type">
                    <i className="fas fa-tag"></i> {service.type}
                    {service.subcategory && <span> - {service.subcategory}</span>}
                  </div>
                  {service.location && (
                    <div className="service-location">
                      <i className="fas fa-map-marker-alt"></i> {service.location}, {service.city}
                    </div>
                  )}
                  {service.capacity && (
                    <div className="service-capacity">
                      <i className="fas fa-users"></i> Capacity: {service.capacity}
                    </div>
                  )}
                </div>
                <div className="service-stats">
                  <div className="stat">
                    <i className="fas fa-map-marker-alt"></i> {service.city}
                  </div>
                  <div className="stat">
                    <i className="fas fa-star"></i> {service.rating || 4.5} ({service.reviews || 0})
                  </div>
                </div>
                {service.features && service.features.length > 0 && (
                  <div className="service-features">
                    {service.features.slice(0, 2).map((feature, idx) => (
                      <span key={idx} className="feature-badge">{feature}</span>
                    ))}
                    {service.features.length > 2 && <span className="feature-badge">+{service.features.length - 2} more</span>}
                  </div>
                )}
                <div className="service-actions">
                  <button 
                    onClick={() => onNavigate && onNavigate(`service-detail-${service._id}`)} 
                    className="btn btn-outline btn-icon"
                  >
                    <i className="fas fa-edit"></i> Edit
                  </button>
                  <button 
                    onClick={() => onNavigate && onNavigate(`service-performance-${service._id}`)} 
                    className="btn btn-outline btn-icon"
                  >
                    <i className="fas fa-chart-line"></i> Analytics
                  </button>
                </div>
              </div>
            </div>
          ))}

          <div className="card service-card add-service-card">
            <div className="add-service-content">
              <i className="fas fa-plus-circle"></i>
              <h3>Add New Service</h3>
              <p>Create a new service or package for your clients</p>
              <button 
                onClick={() => onNavigate && onNavigate('add-service')} 
                className="btn btn-primary"
              >
                Add Service
              </button>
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
                    <th>Type</th>
                    <th>Price</th>
                    <th>Location</th>
                    <th>Rating</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {services.map((service) => (
                    <tr key={service._id}>
                      <td>
                        <div className="service-info">
                          <img
                            src={service.image || 'https://via.placeholder.com/100'}
                            alt={service.name}
                            width="50"
                            height="50"
                            style={{ borderRadius: '8px', marginRight: '10px' }}
                          />
                          <div>
                            <div style={{ fontWeight: '600' }}>{service.name}</div>
                            {service.subcategory && (
                              <div style={{ fontSize: '0.875rem', color: '#666' }}>{service.subcategory}</div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td>{service.type}</td>
                      <td>
                        {service.vegPrice && service.nonVegPrice ? (
                          <>₹{service.vegPrice}/₹{service.nonVegPrice}</>
                        ) : service.price ? (
                          <>₹{service.price}</>
                        ) : (
                          'Contact'
                        )}
                      </td>
                      <td>{service.city}{service.location && `, ${service.location}`}</td>
                      <td>{service.rating || 4.5} ({service.reviews || 0})</td>
                      <td>
                        <span className="status-badge confirmed">
                          Active
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button 
                            onClick={() => onNavigate && onNavigate(`service-overview-${service._id}`)} 
                            className="btn btn-outline btn-icon"
                            title="View Overview"
                          >
                            <i className="fas fa-eye"></i>
                          </button>
                          <button 
                            onClick={() => onNavigate && onNavigate(`service-detail-${service._id}`)} 
                            className="btn btn-outline btn-icon"
                            title="Edit Service"
                          >
                            <i className="fas fa-edit"></i>
                          </button>
                          <button 
                            onClick={() => onNavigate && onNavigate(`service-performance-${service._id}`)} 
                            className="btn btn-outline btn-icon"
                            title="View Analytics"
                          >
                            <i className="fas fa-chart-line"></i>
                          </button>
                          <button onClick={() => handleDelete(service._id)} className="btn btn-outline btn-icon" title="Delete Service">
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

