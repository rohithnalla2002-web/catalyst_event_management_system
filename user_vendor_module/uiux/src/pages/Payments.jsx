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
import '../css/pages/payments.css'

Chart.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend)

const Payments = () => {
  const [period, setPeriod] = useState('month')
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({ client: '', amount:'', dueDate:'', note:''})
  
  // Sample data from localStorage simulation
  const [payments, setPayments] = useState([
    { id:'pay-001', date: new Date().toISOString(), payer:'Sarah Johnson', description:'Initial deposit', amount:5000, methodLabel:'Card', status:'paid' },
    { id:'pay-002', date: new Date(new Date().setMonth(new Date().getMonth()-1)).toISOString(), payer:'Alex Lee', description:'Event payment', amount:3750, methodLabel:'Bank Transfer', status:'paid' },
    { id:'pay-003', date: new Date(new Date().setMonth(new Date().getMonth()-2)).toISOString(), payer:'Michael Chen', description:'Wedding package', amount:8500, methodLabel:'Bank Transfer', status:'paid' },
    { id:'pay-004', date: new Date(new Date().setMonth(new Date().getMonth()-2)).toISOString(), payer:'Emily Rodriguez', description:'Birthday event', amount:2800, methodLabel:'Card', status:'paid' },
    { id:'pay-005', date: new Date(new Date().setMonth(new Date().getMonth()-3)).toISOString(), payer:'David Kim', description:'Corporate event', amount:6200, methodLabel:'Bank Transfer', status:'paid' }
  ])
  
  const [expenses] = useState([])
  const [upcomingPayments, setUpcomingPayments] = useState([
    { 
      id:'up-001',
      eventDate: new Date(new Date().setDate(new Date().getDate()+14)).toISOString(),
      client:'Jennifer Smith',
      service:'Wedding Photography',
      dueDate: new Date(new Date().setDate(new Date().getDate()+7)).toISOString(),
      amount: 3500
    },
    {
      id:'up-002',
      eventDate: new Date(new Date().setDate(new Date().getDate()+21)).toISOString(),
      client:'Marcus Wilson',
      service:'Corporate Event',
      dueDate: new Date(new Date().setDate(new Date().getDate()+10)).toISOString(),
      amount: 2800
    },
    {
      id:'up-003',
      eventDate: new Date(new Date().setDate(new Date().getDate()+30)).toISOString(),
      client:'Sophie Chen',
      service:'Birthday Party',
      dueDate: new Date(new Date().setDate(new Date().getDate()+15)).toISOString(),
      amount: 1500
    }
  ])

  const computeSummaries = () => {
    const totalEarnings = payments.reduce((sum, p) => sum + (parseFloat(String(p.amount)) || 0), 0)
    const amountsReceived = totalEarnings
    const totalExpenses = expenses.reduce((sum, e) => sum + (parseFloat(String(e.amount)) || 0), 0)
    const profits = totalEarnings - totalExpenses
    const upcomingPayouts = upcomingPayments.reduce((sum, u) => sum + (parseFloat(String(u.amount)) || 0), 0)
    return { totalEarnings, amountsReceived, totalExpenses, profits, upcomingPayouts }
  }

  const formatMoney = (n) => '$' + Number(n||0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2})

  const summaries = computeSummaries()

  const chartData = {
    labels: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
    datasets: [
      {
        label: 'Revenue',
        data: [12000, 15000, 18000, 22000, 25000, 28000],
        borderColor: 'rgba(30,136,229,1)',
        backgroundColor:'rgba(30,136,229,0.12)',
        tension: 0.2
      },
      {
        label:'Expenses',
        data: [8000, 9000, 10000, 12000, 13000, 14000],
        borderColor:'rgba(220,53,69,1)',
        backgroundColor:'rgba(220,53,69,0.08)',
        tension: 0.2
      }
    ]
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.client && formData.amount) {
      const newPayment = {
        id:'pay-' + Date.now(),
        date: new Date().toISOString(),
        payer: formData.client,
        description: formData.note,
        amount: parseFloat(formData.amount),
        methodLabel:'Pending',
        status:'pending'
      }
      setPayments([...payments, newPayment])
      setFormData({ client:'', amount:'', dueDate:'', note:''})
      setShowModal(false)
    }
  }

  return (
    <div className="dashboard-content">
      <div className="payments-header">
        <div className="payments-header-left">
          <h1>Payments & Transactions</h1>
          <div className="payments-header-subtitle">Overview of earnings, payouts and spendings</div>
        </div>
        <div className="payments-header-actions">
          <button className="btn btn-outline">Export CSV</button>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Request Payment</button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="payments-summary-grid">
        <div className="card payments-summary-card">
          <div className="payments-summary-label">Total Earnings</div>
          <div className="payments-summary-value">{formatMoney(summaries.totalEarnings)}</div>
        </div>
        <div className="card payments-summary-card">
          <div className="payments-summary-label">Upcoming Payouts</div>
          <div className="payments-summary-value">{formatMoney(summaries.upcomingPayouts)}</div>
        </div>
        <div className="card payments-summary-card">
          <div className="payments-summary-label">Amounts Received</div>
          <div className="payments-summary-value">{formatMoney(summaries.amountsReceived)}</div>
        </div>
        <div className="card payments-summary-card">
          <div className="payments-summary-label">Spendings</div>
          <div className="payments-summary-value">{formatMoney(summaries.totalExpenses)}</div>
        </div>
        <div className="card payments-summary-card">
          <div className="payments-summary-label">Profits</div>
          <div className="payments-summary-value">{formatMoney(summaries.profits)}</div>
        </div>
      </div>

      {/* Chart */}
      <div className="card payments-chart-container">
        <h2 className="payments-chart-title">Revenue vs Expenses</h2>
        <div className="payments-chart">
          <Line data={chartData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'top' } } }} />
        </div>
      </div>

      {/* Payments History */}
      <div className="card payments-card">
        <div className="payments-card-header">
          <h2 className="payments-card-title">Payments History</h2>
          <div className="payments-filter-bar">
            <button 
              className={`payments-period-btn ${period === 'week' ? 'active' : ''}`}
              onClick={() => setPeriod('week')}
            >
              Week
            </button>
            <button 
              className={`payments-period-btn ${period === 'month' ? 'active' : ''}`}
              onClick={() => setPeriod('month')}
            >
              Month
            </button>
            <button 
              className={`payments-period-btn ${period === 'year' ? 'active' : ''}`}
              onClick={() => setPeriod('year')}
            >
              Year
            </button>
            <button className="payments-period-btn">Custom</button>
          </div>
        </div>

        <div className="payments-table-container">
          <table className="payments-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Transaction ID</th>
                <th>Client</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Receipt</th>
              </tr>
            </thead>
            <tbody>
              {payments.length > 0 ? (
                payments.slice().reverse().map((payment) => (
                  <tr key={payment.id}>
                    <td>{new Date(payment.date).toLocaleDateString()}</td>
                    <td>{payment.id}</td>
                    <td>{payment.payer}</td>
                    <td>{payment.description || payment.methodLabel}</td>
                    <td>{formatMoney(payment.amount)}</td>
                    <td>
                      <span className={`payments-status-badge ${payment.status === 'paid' ? 'confirmed' : 'pending'}`}>
                        {payment.status || 'paid'}
                      </span>
                    </td>
                    <td>
                      <a className="btn btn-outline btn-sm payments-receipt-btn" href="#">
                        Receipt
                      </a>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="payments-empty-state">No payments recorded.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upcoming Payments */}
      <div className="card payments-card">
        <h3 className="payments-card-title">Upcoming Payments</h3>
        <div className="payments-table-container">
          <table className="payments-table">
            <thead>
              <tr>
                <th>Event Date</th>
                <th>Client</th>
                <th>Service</th>
                <th>Due Date</th>
                <th>Amount</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {upcomingPayments.length > 0 ? (
                upcomingPayments.sort((a, b) => new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime()).map((payment) => (
                  <tr key={payment.id}>
                    <td>{new Date(payment.eventDate).toLocaleDateString()}</td>
                    <td>{payment.client}</td>
                    <td>{payment.service}</td>
                    <td>{new Date(payment.dueDate).toLocaleDateString()}</td>
                    <td>{formatMoney(payment.amount)}</td>
                    <td>
                      <button className="btn btn-primary btn-sm payments-remind-btn" onClick={() => alert(`Reminder sent to ${payment.client}`)}>Remind</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="payments-empty-state">No upcoming payments</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Expenses History */}
      <div className="card payments-card">
        <h3 className="payments-card-title">Expenses History</h3>
        <div className="payments-table-container">
          <table className="payments-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Amount</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={4} className="payments-empty-state">No expenses yet.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="payments-modal" onClick={() => setShowModal(false)}>
          <div className="card payments-modal-content" onClick={(e) => e.stopPropagation()}>
            <form onSubmit={handleSubmit}>
              <div className="payments-modal-header">
                <h2>Request Payment</h2>
                <button type="button" className="payments-modal-close" onClick={() => setShowModal(false)}>×</button>
              </div>
              <div>
                <div className="payments-modal-form-group">
                  <label className="payments-modal-label">Client</label>
                  <input className="form-control" placeholder="Client name" value={formData.client} onChange={(e) => setFormData({...formData, client:e.target.value})} required />
                </div>
                <div className="payments-modal-form-group">
                  <label className="payments-modal-label">Amount</label>
                  <div className="payments-amount-input-wrapper">
                    <span className="payments-amount-currency">$</span>
                    <input className="form-control payments-amount-input" placeholder="0.00" type="number" step="0.01" value={formData.amount} onChange={(e) => setFormData({...formData, amount:e.target.value})} required />
                  </div>
                </div>
                <div className="payments-modal-form-group">
                  <label className="payments-modal-label">Due Date</label>
                  <input type="date" className="form-control" value={formData.dueDate} onChange={(e) => setFormData({...formData, dueDate:e.target.value})} />
                </div>
                <div className="payments-modal-form-group">
                  <label className="payments-modal-label">Note</label>
                  <textarea className="form-control" rows={3} value={formData.note} onChange={(e) => setFormData({...formData, note:e.target.value})}></textarea>
                </div>
              </div>
              <div className="payments-modal-actions">
                <button type="button" className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Send Request</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Payments
