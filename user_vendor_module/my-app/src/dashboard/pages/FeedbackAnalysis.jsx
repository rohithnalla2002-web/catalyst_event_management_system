// src/pages/FeedbackAnalysis.jsx
import React from 'react'
import { Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'
import '../css/pages/feedback-analysis.css'

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

const FeedbackAnalysis = () => {
  const ratingData = {
    labels: ['5 Stars', '4 Stars', '3 Stars', '2 Stars', '1 Star'],
    datasets: [
      {
        label: 'Ratings',
        data: [45, 20, 8, 3, 2],
        backgroundColor: ['#10B981', '#34D399', '#FBBF24', '#F59E0B', '#EF4444']
      }
    ]
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: 'y',
    plugins: {
      legend: {
        display: true,
        position: 'top'
      },
      title: {
        display: true,
        text: 'Rating Distribution'
      }
    }
  }

  return (
    <div className="dashboard-content">
      <div className="content-header">
        <div>
          <h1>Feedback Analysis</h1>
          <p>Understand what your clients think about your services</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid-container col-3">
        <div className="card stats-card">
          <div className="card-icon feedback-stat-card-icon">
            <i className="fas fa-star"></i>
          </div>
          <div className="stats-value">4.8</div>
          <div className="stats-label">Average Rating</div>
        </div>

        <div className="card stats-card">
          <div className="card-icon feedback-stat-card-icon reviews">
            <i className="fas fa-comment"></i>
          </div>
          <div className="stats-value">78</div>
          <div className="stats-label">Total Reviews</div>
        </div>

        <div className="card stats-card">
          <div className="card-icon feedback-stat-card-icon positive">
            <i className="fas fa-thumbs-up"></i>
          </div>
          <div className="stats-value">92%</div>
          <div className="stats-label">Positive Feedback</div>
        </div>
      </div>

      {/* Rating Distribution Chart */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Rating Distribution</h2>
        </div>
        <div className="chart-container feedback-chart-container">
          <Bar data={ratingData} options={options} />
        </div>
      </div>

      {/* Recent Reviews */}
      <div className="card">
        <h2>Recent Reviews</h2>
        <div className="feedback-reviews-list">

          <div className="feedback-review-card">
            <div className="feedback-review-header">
              <div>
                <h4 className="feedback-review-title">Excellent service</h4>
                <p className="feedback-review-subtitle">John Doe - Wedding Photography</p>
              </div>
              <div className="feedback-stars-container">
                {Array.from({ length: 5 }).map((_, i) => (
                  <i key={i} className="fas fa-star feedback-star-filled"></i>
                ))}
              </div>
            </div>
            <p className="feedback-review-text">
              "The photographer was professional and captured beautiful moments. Highly recommend!"
            </p>
            <span className="feedback-review-date">2 days ago</span>
          </div>

          <div className="feedback-review-card">
            <div className="feedback-review-header">
              <div>
                <h4 className="feedback-review-title">Great experience</h4>
                <p className="feedback-review-subtitle">Sarah Johnson - Event Catering</p>
              </div>
              <div className="feedback-stars-container">
                {Array.from({ length: 4 }).map((_, i) => (
                  <i key={i} className="fas fa-star feedback-star-filled"></i>
                ))}
                <i className="fas fa-star feedback-star-empty"></i>
              </div>
            </div>
            <p className="feedback-review-text">
              "The food was delicious and the service was outstanding. Thank you!"
            </p>
            <span className="feedback-review-date">5 days ago</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FeedbackAnalysis
