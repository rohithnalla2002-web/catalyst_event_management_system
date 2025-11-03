import React, { useState, useEffect } from 'react'
import '../css/pages/services.css'
import { usePopup } from '../../utils/popup'

const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";

const Services = ({ onNavigate }) => {
  const [view, setView] = useState('grid')
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [showDiscountModal, setShowDiscountModal] = useState(false)
  const [discountServiceId, setDiscountServiceId] = useState(null)
  const [discountForm, setDiscountForm] = useState({ serviceId: '', type: 'percentage', amount: '', startDate: '', endDate: '', code: '', description: '' })
  const { showError, showSuccess, showWarning } = usePopup()

  useEffect(() => {
    fetchServices()
  }, [])

  const fetchServices = async () => {
    try {
      const token = localStorage.getItem("token")
      if (!token) {
        showWarning("You are not logged in. Please login first.", "Login Required")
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

  const openDiscountModal = (serviceId) => {
    const initialService = serviceId || services[0]?._id || ''
    setDiscountServiceId(initialService)
    setDiscountForm({ serviceId: initialService, type: 'percentage', amount: '', startDate: '', endDate: '', code: '', description: '' })
    setShowDiscountModal(true)
  }

  const submitDiscount = async (e) => {
    e.preventDefault()
    try {
      const token = localStorage.getItem('token')
      const targetServiceId = discountForm.serviceId || discountServiceId
      const payload = {
        serviceId: targetServiceId,
        discountType: discountForm.type,
        amount: Number(discountForm.amount || 0),
        startDate: discountForm.startDate || null,
        endDate: discountForm.endDate || null,
        code: discountForm.code?.trim() || undefined,
        description: discountForm.description?.trim() || undefined,
      }
      const res = await fetch(`${API_BASE}/vendor-services/${targetServiceId}/discounts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload)
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.message || 'Failed to add discount')
      setShowDiscountModal(false)
      fetchServices()
      showSuccess('Discount added successfully')
    } catch (err) {
      showError(err.message)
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
        <button 
          onClick={() => openDiscountModal(null)} 
          className="btn btn-primary btn-icon"
          style={{ marginLeft: '8px' }}
        >
          <i className="fas fa-tags"></i> Add Discount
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

      {showDiscountModal && (
        <div className="modal-overlay" onClick={() => setShowDiscountModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add Discount</h2>
              <button className="modal-close" onClick={() => setShowDiscountModal(false)}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="modal-body">
              <form onSubmit={submitDiscount} className="discount-form">
                <div className="discount-grid">
                  <div className="form-group">
                    <label>Service</label>
                    <select className="form-control" value={discountForm.serviceId} onChange={(e) => setDiscountForm({ ...discountForm, serviceId: e.target.value })} required>
                      {services.map(s => (
                        <option key={s._id} value={s._id}>{s.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Discount Type</label>
                    <div className="radio-group">
                      <label><input type="radio" name="dtype" checked={discountForm.type === 'percentage'} onChange={() => setDiscountForm({ ...discountForm, type: 'percentage' })}/> Percentage (%)</label>
                      <label><input type="radio" name="dtype" checked={discountForm.type === 'flat'} onChange={() => setDiscountForm({ ...discountForm, type: 'flat' })}/> Flat (₹)</label>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>{discountForm.type === 'percentage' ? 'Percentage (%)' : 'Flat Amount (₹)'}</label>
                    <input className="form-control" type="number" min="0" step="0.01" value={discountForm.amount} onChange={(e) => setDiscountForm({ ...discountForm, amount: e.target.value })} placeholder={discountForm.type === 'percentage' ? 'e.g., 10' : 'e.g., 500'} required />
                  </div>
                  <div className="form-group">
                    <label>Start Date</label>
                    <input className="form-control" type="date" value={discountForm.startDate} onChange={(e) => setDiscountForm({ ...discountForm, startDate: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label>End Date</label>
                    <input className="form-control" type="date" value={discountForm.endDate} onChange={(e) => setDiscountForm({ ...discountForm, endDate: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label>Coupon Code (optional)</label>
                    <input className="form-control" value={discountForm.code} onChange={(e) => setDiscountForm({ ...discountForm, code: e.target.value })} placeholder="E.g., SAVE10" />
                  </div>
                  <div className="form-group form-group-span-2">
                    <label>Description</label>
                    <textarea className="form-control" rows="3" value={discountForm.description} onChange={(e) => setDiscountForm({ ...discountForm, description: e.target.value })} placeholder="Explain the discount details for customers" />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn-cancel" onClick={() => setShowDiscountModal(false)}>Cancel</button>
                  <button type="submit" className="btn-confirm-pay"><i className="fas fa-check"></i> Save Discount</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Services

