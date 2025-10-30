import { useState, useEffect } from 'react'
import { Doughnut } from 'react-chartjs-2'
import {
  Chart,
  ArcElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'
import '../css/pages/service-performance.css'

Chart.register(ArcElement, Title, Tooltip, Legend)

const ServicePerformance = () => {
  const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";
  const [loading, setLoading] = useState(true)
  const [summary, setSummary] = useState({
    totalRevenue: '0',
    revenueChange: 0,
    totalBookings: 0,
    bookingsChange: 0,
    avgOrderValue: '0',
    conversionRate: 0,
    conversionChange: 0
  })
  const [services, setServices] = useState([])
  const [chartData, setChartData] = useState(null)

  useEffect(() => {
    fetchServicePerformance()
  }, [])

  const fetchServicePerformance = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem('token')
      if (!token) {
        setLoading(false)
        return
      }

      const response = await fetch(`${API_BASE}/service-performance`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      if (response.ok) {
        const data = await response.json()
        setSummary(data.summary || summary)
        setServices(data.services || [])
        
        // Prepare chart data
        if (data.chartData && data.chartData.length > 0) {
          const donutData = {
            labels: data.chartData.map(s => s.name),
            datasets: [{
              data: data.chartData.map(s => s.revenue),
              backgroundColor: data.chartData.map(s => s.color || '#1E88E5'),
              hoverOffset: 8,
              borderWidth: 0
            }]
          }
          setChartData(donutData)
        } else {
          // Default empty state
          setChartData({
            labels: ['No Data'],
            datasets: [{
              data: [1],
              backgroundColor: ['#e5e7eb'],
              hoverOffset: 8
            }]
          })
        }
      }
    } catch (error) {
      console.error('Error fetching service performance:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatCurrency = (amount) => {
    const num = parseFloat(amount) || 0
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(num)
  }

  const formatChange = (change) => {
    const isPositive = change >= 0
    return (
      <span className={`change-indicator ${isPositive ? 'positive' : 'negative'}`}>
        <i className={`fas fa-arrow-${isPositive ? 'up' : 'down'}`}></i>
        {isPositive ? '+' : ''}{change.toFixed(1)}%
      </span>
    )
  }

  return (
    <div className="dashboard-content">
      <div className="service-performance-header">
        <div className="header-content">
          <h1>
            <i className="fas fa-chart-line"></i>
            Service Performance
          </h1>
          <p>Comprehensive overview of revenue, bookings and profitability per service.</p>
        </div>
        <button className="refresh-btn" onClick={fetchServicePerformance} disabled={loading}>
          <i className={`fas fa-sync-alt ${loading ? 'fa-spin' : ''}`}></i>
          {loading ? 'Loading...' : 'Refresh'}
        </button>
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading performance data...</p>
        </div>
      ) : (
        <>
          {/* Top stats row */}
          <div className="service-performance-top-stats">
            <div className="service-performance-stat stat-revenue">
              <div className="stat-icon">
                <i className="fas fa-rupee-sign"></i>
              </div>
              <div className="stat-content">
                <div className="service-performance-stat-label">Total Revenue</div>
                <div className="service-performance-stat-value">{formatCurrency(summary.totalRevenue)}</div>
                <div className="service-performance-stat-help">
                  {formatChange(summary.revenueChange)} vs last month
                </div>
              </div>
            </div>

            <div className="service-performance-stat stat-bookings">
              <div className="stat-icon">
                <i className="fas fa-calendar-check"></i>
              </div>
              <div className="stat-content">
                <div className="service-performance-stat-label">Total Bookings</div>
                <div className="service-performance-stat-value">{summary.totalBookings}</div>
                <div className="service-performance-stat-help">
                  {formatChange(summary.bookingsChange)} vs last month
                </div>
              </div>
            </div>

            <div className="service-performance-stat stat-avg-order">
              <div className="stat-icon">
                <i className="fas fa-shopping-cart"></i>
              </div>
              <div className="stat-content">
                <div className="service-performance-stat-label">Avg. Order Value</div>
                <div className="service-performance-stat-value">{formatCurrency(summary.avgOrderValue)}</div>
                <div className="service-performance-stat-help">Per booking average</div>
              </div>
            </div>

            <div className="service-performance-stat stat-conversion">
              <div className="stat-icon">
                <i className="fas fa-percentage"></i>
              </div>
              <div className="stat-content">
                <div className="service-performance-stat-label">Conversion Rate</div>
                <div className="service-performance-stat-value">{summary.conversionRate}%</div>
                <div className="service-performance-stat-help">
                  {formatChange(summary.conversionChange)} vs last month
                </div>
              </div>
            </div>
          </div>

          {/* Features + table */}
          <div className="service-performance-features">
            <div className="service-performance-donut-card">
              <div className="donut-card-header">
                <h3>
                  <i className="fas fa-chart-pie"></i>
                  Revenue Split
                </h3>
              </div>
              <div className="service-performance-donut-wrap">
                {chartData ? (
                  <>
                    <div className="service-performance-donut-canvas-wrap">
                      <Doughnut 
                        data={chartData} 
                        options={{ 
                          responsive: true, 
                          maintainAspectRatio: true, 
                          cutout: '70%', 
                          plugins: { 
                            legend: { display: false },
                            tooltip: {
                              callbacks: {
                                label: function(context) {
                                  const label = context.label || ''
                                  const value = formatCurrency(context.parsed)
                                  return `${label}: ${value}`
                                }
                              }
                            }
                          }
                        }} 
                      />
                    </div>
                    <div className="service-performance-donut-legend">
                      {chartData.labels.map((label, idx) => {
                        const service = services.find(s => s.name === label)
                        const revenue = service ? service.revenue : 0
                        return (
                          <div key={idx} className="service-performance-legend-item">
                            <span 
                              className="service-performance-legend-swatch" 
                              style={{ background: chartData.datasets[0].backgroundColor[idx] }}
                            ></span>
                            <div className="legend-content">
                              <span className="legend-label">{label}</span>
                              <span className="legend-value">{formatCurrency(revenue)}</span>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </>
                ) : (
                  <div className="no-data-message">
                    <i className="fas fa-chart-pie"></i>
                    <p>No data available</p>
                  </div>
                )}
              </div>
            </div>

            {/* Service Performance Table */}
            <div className="service-performance-table-card">
              <div className="table-card-header">
                <h3>
                  <i className="fas fa-table"></i>
                  Service Details
                </h3>
                <span className="service-count">{services.length} Services</span>
              </div>
              {services.length === 0 ? (
                <div className="empty-state">
                  <i className="fas fa-inbox"></i>
                  <p>No services found. Add services to see performance metrics.</p>
                </div>
              ) : (
                <div className="table-wrapper">
                  <table className="service-performance-table">
                    <thead>
                      <tr>
                        <th>Service</th>
                        <th>Revenue</th>
                        <th>Bookings</th>
                        <th>Profit</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {services.map((service, idx) => (
                        <tr key={service.serviceId || idx}>
                          <td>
                            <div className="service-name-cell">
                              <i className="fas fa-check-circle service-status"></i>
                              <span>{service.name}</span>
                            </div>
                          </td>
                          <td className="revenue-cell">{formatCurrency(service.revenue)}</td>
                          <td className="bookings-cell">{service.bookings}</td>
                          <td className="profit-cell">{formatCurrency(service.profit)}</td>
                          <td>
                            <a className="service-performance-action-btn" href="#">
                              <i className="fas fa-eye"></i> View
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default ServicePerformance
