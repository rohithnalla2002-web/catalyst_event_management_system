import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDashboard } from '../contexts/DashboardContext.jsx'
import '../css/pages/service-detail.css'

const ServiceDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { services, updateService, deleteService } = useDashboard()
  const [service, setService] = useState(null)
  const [editing, setEditing] = useState(false)

  useEffect(() => {
    const found = services.find(s => s.id === id)
    setService(found)
  }, [id, services])

  if (!service) {
    return (
      <div className="dashboard-content">
        <h1>Service not found</h1>
        <button className="btn btn-outline" onClick={() => navigate('/services')}>Back to Services</button>
      </div>
    )
  }

  return (
    <div className="dashboard-content">
      <h1>{service.title}</h1>
      <div className="grid-container col-2">
        <div className="card">
          <h2>Service Details</h2>
          <p><strong>Type:</strong> {service.type}</p>
          <p><strong>Price:</strong> ${service.price}</p>
          <p><strong>Status:</strong> {service.active ? 'Active' : 'Inactive'}</p>
          <p><strong>Description:</strong> {service.description || 'No description'}</p>
          <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
            <button
              className="btn btn-danger"
              onClick={() => {
                if (window.confirm('Delete this service?')) {
                  deleteService(service.id);
                  navigate('/services');
                }
              }}
            >
              <i className="fas fa-trash"></i> Delete
            </button>
          </div>
        </div>

        <div className="card">
          <h2>Statistics</h2>
          <p><strong>Bookings:</strong> {service.bookings}</p>
          <p><strong>Rating:</strong> {service.rating}/5.0</p>
        </div>
      </div>
    </div>
  )
}

export default ServiceDetail
