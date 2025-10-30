import { useState, useEffect } from 'react'
import { Line } from 'react-chartjs-2'
import {
  Chart,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'
import '../css/pages/analytics.css'

Chart.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend)

const Analytics = () => {
  const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";
  const [dateFilter, setDateFilter] = useState('30')
  const [serviceFilter, setServiceFilter] = useState('all')
  const [period, setPeriod] = useState('6months')
  const [loading, setLoading] = useState(true)
  const [analyticsData, setAnalyticsData] = useState(null)

  useEffect(() => {
    fetchAnalytics()
  }, [dateFilter, period])

  const fetchAnalytics = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem('token')
      if (!token) {
        setLoading(false)
        return
      }

      const response = await fetch(`${API_BASE}/analytics?dateFilter=${dateFilter}&period=${period}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      if (response.ok) {
        const data = await response.json()
        setAnalyticsData(data)
      }
    } catch (error) {
      console.error('Error fetching analytics:', error)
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
    const num = parseFloat(change) || 0
    const isPositive = num >= 0
    return (
      <span className={`change-badge ${isPositive ? 'positive' : 'negative'}`}>
        <i className={`fas fa-arrow-${isPositive ? 'up' : 'down'}`}></i>
        {isPositive ? '+' : ''}{num.toFixed(1)}%
      </span>
    )
  }

  if (loading) {
    return (
      <div className="dashboard-content">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading analytics data...</p>
        </div>
      </div>
    )
  }

  if (!analyticsData) {
    return (
      <div className="dashboard-content">
        <div className="error-state">
          <i className="fas fa-exclamation-circle"></i>
          <p>Failed to load analytics data</p>
          <button className="btn btn-primary" onClick={fetchAnalytics}>Retry</button>
        </div>
      </div>
    )
  }

  // Prepare chart data
  const revenueChartData = {
    labels: analyticsData.revenueTrends?.labels || [],
    datasets: [{
      label: 'Revenue',
      data: analyticsData.revenueTrends?.data || [],
      backgroundColor: 'rgba(30, 136, 229, 0.1)',
      borderColor: '#1E88E5',
      borderWidth: 3,
      tension: 0.4,
      fill: true,
      pointRadius: 6,
      pointHoverRadius: 8,
      pointBackgroundColor: '#1E88E5',
      pointBorderColor: '#fff',
      pointBorderWidth: 2
    }]
  }

  const bookingsChartData = {
    labels: analyticsData.bookingsTrends?.labels || [],
    datasets: [{
      label: 'This Month',
      data: analyticsData.bookingsTrends?.thisMonth || [],
      backgroundColor: 'rgba(30, 136, 229, 0.1)',
      borderColor: '#1E88E5',
      borderWidth: 3,
      tension: 0.4,
      fill: true,
      pointRadius: 6,
      pointHoverRadius: 8,
      pointBackgroundColor: '#1E88E5',
      pointBorderColor: '#fff',
      pointBorderWidth: 2
    }, {
      label: 'Last Month',
      data: analyticsData.bookingsTrends?.lastMonth || [],
      backgroundColor: 'rgba(233, 30, 99, 0.1)',
      borderColor: '#E91E63',
      borderWidth: 3,
      tension: 0.4,
      borderDash: [5, 5],
      pointRadius: 6,
      pointHoverRadius: 8,
      pointBackgroundColor: '#E91E63',
      pointBorderColor: '#fff',
      pointBorderWidth: 2
    }]
  }


  return (
    <div className="dashboard-content">
      <div className="analytics-header">
        <div className="analytics-header-left">
          <h1>
            <i className="fas fa-chart-bar"></i>
            Vendor Analytics
          </h1>
          <p>Track your performance metrics and business growth with real-time insights.</p>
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
            </select>
          </div>
          <button className="btn-export" onClick={fetchAnalytics}>
            <i className={`fas fa-sync-alt ${loading ? 'fa-spin' : ''}`}></i>
            Refresh
          </button>
        </div>
      </div>

      {/* Financial Summary Cards */}
      <div className="analytics-stats-grid">
        <div className="stat-card stat-earnings">
          <div className="stat-icon">
            <i className="fas fa-rupee-sign"></i>
          </div>
          <div className="stat-content">
          <div className="stat-label">Total Earnings</div>
          <div className="stat-value">₹{Number(analyticsData.summary?.totalEarnings || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
            <div className="stat-delta">
              {formatChange(analyticsData.summary?.earningsChange || 0)} vs last month
            </div>
          </div>
        </div>

        <div className="stat-card stat-payouts">
          <div className="stat-icon">
            <i className="fas fa-clock"></i>
          </div>
          <div className="stat-content">
            <div className="stat-label">Pending Payouts</div>
            <div className="stat-value">{formatCurrency(analyticsData.summary?.pendingPayouts || 0)}</div>
            <div className="stat-delta">
              <i className="fas fa-info-circle"></i>
              <span>Awaiting payment</span>
            </div>
          </div>
        </div>

        <div className="stat-card stat-received">
          <div className="stat-icon">
            <i className="fas fa-check-circle"></i>
          </div>
          <div className="stat-content">
            <div className="stat-label">Amounts Received</div>
            <div className="stat-value">{formatCurrency(analyticsData.summary?.amountsReceived || 0)}</div>
            <div className="stat-delta">
              <i className="fas fa-check"></i>
              <span>Total payments</span>
            </div>
          </div>
        </div>

        <div className="stat-card stat-spendings">
          <div className="stat-icon">
            <i className="fas fa-arrow-down"></i>
          </div>
          <div className="stat-content">
            <div className="stat-label">Spendings</div>
            <div className="stat-value">{formatCurrency(analyticsData.summary?.spendings || 0)}</div>
            <div className="stat-delta">
              <i className="fas fa-chart-line"></i>
              <span>Total expenses</span>
            </div>
          </div>
        </div>

        <div className="stat-card stat-profits">
          <div className="stat-icon">
            <i className="fas fa-trophy"></i>
          </div>
          <div className="stat-content">
            <div className="stat-label">Profits</div>
            <div className="stat-value">{formatCurrency(analyticsData.summary?.profits || 0)}</div>
            <div className="stat-delta">
              {analyticsData.summary?.profits >= 0 ? (
                <i className="fas fa-arrow-up"></i>
              ) : (
                <i className="fas fa-arrow-down"></i>
              )}
              <span>Net profit</span>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Stats */}
      <div className="mini-stats-grid">
        <div className="mini-stat mini-stat-services">
          <div className="mini-stat-icon">
            <i className="fas fa-concierge-bell"></i>
          </div>
          <div className="mini-stat-content">
            <div className="num">{analyticsData.bookingStats?.totalServices || 0}</div>
            <div className="meta">
              Total Services • 
              <span className="success"> {analyticsData.bookingStats?.currentMonthServices || 0} new this month</span>
            </div>
          </div>
        </div>

        <div className="mini-stat mini-stat-pending">
          <div className="mini-stat-icon">
            <i className="fas fa-hourglass-half"></i>
          </div>
          <div className="mini-stat-content">
            <div className="num">{analyticsData.bookingStats?.pendingBookings || 0}</div>
            <div className="meta">
              Pending Bookings • 
              <span className="warning"> {analyticsData.bookingStats?.newBookingsThisWeek || 0} new this week</span>
            </div>
          </div>
        </div>

        <div className="mini-stat mini-stat-confirmed">
          <div className="mini-stat-icon">
            <i className="fas fa-check-double"></i>
          </div>
          <div className="mini-stat-content">
            <div className="num">{analyticsData.bookingStats?.confirmedBookings || 0}</div>
            <div className="meta">
              Confirmed Bookings • 
              <span className="success"> {analyticsData.bookingStats?.newBookingsThisMonth || 0} new this month</span>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="analytics-charts-grid">
        <div className="card analytics-chart-card">
          <div className="chart-card-header">
            <h2 className="chart-card-title">
              <i className="fas fa-chart-line"></i>
              Revenue Trends
            </h2>
            <div className="filter-options">
              <button 
                className={`btn-outline ${period === '6months' ? 'active' : ''}`} 
                onClick={() => setPeriod('6months')}
              >
                Last 6 Months
              </button>
              <button 
                className={`btn-outline ${period === 'year' ? 'active' : ''}`} 
                onClick={() => setPeriod('year')}
              >
                Last Year
              </button>
            </div>
          </div>
          <div className="chart-container-wrapper">
            {revenueChartData.labels.length > 0 ? (
              <Line 
                data={revenueChartData} 
                options={{ 
                  responsive: true, 
                  maintainAspectRatio: false, 
                  scales: { 
                    y: { 
                      beginAtZero: true,
                      ticks: {
                        callback: function(value) {
                          return formatCurrency(value)
                        }
                      }
                    } 
                  },
                  plugins: {
                    tooltip: {
                      callbacks: {
                        label: function(context) {
                          return `Revenue: ${formatCurrency(context.parsed.y)}`
                        }
                      }
                    },
                    legend: {
                      display: false
                    }
                  }
                }} 
              />
            ) : (
              <div className="empty-chart">
                <i className="fas fa-chart-line"></i>
                <p>No revenue data available</p>
              </div>
            )}
          </div>
        </div>

        <div className="card analytics-chart-card">
          <div className="chart-card-header">
            <h2 className="chart-card-title">
              <i className="fas fa-calendar-alt"></i>
              Bookings Trends
            </h2>
            <div className="filter-options">
              <button className="btn-outline active">Last 30 Days</button>
              <button className="btn-outline">Last 6 Months</button>
            </div>
          </div>
          <div className="chart-container-wrapper">
            {bookingsChartData.labels.length > 0 ? (
              <Line 
                data={bookingsChartData} 
                options={{ 
                  responsive: true, 
                  maintainAspectRatio: false, 
                  scales: { 
                    y: { 
                      beginAtZero: true 
                    } 
                  },
                  plugins: {
                    tooltip: {
                      callbacks: {
                        label: function(context) {
                          return `${context.dataset.label}: ${context.parsed.y} bookings`
                        }
                      }
                    }
                  }
                }} 
              />
            ) : (
              <div className="empty-chart">
                <i className="fas fa-calendar-alt"></i>
                <p>No bookings data available</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics
