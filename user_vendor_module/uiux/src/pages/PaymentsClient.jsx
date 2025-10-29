import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Line, Bar } from 'react-chartjs-2'
import '../css/pages/payments-client.css'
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
} from 'chart.js'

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
)

const PaymentsClient = () => {
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({
    clientName: 'Sarah Johnson',
    service: 'wedding-photo',
    paymentType: 'deposit',
    amount: '1,250.00',
    dueDate: '',
    message: ''
  })

  const paymentHistory = [
    { id: 'pay-001', date: '08/15/2024', description: 'Initial Deposit', amount: '$5,000', status: 'Paid' },
    { id: 'pay-002', date: '09/01/2024', description: 'Second Payment', amount: '$3,750', status: 'Paid' },
    { id: 'pay-003', date: '09/15/2024', description: 'Final Payment', amount: '$3,750', status: 'Pending' }
  ]

  const pendingPayments = [
    { requestDate: '09/15/2024', description: 'Final Payment', amount: '$3,750', dueDate: '10/01/2024' }
  ]

  const chartData = {
    labels: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
    datasets: [{
      label: 'Revenue',
      data: [2500, 3000, 3500, 4000, 3500, 4500],
      backgroundColor: 'rgba(30, 136, 229, 0.7)',
      borderColor: '#FF5A8C',
      borderWidth: 1
    }]
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: { y: { beginAtZero: true } }
  }

  const handleRequestPayment = (e) => {
    e.preventDefault()
    alert('Payment request sent successfully')
    setShowModal(false)
  }

  return (
    <div className="dashboard-content">
      <div className="payments-client-header">
        <div className="payments-client-header-left">
          <h1>Payments & Transactions</h1>
          <div className="payments-client-meta">
            Overview of payments for Sarah Johnson.
          </div>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <i className="fas fa-plus"></i> Request New Payment
        </button>
      </div>

      <div className="payments-client-summary-grid">
        <div className="card payments-client-summary-card">
          <div className="payments-client-summary-label">Total Amount Booked</div>
          <div className="payments-client-summary-value">$12,500</div>
        </div>
        <div className="card payments-client-summary-card">
          <div className="payments-client-summary-label">Total Amount Paid</div>
          <div className="payments-client-summary-value">$8,750</div>
        </div>
        <div className="card payments-client-summary-card">
          <div className="payments-client-summary-label">Outstanding Balance</div>
          <div className="payments-client-summary-value danger">$3,750</div>
        </div>
        <div className="card payments-client-summary-card">
          <div className="payments-client-summary-label">Client Contact</div>
          <div className="payments-client-contact-info">
            <div className="payments-client-contact-email">sarah.johnson@email.com</div>
            <Link to="/invoice?client=Sarah Johnson" className="btn btn-outline btn-sm payments-client-invoice-btn">Invoice</Link>
          </div>
        </div>
      </div>

      <div className="card payments-client-card">
        <div className="payments-client-card-header">
          <h2 className="card-title">Payment History</h2>
          <div className="payments-client-search-wrapper">
            <div className="payments-client-search-bar">
              <i className="fas fa-search payments-client-search-icon"></i>
              <input type="text" placeholder="Search payments..." className="payments-client-search-input" />
            </div>
          </div>
        </div>

        <div className="payments-client-table-container">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paymentHistory.map((payment, idx) => (
                <tr key={idx}>
                  <td className="payments-client-table-td">{payment.date}</td>
                  <td className="payments-client-table-td">{payment.description}</td>
                  <td className="payments-client-table-td">{payment.amount}</td>
                  <td className="payments-client-table-td">
                    <span className={`payments-client-status-badge ${payment.status === 'Paid' ? 'confirmed' : 'pending'}`}>{payment.status}</span>
                  </td>
                  <td>
                    <Link to={`/invoice?paymentId=${payment.id}`} className="btn btn-outline btn-sm">Invoice</Link>
                    <Link to={`/receipt?paymentId=${payment.id}`} className="btn btn-outline btn-sm">Receipt</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card payments-client-pending-card">
        <h2 className="card-title">Pending Payments</h2>
        <div className="payments-client-table-container">
          <table>
            <thead>
              <tr>
                <th>Request Date</th>
                <th>Description</th>
                <th>Amount</th>
                <th>Due Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pendingPayments.map((payment, idx) => (
                <tr key={idx}>
                  <td className="payments-client-table-td">{payment.requestDate}</td>
                  <td className="payments-client-table-td">{payment.description}</td>
                  <td className="payments-client-table-td">{payment.amount}</td>
                  <td className="payments-client-table-td danger">{payment.dueDate}</td>
                  <td className="payments-client-table-td">
                    <button className="btn btn-outline btn-sm payments-client-remind-btn">Remind</button>
                    <button className="btn btn-outline btn-sm payments-client-cancel-btn">Cancel</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <div className="payments-client-card-header">
          <h2 className="card-title">Monthly Revenue</h2>
          <div className="payments-client-filter-options">
            <button className="btn btn-outline active payments-client-filter-btn">Last 6 Months</button>
            <button className="btn btn-outline payments-client-filter-btn">Last Year</button>
          </div>
        </div>
        <div className="payments-client-chart-container">
          <Bar data={chartData} options={chartOptions} />
        </div>
      </div>

      {/* Request Payment Modal */}
      {showModal && (
        <div className="payments-client-modal">
          <div className="card payments-client-modal-content">
            <div className="payments-client-modal-header">
              <h2>
                Request Payment from {formData.clientName}
              </h2>
              <button className="payments-client-modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>

            <form onSubmit={handleRequestPayment}>
              <div className="modal-body">
                <div className="payments-client-modal-form-group">
                  <label className="form-hint">Booking/Service</label>
                  <select className="payments-client-modal-select" value={formData.service} onChange={(e) => setFormData({...formData, service: e.target.value})} required>
                    <option value="wedding-photo">Wedding Photography Package</option>
                    <option value="engagement">Engagement Photo Session</option>
                    <option value="event">Event Photography</option>
                  </select>
                </div>

                <div className="payments-client-modal-form-group">
                  <label className="form-hint">Payment Type</label>
                  <div className="payments-client-payment-type-group">
                    <input type="radio" name="paymentType" id="initialDeposit" value="deposit" checked={formData.paymentType === 'deposit'} onChange={(e) => { setFormData({...formData, paymentType: 'deposit'}) }} className="payments-client-payment-type-radio" />
                    <label htmlFor="initialDeposit" className={`btn btn-outline payments-client-payment-type-label ${formData.paymentType === 'deposit' ? 'active' : ''}`}>Initial Deposit</label>
                    
                    <input type="radio" name="paymentType" id="balance" value="balance" checked={formData.paymentType === 'balance'} onChange={(e) => { setFormData({...formData, paymentType: 'balance'}) }} className="payments-client-payment-type-radio" />
                    <label htmlFor="balance" className={`btn btn-outline payments-client-payment-type-label ${formData.paymentType === 'balance' ? 'active' : ''}`}>Balance</label>
                    
                    <input type="radio" name="paymentType" id="custom" value="custom" checked={formData.paymentType === 'custom'} onChange={(e) => { setFormData({...formData, paymentType: 'custom'}) }} className="payments-client-payment-type-radio" />
                    <label htmlFor="custom" className={`btn btn-outline payments-client-payment-type-label ${formData.paymentType === 'custom' ? 'active' : ''}`}>Custom</label>
                  </div>
                </div>

                <div className="payments-client-amount-group">
                  <div className="payments-client-amount-wrapper">
                    <label className="form-hint">Amount to Request</label>
                    <div className="payments-client-amount-input-container">
                      <span className="payments-client-currency-symbol">$</span>
                      <input type="text" className="form-control payments-client-amount-input" value={formData.amount} onChange={(e) => setFormData({...formData, amount: e.target.value})} required />
                    </div>
                  </div>
                  <div className="payments-client-date-wrapper">
                    <label className="form-hint">Due Date</label>
                    <div className="payments-client-date-container">
                      <input type="date" className="form-control payments-client-date-input" value={formData.dueDate} onChange={(e) => setFormData({...formData, dueDate: e.target.value})} required />
                      <span className="payments-client-calendar-icon"><i className="fas fa-calendar"></i></span>
                    </div>
                  </div>
                </div>

                <div className="payments-client-modal-form-group">
                  <label className="form-hint">Optional Message to Client</label>
                  <textarea className="form-control payments-client-message-textarea" rows={4} value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} placeholder="e.g., Here is the request for the initial deposit to secure your wedding date. Let me know if you have any questions" />
                </div>
              </div>

              <div className="payments-client-modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary payments-client-submit-btn">Send Payment Request</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default PaymentsClient

