import { useState } from 'react'
import { Line, Doughnut } from 'react-chartjs-2'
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
import '../css/pages/analytics.css'

Chart.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Title, Tooltip, Legend)

const Analytics = () => {
  const [dateFilter, setDateFilter] = useState('30')
  const [serviceFilter, setServiceFilter] = useState('all')
  const [period, setPeriod] = useState('6months')

  const revenueChartData = {
    labels: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
    datasets: [{
      label: 'Revenue',
      data: [8500, 9200, 10500, 11200, 10800, 12450],
      backgroundColor: 'rgba(255, 90, 140, 0.2)',
      borderColor:'#FF5A8C',
      borderWidth: 2,
      tension: 0.4
    }]
  }

  const bookingsChartData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [{
      label: 'This Month',
      data: [5, 8, 10, 9],
      backgroundColor: 'rgba(255, 90, 140, 0.2)',
      borderColor:'#FF5A8C',
      borderWidth: 2,
      tension: 0.4
    }, {
      label:'Last Month',
      data: [3, 5, 7, 8],
      backgroundColor:'rgba(214, 65, 119, 0.2)',
      borderColor:'#D64177',
      borderWidth: 2,
      tension: 0.4,
      borderDash: [5, 5]
    }]
  }

  const servicePerformanceData = {
    labels: ['Wedding Photography', 'Event Catering', 'Venue Decoration', 'DJ Services'],
    datasets: [{
      data: [18000, 8000, 4000, 1750],
      backgroundColor: ['#1E88E5', '#5BAEFF', '#D0E9FF', '#115293'],
      borderWidth: 1
    }]
  }

  const services = [
    { name: 'Wedding Photography', revenue: '$18,000', bookings: 15, profit: '$12,600' },
    { name: 'Event Catering', revenue: '$8,000', bookings: 10, profit: '$4,800' },
    { name: 'Venue Decoration', revenue: '$4,000', bookings: 8, profit: '$2,800' },
    { name: 'DJ Services', revenue: '$1,750', bookings: 5, profit: '$1,225' }
  ]

  return (
    <div className="dashboard-content">
      <div className="analytics-header">
        <div className="analytics-header-left">
          <h1>Vendor Analytics</h1>
          <p>Track your performance metrics and business growth.</p>
        </div>
        <div className="analytics-header-right">
          <div className="analytics-filters">
            <select 
              className="filter-select" 
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            >
              <option value="7">Last 7 Days</option>
              <option value="30">Last 30 Days</option>
              <option value="90">Last 3 Months</option>
              <option value="180">Last 6 Months</option>
              <option value="365">Last Year</option>
            </select>
            <select 
              className="filter-select" 
              value={serviceFilter}
              onChange={(e) => setServiceFilter(e.target.value)}
            >
              <option value="all">All Services</option>
              <option value="photography">Wedding Photography</option>
              <option value="catering">Event Catering</option>
              <option value="decoration">Venue Decoration</option>
              <option value="dj">DJ Services</option>
            </select>
          </div>
          <button className="btn-export">
            <i className="fas fa-download"></i> Export
          </button>
        </div>
      </div>

      {/* Financial Summary Cards */}
      <div className="analytics-stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Earnings</div>
          <div className="stat-value">$8,750.00</div>
          <div className="stat-delta">
            <i className="fas fa-arrow-up"></i> <span>+8 more than last month</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Upcoming Payouts</div>
          <div className="stat-value">$3,900.00</div>
          <div className="stat-delta">
            <i className="fas fa-arrow-up"></i> <span>+8 more than last month</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Amounts Received</div>
          <div className="stat-value">$8,750.00</div>
          <div className="stat-delta">
            <i className="fas fa-arrow-up"></i> <span>+8 more than last month</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Spendings</div>
          <div className="stat-value">$0.00</div>
          <div className="stat-delta">
            <i className="fas fa-arrow-up"></i> <span>+8 more than last month</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Profits</div>
          <div className="stat-value">$8,750.00</div>
          <div className="stat-delta">
            <i className="fas fa-arrow-up"></i> <span>+8 more than last month</span>
          </div>
        </div>
      </div>

      {/* Booking Stats */}
      <div className="mini-stats-grid">
        <div className="mini-stat">
          <div className="num">12</div>
          <div className="meta">Total Services • <span className="success">2 new this month</span></div>
        </div>
        <div className="mini-stat">
          <div className="num">8</div>
          <div className="meta">Pending Bookings • <span className="warning">3 new this week</span></div>
        </div>
        <div className="mini-stat">
          <div className="num">24</div>
          <div className="meta">Confirmed Bookings • <span className="success">5 new this month</span></div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="analytics-charts-grid">
        <div className="card analytics-chart-card">
          <div className="chart-card-header">
            <h2 className="chart-card-title">Revenue Trends</h2>
            <div className="filter-options">
              <button className={`btn-outline ${period === '6months' ? 'active' : ''}`} onClick={() => setPeriod('6months')}>Last 6 Months</button>
              <button className="btn-outline">Last Year</button>
            </div>
          </div>
          <div className="chart-container-wrapper">
            <Line data={revenueChartData} options={{ responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } }} />
          </div>
        </div>

        <div className="card analytics-chart-card">
          <div className="chart-card-header">
            <h2 className="chart-card-title">Bookings Trends</h2>
            <div className="filter-options">
              <button className="btn-outline active">Last 30 Days</button>
              <button className="btn-outline">Last 6 Months</button>
            </div>
          </div>
          <div className="chart-container-wrapper">
            <Line data={bookingsChartData} options={{ responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } }} />
          </div>
        </div>
      </div>

      {/* Service Performance */}
      <div className="card service-performance-card">
        <div className="chart-card-header">
          <h2 className="chart-card-title">Service Performance</h2>
        </div>
        
        <div className="service-performance-grid">
          <div className="chart-container-wrapper">
            <Doughnut data={servicePerformanceData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }} />
          </div>
          
          <div className="service-performance-table-container">
            <table className="service-performance-table">
              <thead>
                <tr>
                  <th>Service Name</th>
                  <th>Revenue</th>
                  <th>Bookings</th>
                  <th>Profit</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {services.map((service, idx) => (
                  <tr key={idx}>
                    <td>{service.name}</td>
                    <td>{service.revenue}</td>
                    <td>{service.bookings}</td>
                    <td>{service.profit}</td>
                    <td>
                      <a className="service-performance-view-btn">
                        <i className="fas fa-eye"></i> View
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics
