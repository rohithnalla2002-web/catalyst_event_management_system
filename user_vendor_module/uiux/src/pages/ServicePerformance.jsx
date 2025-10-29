import { useState } from 'react'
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
  const donutData = {
    labels: ['Photography', 'Catering', 'Venue', 'Decoration'],
    datasets: [{
      data: [18000, 8000, 4000, 1750],
      backgroundColor: ['#1E88E5', '#64B5F6', '#BBDEFB', '#0D47A1'],
      hoverOffset: 8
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
      <div className="service-performance-header">
        <h1>Service Performance</h1>
        <p>Overview of revenue, bookings and profitability per service.</p>
      </div>

      {/* Top stats row */}
      <div className="service-performance-top-stats">
        <div className="service-performance-stat">
          <div className="service-performance-stat-label">Total Revenue</div>
          <div className="service-performance-stat-value">$127,800</div>
          <div className="service-performance-stat-help">+15.4% vs last month</div>
        </div>
        <div className="service-performance-stat">
          <div className="service-performance-stat-label">Bookings</div>
          <div className="service-performance-stat-value">486</div>
          <div className="service-performance-stat-help">+8.2% vs last month</div>
        </div>
        <div className="service-performance-stat">
          <div className="service-performance-stat-label">Avg. Order Value</div>
          <div className="service-performance-stat-value">$285.50</div>
          <div className="service-performance-stat-help">Repeat%</div>
        </div>
        <div className="service-performance-stat">
          <div className="service-performance-stat-label">Conversion</div>
          <div className="service-performance-stat-value">68%</div>
          <div className="service-performance-stat-help">-2.1% vs last month</div>
        </div>
      </div>

      {/* Features+ table */}
      <div className="service-performance-features">
        <div className="service-performance-donut-card">
          <h3>Revenue Split</h3>
          <div className="service-performance-donut-wrap">
            <div className="service-performance-donut-canvas-wrap">
              <Doughnut data={donutData} options={{ responsive: true, maintainAspectRatio: true, cutout: '65%', plugins: { legend: { display: false } }}} />
            </div>
            <div className="service-performance-donut-legend">
              <div className="service-performance-legend-item">
                <span className="service-performance-legend-swatch" style={{ background: '#1E88E5' }}></span>
                Photography
              </div>
              <div className="service-performance-legend-item">
                <span className="service-performance-legend-swatch" style={{ background: '#64B5F6' }}></span>
                Catering
              </div>
              <div className="service-performance-legend-item">
                <span className="service-performance-legend-swatch" style={{ background: '#BBDEFB' }}></span>
                Venue
              </div>
              <div className="service-performance-legend-item">
                <span className="service-performance-legend-swatch" style={{ background: '#1E88E5' }}></span>
                Decoration
              </div>
            </div>
          </div>
        </div>

        {/* Service Performance Table */}
        <div className="service-performance-table-card">
          <h3>Service Details</h3>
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
                <tr key={idx}>
                  <td>{service.name}</td>
                  <td>{service.revenue}</td>
                  <td>{service.bookings}</td>
                  <td>{service.profit}</td>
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
      </div>
    </div>
  )
}

export default ServicePerformance
