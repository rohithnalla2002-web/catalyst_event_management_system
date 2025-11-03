import React, { useState, useEffect } from 'react'
import { Line, Bar } from 'react-chartjs-2'
import { usePopup } from '../../utils/popup'
import {
  Chart,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'
import '../css/pages/service-detail.css'

Chart.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend)

const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";

const ServiceDetail = ({ onNavigate, serviceId }) => {
  const [loading, setLoading] = useState(true)
  const { showError, showSuccess, showInfo, showConfirm, showWarning } = usePopup()
  
  // Form state
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    description: '',
    city: '',
    location: '',
    features: '',
    notes: '',
    image: ''
  })

  const [gallery] = useState([
    'https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1469&q=80',
    'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1480&q=80'
  ])

  const [orders] = useState([
    { id: 1, client: 'Emma Thompson', date: 'Oct 22, 2025', status: 'approved', amount: '$2,500' },
    { id: 2, client: 'Michael Chen', date: 'Oct 20, 2025', status: 'pending', amount: '$1,200' },
    { id: 3, client: 'Sarah Wilson', date: 'Oct 18, 2025', status: 'approved', amount: '$800' }
  ])

  const [orderSearch, setOrderSearch] = useState('')
  const [orderFilter, setOrderFilter] = useState('all')

  const fetchServiceDetails = async () => {
    try {
      console.log("Fetching service details for:", serviceId)
      const res = await fetch(API_BASE + `/vendor-services/${serviceId}`)
      const data = await res.json()
      console.log("Service data received:", data)
      if (res.ok && data.service) {
        console.log("Setting form data with:", data.service)
        setFormData({
          title: data.service.name || '',
          price: data.service.price || '',
          description: data.service.description || '',
          city: data.service.city || '',
          location: data.service.location || '',
          features: Array.isArray(data.service.features) ? data.service.features.join(', ') : data.service.features || '',
          notes: data.service.services || '',
          image: data.service.image || ''
        })
      } else {
        console.error("Failed to fetch service - response not ok:", data)
      }
    } catch (e) {
      console.error("Failed to fetch service:", e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (serviceId) {
      fetchServiceDetails()
    } else {
      setLoading(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [serviceId])

  if (loading) {
    return <div className="dashboard-content"><p>Loading...</p></div>
  }

  const bookingsChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Bookings',
      data: [5, 8, 12, 15, 18, 20],
      backgroundColor: 'rgba(30, 136, 229, 0.6)',
      borderColor: 'rgba(30, 136, 229, 1)',
      borderWidth: 2
    }]
  }

  const revenueChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Revenue',
      data: [6000, 8000, 12000, 15000, 18000, 20000],
      borderColor: 'rgba(42, 157, 143, 1)',
      backgroundColor: 'rgba(42, 157, 143, 0.1)',
      fill: true,
      tension: 0.3
    }]
  }

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSaveChanges = async () => {
    if (!serviceId) {
      showWarning('No service selected', 'Selection Required')
      return
    }

    try {
      const token = localStorage.getItem("token")
      const res = await fetch(API_BASE + `/vendor-services/${serviceId}`, {
        method: "PUT",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}` 
        },
        body: JSON.stringify({
          name: formData.title,
          price: formData.price,
          description: formData.description,
          city: formData.city,
          location: formData.location,
          features: formData.features ? formData.features.split(',').map(s => s.trim()) : [],
          services: formData.notes,
          image: formData.image
        })
      })
      const data = await res.json()
      if (res.ok) {
        showSuccess('Service details saved successfully!')
      } else {
        throw new Error(data.message || 'Failed to save')
      }
    } catch (e) {
      showError('Failed to save: ' + e.message)
    }
  }

  const handleToggleStatus = () => {
    showInfo('Status toggled', 'Status Updated')
  }

  const handleDeleteService = () => {
    showConfirm(
      'Are you sure you want to delete this service?',
      'Delete Service',
      () => {
        showSuccess('Service deleted')
        if (onNavigate) onNavigate('my-services')
      },
      () => {}
    )
  }

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.client.toLowerCase().includes(orderSearch.toLowerCase())
    const matchesFilter = orderFilter === 'all' || order.status === orderFilter
    return matchesSearch && matchesFilter
  })

  return (
    <div className="dashboard-content">
      <div className="content-header">
        <div>
          <h1>Service Detail</h1>
          <p style={{ color: '#718096', marginTop: '6px' }}>Manage your service details and settings</p>
        </div>
        <div>
          <button onClick={handleSaveChanges} className="btn btn-primary">Save Changes</button>
          <button onClick={() => onNavigate && onNavigate('my-services')} className="btn btn-outline">Back to Services</button>
        </div>
      </div>

      <div className="service-detail-layout" style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '20px' }}>
        <div>
          {/* Main Form Card */}
          <div className="card">
            <div style={{ display: 'flex', gap: '18px', alignItems: 'flex-start' }}>
              <div style={{ flex: '0 0 320px' }}>
                <img 
                  src={formData.image || 'https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80'} 
                  alt="service" 
                  style={{ width: '100%', borderRadius: '12px', objectFit: 'cover', maxHeight: '320px' }}
                />
              </div>
              <div style={{ flex: 1 }}>
                <label className="form-label">Title</label>
                <input 
                  name="title"
                  className="form-control"
                  value={formData.title}
                  onChange={handleInputChange}
                />

                <label className="form-label" style={{ marginTop: '12px' }}>Price ($)</label>
                <input 
                  name="price"
                  className="form-control" 
                  type="number"
                  value={formData.price}
                  onChange={handleInputChange}
                />

                <label className="form-label" style={{ marginTop: '12px' }}>Description</label>
                <textarea 
                  name="description"
                  className="form-control" 
                  rows="6"
                  value={formData.description}
                  onChange={handleInputChange}
                />

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '10px' }}>
                  <div>
                    <label className="form-label">City</label>
                    <input 
                      name="city"
                      className="form-control"
                      value={formData.city}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div>
                    <label className="form-label">Location</label>
                    <input 
                      name="location"
                      className="form-control"
                      value={formData.location}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '10px' }}>
                  <div>
                    <label className="form-label">Features (comma separated)</label>
                    <input 
                      name="features"
                      className="form-control"
                      value={formData.features}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div>
                    <label className="form-label">Notes / Services</label>
                    <input 
                      name="notes"
                      className="form-control"
                      value={formData.notes}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Gallery Card */}
          <div className="card" style={{ marginTop: '18px' }}>
            <h3>Gallery</h3>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginTop: '12px' }}>
              <input type="file" accept="image/*" multiple style={{ display: 'none' }} id="serviceImageUpload" />
              <label htmlFor="serviceImageUpload" className="btn btn-outline" style={{ cursor: 'pointer' }}>
                Upload Photos
              </label>
              <input 
                className="form-control" 
                placeholder="Description for new images (optional)" 
                style={{ maxWidth: '420px' }}
              />
              <button className="btn btn-primary">Add</button>
            </div>
            <div style={{ display: 'flex', gap: '8px', marginTop: '10px', flexWrap: 'wrap' }}>
              {gallery.map((img, idx) => (
                <img 
                  key={idx}
                  src={img} 
                  alt={`Gallery ${idx + 1}`}
                  style={{ 
                    width: '120px', 
                    height: '120px', 
                    objectFit: 'cover', 
                    borderRadius: '8px',
                    cursor: 'pointer'
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        <aside>
          {/* Stats & Actions */}
          <div className="card">
            <h3>Stats & Actions</h3>
            <p>Bookings: 15 • Rating: 4.9/5</p>
            <div style={{ marginTop: '12px', display: 'flex', gap: '10px', flexDirection: 'column' }}>
              <button onClick={handleToggleStatus} className="btn btn-outline">Toggle Status</button>
              <button onClick={handleDeleteService} className="btn btn-danger">Delete</button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="card" style={{ marginTop: '18px' }}>
            <h3>Quick Links</h3>
            <button className="btn btn-outline" style={{ display: 'block', marginBottom: '8px', width: '100%' }}>
              Share
            </button>
            <button 
              onClick={() => onNavigate && onNavigate('service-performance')} 
              className="btn btn-outline"
              style={{ width: '100%' }}
            >
              Analytics
            </button>
          </div>
        </aside>
      </div>

      {/* Analytics Charts */}
      <div className="card" style={{ marginTop: '18px' }}>
        <h3>Service Analytics</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '12px' }}>
          <div style={{ height: '220px' }}>
            <Bar 
              data={bookingsChartData} 
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } }
              }}
            />
          </div>
          <div style={{ height: '220px' }}>
            <Line 
              data={revenueChartData} 
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } }
              }}
            />
          </div>
        </div>
      </div>

      {/* Financial Summary & Orders */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '18px' }}>
        {/* Financial Summary */}
        <div className="card">
          <h3>Financial Summary</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '12px' }}>
            <div className="card" style={{ padding: '12px' }}>
              <div style={{ fontSize: '12px', color: '#718096' }}>Total Revenue</div>
              <div style={{ fontSize: '20px', fontWeight: 600, marginTop: '6px' }}>$31,200</div>
            </div>
            <div className="card" style={{ padding: '12px' }}>
              <div style={{ fontSize: '12px', color: '#718096' }}>Total Expenditure</div>
              <div style={{ fontSize: '20px', fontWeight: 600, marginTop: '6px' }}>$8,500</div>
            </div>
            <div className="card" style={{ padding: '12px', gridColumn: '1 / -1' }}>
              <div style={{ fontSize: '12px', color: '#718096' }}>Net Profit</div>
              <div style={{ fontSize: '22px', fontWeight: 700, color: '#2a9d8f', marginTop: '6px' }}>$22,700</div>
            </div>
          </div>
        </div>

        {/* Orders & Clients */}
        <div className="card">
          <h3>Orders & Clients</h3>
          <div style={{ marginTop: '8px' }}>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '8px', alignItems: 'center' }}>
              <input 
                className="form-control" 
                placeholder="Search orders or clients"
                value={orderSearch}
                onChange={(e) => setOrderSearch(e.target.value)}
              />
              <select 
                className="form-control" 
                style={{ maxWidth: '160px' }}
                value={orderFilter}
                onChange={(e) => setOrderFilter(e.target.value)}
              >
                <option value="all">All</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
                <option value="pending">Pending</option>
              </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '320px', overflow: 'auto' }}>
              {filteredOrders.map(order => (
                <div key={order.id} className="card" style={{ padding: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontWeight: 600 }}>{order.client}</div>
                      <div style={{ fontSize: '12px', color: '#718096' }}>{order.date}</div>
                    </div>
                    <div>
                      <span className={`status-badge ${order.status}`}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                      <div style={{ textAlign: 'right', marginTop: '4px', fontWeight: 600 }}>{order.amount}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ServiceDetail
