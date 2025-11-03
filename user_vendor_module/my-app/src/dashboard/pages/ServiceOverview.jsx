import React from 'react'
import { Line, Doughnut } from 'react-chartjs-2'
import { usePopup } from '../../utils/popup'
import {
  Chart,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'
import '../css/pages/service-overview.css'

Chart.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Title, Tooltip, Legend)

const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";

const ServiceOverview = ({ onNavigate, serviceId }) => {
  const [serviceName, setServiceName] = React.useState('Service Overview')
  const { showInfo } = usePopup()

  const fetchServiceName = React.useCallback(async () => {
    try {
      const res = await fetch(API_BASE + `/vendor-services/${serviceId}`)
      const data = await res.json()
      if (res.ok && data.service) {
        setServiceName(data.service.name || 'Service Overview')
      }
    } catch (e) {
      console.error("Failed to fetch service name:", e)
    }
  }, [serviceId])

  React.useEffect(() => {
    if (serviceId) {
      fetchServiceName()
    }
  }, [serviceId, fetchServiceName])

  // Mock data for orders
  const [orders] = React.useState([
    {
      id: 1,
      date: 'Oct 22, 2025',
      client: 'Emma Thompson',
      package: 'Wedding Photography Premium',
      amount: '$2,500',
      status: 'completed'
    },
    {
      id: 2,
      date: 'Oct 20, 2025',
      client: 'Michael Chen',
      package: 'Corporate Event Basic',
      amount: '$1,200',
      status: 'pending'
    },
    {
      id: 3,
      date: 'Oct 18, 2025',
      client: 'Sarah Wilson',
      package: 'Birthday Party Package',
      amount: '$800',
      status: 'cancelled'
    }
  ])

  const [statusFilter, setStatusFilter] = React.useState('all')
  const [sortFilter, setSortFilter] = React.useState('date-desc')

  const revenueChartData = {
    labels: ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
    datasets: [{
      label: 'Revenue',
      data: [1200, 1500, 1300, 2000, 1800, 1950],
      borderColor: 'rgba(30, 136, 229, 1)',
      backgroundColor: 'rgba(30, 136, 229, 0.08)',
      tension: 0.3,
      fill: true
    }]
  }

  const bookingsChartData = {
    labels: ['Completed', 'Pending', 'Cancelled'],
    datasets: [{
      data: [24, 8, 4],
      backgroundColor: ['#2a9d8f', '#f59e0b', '#ef4444']
    }]
  }

  const filteredOrders = React.useMemo(() => {
    let filtered = [...orders]

    // Filter by status
    if (statusFilter !== 'all') {
      filtered = filtered.filter(order => order.status === statusFilter)
    }

    // Sort orders
    filtered.sort((a, b) => {
      switch (sortFilter) {
        case 'date-desc':
          return new Date(b.date) - new Date(a.date)
        case 'date-asc':
          return new Date(a.date) - new Date(b.date)
        case 'amount-desc':
          return parseFloat(b.amount.replace(/[^0-9.]/g, '')) - parseFloat(a.amount.replace(/[^0-9.]/g, ''))
        case 'amount-asc':
          return parseFloat(a.amount.replace(/[^0-9.]/g, '')) - parseFloat(b.amount.replace(/[^0-9.]/g, ''))
        default:
          return 0
      }
    })

    return filtered
  }, [orders, statusFilter, sortFilter])

  const handleExportData = () => {
    showInfo('Export data functionality coming soon', 'Coming Soon')
  }

  return (
    <div className="dashboard-content">
      <div className="service-overview-header">
        <div>
          <h1 id="serviceName">{serviceName}</h1>
          <p className="booking-meta">Overview and analytics for this service</p>
        </div>
        <div className="service-overview-actions">
          <button onClick={handleExportData} className="btn btn-outline">
            <i className="fas fa-download"></i> Export Data
          </button>
          <button onClick={() => onNavigate && onNavigate(`service-detail-${serviceId}`)} className="btn btn-primary">
            Edit Service
          </button>
        </div>
      </div>

      {/* Financial summary cards */}
      <div className="service-overview-stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Earnings</div>
          <div className="stat-value">$8,750.00</div>
          <div className="stat-delta">
            <i className="fas fa-arrow-up"></i>
            <span>+8 more than last month</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Upcoming Payouts</div>
          <div className="stat-value">$3,900.00</div>
          <div className="stat-delta">
            <i className="fas fa-arrow-up"></i>
            <span>+8 more than last month</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Amounts Received</div>
          <div className="stat-value">$8,750.00</div>
          <div className="stat-delta">
            <i className="fas fa-arrow-up"></i>
            <span>+8 more than last month</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Spendings</div>
          <div className="stat-value">$0.00</div>
          <div className="stat-delta">
            <i className="fas fa-arrow-up"></i>
            <span>+8 more than last month</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Profits</div>
          <div className="stat-value">$8,750.00</div>
          <div className="stat-delta">
            <i className="fas fa-arrow-up"></i>
            <span>+8 more than last month</span>
          </div>
        </div>
      </div>

      {/* Booking stats tiles */}
      <div className="service-overview-mini-stats">
        <div className="mini-stat">
          <div className="mini-stat-num">12</div>
          <div className="mini-stat-meta">
            Total Services • <span className="highlight-green">2 new this month</span>
          </div>
        </div>
        <div className="mini-stat">
          <div className="mini-stat-num">8</div>
          <div className="mini-stat-meta">
            Pending Bookings • <span className="highlight-yellow">3 new this week</span>
          </div>
        </div>
        <div className="mini-stat">
          <div className="mini-stat-num">24</div>
          <div className="mini-stat-meta">
            Confirmed Bookings • <span className="highlight-green">5 new this month</span>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="service-overview-charts">
        <div className="card">
          <h3>Revenue Trends</h3>
          <div className="chart-container">
            <Line 
              data={revenueChartData} 
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                  y: {
                    beginAtZero: true,
                    ticks: {
                      callback: function(value) {
                        return '$' + value
                      }
                    }
                  }
                }
              }}
            />
          </div>
        </div>
        <div className="card">
          <h3>Booking Distribution</h3>
          <div className="chart-container">
            <Doughnut 
              data={bookingsChartData} 
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'bottom'
                  }
                }
              }}
            />
          </div>
        </div>
      </div>

      {/* Order History */}
      <div className="card service-overview-orders">
        <div className="orders-header">
          <h3>Order History</h3>
          <div className="orders-filters">
            <select 
              className="form-control" 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select 
              className="form-control" 
              value={sortFilter}
              onChange={(e) => setSortFilter(e.target.value)}
            >
              <option value="date-desc">Latest First</option>
              <option value="date-asc">Oldest First</option>
              <option value="amount-desc">Highest Amount</option>
              <option value="amount-asc">Lowest Amount</option>
            </select>
          </div>
        </div>
        
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Client</th>
                <th>Package</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id}>
                  <td>{order.date}</td>
                  <td>{order.client}</td>
                  <td>{order.package}</td>
                  <td>{order.amount}</td>
                  <td>
                    <span className={`status-badge ${order.status}`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </td>
                  <td>
                    <button className="btn btn-outline btn-sm">Details</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default ServiceOverview
