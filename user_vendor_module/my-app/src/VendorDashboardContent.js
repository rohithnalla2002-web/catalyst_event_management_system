import React, { useState } from 'react';
import { usePopup } from './utils/popup';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';

Chart.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const VendorDashboardContent = () => {
  const authName = localStorage.getItem('authName') || 'Vendor';
  const { showSuccess, showConfirm } = usePopup();

  // Charts data
  const bookingOverviewData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [{
      label: 'Bookings',
      data: [12, 19, 15, 17, 22, 30, 35, 40, 35, 30, 25, 20],
      backgroundColor: 'rgba(30, 136, 229, 0.2)',
      borderColor: '#1E88E5',
      borderWidth: 2,
      tension: 0.4
    }]
  };

  const revenueData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [{
      label: 'Revenue',
      data: [1200, 1900, 1500, 1700, 2200, 3000, 3500, 4000, 3500, 3000, 2500, 2000],
      backgroundColor: 'rgba(30, 136, 229, 0.7)',
      borderColor: '#1E88E5',
      borderWidth: 1
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: { y: { beginAtZero: true } }
  };

  const upcomingEvents = [
    {
      id: 1,
      client: 'John Doe',
      clientImage: 'https://randomuser.me/api/portraits/men/32.jpg',
      service: 'Wedding Photography',
      date: 'Nov 15, 2023',
      timeLeft: '22 days',
      amount: '$1,200'
    },
    {
      id: 2,
      client: 'Sarah Johnson',
      clientImage: 'https://randomuser.me/api/portraits/women/44.jpg',
      service: 'Event Catering',
      date: 'Nov 20, 2023',
      timeLeft: '27 days',
      amount: '$800'
    },
    {
      id: 3,
      client: 'Michael Brown',
      clientImage: 'https://randomuser.me/api/portraits/men/67.jpg',
      service: 'Venue Decoration',
      date: 'Nov 25, 2023',
      timeLeft: '32 days',
      amount: '$500'
    }
  ];

  const [recentBookings, setRecentBookings] = useState([
    { id: 1, client: 'John Doe', clientImage: 'https://randomuser.me/api/portraits/men/32.jpg', service: 'Wedding Photography', date: 'Nov 15, 2023', amount: '$1,200', status: 'pending' },
    { id: 2, client: 'Sarah Johnson', clientImage: 'https://randomuser.me/api/portraits/women/44.jpg', service: 'Event Catering', date: 'Nov 20, 2023', amount: '$800', status: 'pending' },
    { id: 3, client: 'Michael Brown', clientImage: 'https://randomuser.me/api/portraits/men/67.jpg', service: 'Venue Decoration', date: 'Nov 25, 2023', amount: '$500', status: 'confirmed' }
  ]);

  const handleAccept = (id) => {
    setRecentBookings(prev => prev.map(b => b.id === id ? { ...b, status: 'confirmed' } : b));
    showSuccess('Booking accepted.');
  };

  const handleReject = (id) => {
    showConfirm(
      'Are you sure you want to reject this booking?',
      'Reject Booking',
      () => {
        setRecentBookings(prev => prev.map(b => b.id === id ? { ...b, status: 'rejected' } : b));
        showSuccess('Booking rejected.');
      },
      () => {}
    )
  };

  return (
    <div className="dashboard-content" style={{ padding: '2rem', maxWidth: '100%', margin: '0' }}>
      <h1>Vendor Dashboard</h1>

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
        <p style={{ margin: 0 }}>Welcome back, {authName}!</p>
        <div style={{ background: 'linear-gradient(135deg, #1E88E5, #0d6efd)', padding: '4px 12px', borderRadius: '999px', color: 'white', fontSize: '0.875rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <i className="fas fa-star"></i>
          Standard Plan
        </div>
      </div>

      <p>Here's an overview of your business.</p>

      {/* Stats Cards */}
      <div className="grid-container col-4">
        <div className="stats-card">
          <div className="card-icon">
            <i className="fas fa-concierge-bell"></i>
          </div>
          <div className="stats-value">12</div>
          <div className="stats-label">Total Services</div>
          <div className="stats-change positive">
            <i className="fas fa-arrow-up"></i> 2 new this month
          </div>
        </div>
        
        <div className="stats-card">
          <div className="card-icon">
            <i className="fas fa-clock"></i>
          </div>
          <div className="stats-value">8</div>
          <div className="stats-label">Pending Bookings</div>
          <div className="stats-change positive">
            <i className="fas fa-arrow-up"></i> 3 new this week
          </div>
        </div>
        
        <div className="stats-card">
          <div className="card-icon">
            <i className="fas fa-calendar-check"></i>
          </div>
          <div className="stats-value">24</div>
          <div className="stats-label">Confirmed Bookings</div>
          <div className="stats-change positive">
            <i className="fas fa-arrow-up"></i> 5 new this month
          </div>
        </div>
        
        <div className="stats-card">
          <div className="card-icon">
            <i className="fas fa-dollar-sign"></i>
          </div>
          <div className="stats-value">$12,450</div>
          <div className="stats-label">Total Earnings</div>
          <div className="stats-change positive">
            <i className="fas fa-arrow-up"></i> 15% from last month
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid-container col-2">
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Booking Overview</h2>
          </div>
          <div className="chart-container">
            <Line data={bookingOverviewData} options={chartOptions} />
          </div>
        </div>
        
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Revenue Overview</h2>
          </div>
          <div className="chart-container">
            <Bar data={revenueData} options={chartOptions} />
          </div>
        </div>
      </div>

      {/* Upcoming Events Section */}
      <div className="upcoming-orders">
        <div className="card">
          <div className="section-header">
            <h3 className="section-title">
              <i className="fas fa-calendar-alt"></i>
              Upcoming Events
            </h3>
          </div>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Client</th>
                  <th>Service</th>
                  <th>Date</th>
                  <th>Time Left</th>
                  <th>Amount</th>
                  <th>View</th>
                </tr>
              </thead>
              <tbody>
                {upcomingEvents.map((event) => (
                  <tr key={event.id}>
                    <td>
                      <div className="client-info">
                        <img src={event.clientImage} alt="Client" width="30" height="30" style={{ borderRadius: '50%' }} />
                        <span>{event.client}</span>
                      </div>
                    </td>
                    <td>{event.service}</td>
                    <td>{event.date}</td>
                    <td>
                      <span className="time-left">
                        <i className="far fa-clock"></i>
                        {event.timeLeft}
                      </span>
                    </td>
                    <td>{event.amount}</td>
                    <td>
                      <button className="btn btn-outline btn-sm" style={{ padding: '6px 12px' }}>
                        <i className="fas fa-eye"></i> View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Recent Bookings Section */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Recent Booking Requests</h2>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Client</th>
                <th>Service</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
                <th style={{ minWidth: '200px' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {recentBookings.map((b) => (
                <tr key={b.id}>
                  <td>
                    <div className="client-info">
                      <img src={b.clientImage} alt="Client" width="30" height="30" style={{ borderRadius: '50%' }} />
                      <span>{b.client}</span>
                    </div>
                  </td>
                  <td>{b.service}</td>
                  <td>{b.date}</td>
                  <td>{b.amount}</td>
                  <td><span className={`status-badge ${b.status === 'pending' ? 'pending' : 'confirmed'}`}>{b.status}</span></td>
                  <td style={{ whiteSpace: 'nowrap' }}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button className="btn btn-success btn-sm" style={{ padding: '6px 12px' }} onClick={() => handleAccept(b.id)} disabled={b.status === 'confirmed'}>
                        <i className="fas fa-check"></i> Accept
                      </button>
                      <button className="btn btn-danger btn-sm" style={{ padding: '6px 12px' }} onClick={() => handleReject(b.id)} disabled={b.status === 'confirmed'}>
                        <i className="fas fa-times"></i> Reject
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
  );
};

export default VendorDashboardContent;

