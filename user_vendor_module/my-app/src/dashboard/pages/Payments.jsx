import { useState, useEffect } from 'react'
import { Line } from 'react-chartjs-2'
import { formatINR, parseNumber } from '../../utils/currency'
import { usePopup } from '../../utils/popup'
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
  const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";
  const [period, setPeriod] = useState('month')
  const [showModal, setShowModal] = useState(false)
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({ client: '', amount:'', dueDate:'', note:''})
  
  const [payments, setPayments] = useState([])
  const [expenses, setExpenses] = useState([])
  const [upcomingPayments, setUpcomingPayments] = useState([])
  const { showError, showSuccess, showWarning } = usePopup()
  
  useEffect(() => {
    fetchAllData()
  }, [])

  const fetchAllData = async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem('token')
      
      // Fetch payments
      const paymentsRes = await fetch(`${API_BASE}/vendor/payments`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      
      // Fetch expenses
      const expensesRes = await fetch(`${API_BASE}/vendor/expenses`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      
      // Fetch payment requests (upcoming payments)
      const requestsRes = await fetch(`${API_BASE}/payment-requests?status=Pending`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      
      if (paymentsRes.ok) {
        const paymentsData = await paymentsRes.json()
        const formattedPayments = (paymentsData.payments || []).map(p => ({
          id: p._id,
          date: p.createdAt,
          payer: p.userId?.name || p.bookingId?.fromName || 'Unknown',
          description: p.bookingId?.vendorServiceId?.name || p.description || 'Payment',
          amount: p.amount,
          methodLabel: p.paymentMode || 'N/A',
          status: p.paymentStatus === 'Successful' ? 'paid' : 'pending'
        }))
        setPayments(formattedPayments)
      }
      
      if (expensesRes.ok) {
        const expensesData = await expensesRes.json()
        const formattedExpenses = (expensesData.expenses || []).map(e => ({
          id: e._id,
          date: e.expenseDate,
          description: e.title,
          amount: e.amount
        }))
        setExpenses(formattedExpenses)
      }
      
      if (requestsRes.ok) {
        const requestsData = await requestsRes.json()
        const formattedRequests = (requestsData.paymentRequests || []).map(r => ({
          id: r._id,
          eventDate: r.bookingId?.eventDate || new Date(),
          client: r.userId?.name || r.bookingId?.fromName || 'Unknown',
          service: r.bookingId?.vendorServiceId?.name || 'Service',
          dueDate: r.dueDate,
          amount: r.amount
        }))
        setUpcomingPayments(formattedRequests)
      }
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const computeSummaries = () => {
    const totalEarnings = payments.filter(p => p.status === 'paid').reduce((sum, p) => sum + (parseNumber(p.amount)), 0)
    const amountsReceived = totalEarnings
    const totalExpenses = expenses.reduce((sum, e) => sum + (parseNumber(e.amount)), 0)
    const profits = totalEarnings - totalExpenses
    const upcomingPayouts = upcomingPayments.reduce((sum, u) => sum + (parseNumber(u.amount)), 0)
    return { totalEarnings, amountsReceived, totalExpenses, profits, upcomingPayouts }
  }

  const formatMoney = (n) => formatINR(n)

  const summaries = computeSummaries()

  // Calculate monthly revenue and expenses
  const calculateMonthlyData = () => {
    const monthlyRevenue = [0, 0, 0, 0, 0, 0]
    const monthlyExpenses = [0, 0, 0, 0, 0, 0]
    const now = new Date()
    
    payments.forEach(payment => {
      if (payment.status === 'paid') {
        const paymentDate = new Date(payment.date)
        const monthsAgo = (now.getFullYear() - paymentDate.getFullYear()) * 12 + (now.getMonth() - paymentDate.getMonth())
        if (monthsAgo >= 0 && monthsAgo < 6) {
          monthlyRevenue[5 - monthsAgo] += payment.amount || 0
        }
      }
    })
    
    expenses.forEach(expense => {
      const expenseDate = new Date(expense.date)
      const monthsAgo = (now.getFullYear() - expenseDate.getFullYear()) * 12 + (now.getMonth() - expenseDate.getMonth())
      if (monthsAgo >= 0 && monthsAgo < 6) {
        monthlyExpenses[5 - monthsAgo] += expense.amount || 0
      }
    })
    
    return { monthlyRevenue, monthlyExpenses }
  }

  const { monthlyRevenue, monthlyExpenses } = calculateMonthlyData()

  const chartData = {
    labels: (() => {
      const labels = []
      const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
      const now = new Date()
      for (let i = 5; i >= 0; i--) {
        const monthIndex = (now.getMonth() - i + 12) % 12
        labels.push(monthNames[monthIndex])
      }
      return labels
    })(),
    datasets: [
      {
        label: 'Revenue',
        data: monthlyRevenue,
        borderColor: 'rgba(30,136,229,1)',
        backgroundColor:'rgba(30,136,229,0.12)',
        tension: 0.2
      },
      {
        label:'Expenses',
        data: monthlyExpenses,
        borderColor:'rgba(220,53,69,1)',
        backgroundColor:'rgba(220,53,69,0.08)',
        tension: 0.2
      }
    ]
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.client || !formData.amount) {
      showWarning('Please fill in all required fields', 'Validation Required')
      return
    }
    
    try {
      const token = localStorage.getItem('token')
      
      // Get vendor's bookings to find the client
      const bookingsRes = await fetch(`${API_BASE}/vendor-orders`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      
      if (bookingsRes.ok) {
        const bookingsData = await bookingsRes.json()
        const booking = bookingsData.orders?.find(b => 
          b.fromName?.toLowerCase().includes(formData.client.toLowerCase())
        )
        
        if (!booking) {
          showWarning('Client not found in your bookings', 'Client Not Found')
          return
        }
        
        // Create payment request
        const requestData = {
          bookingId: booking._id,
          userId: booking.userId,
        amount: parseFloat(formData.amount),
          dueDate: formData.dueDate || new Date().toISOString(),
          description: formData.note || 'Payment request'
        }
        
        const response = await fetch(`${API_BASE}/payment-requests`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(requestData)
        })
        
        if (response.ok) {
          showSuccess('Payment request sent successfully')
      setFormData({ client:'', amount:'', dueDate:'', note:''})
      setShowModal(false)
          fetchAllData()
        } else {
          showError('Failed to send payment request')
        }
      }
    } catch (error) {
      console.error('Error creating payment request:', error)
      showError('Error creating payment request')
    }
  }

  if (loading) {
    return (
      <div className="dashboard-content">
        <div style={{ padding: '40px', textAlign: 'center' }}>Loading payment data...</div>
      </div>
    )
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
                      <button className="btn btn-primary btn-sm payments-remind-btn" onClick={() => showSuccess(`Reminder sent to ${payment.client}`)}>Remind</button>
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
              {expenses.length > 0 ? (
                expenses.slice().reverse().map((expense) => (
                  <tr key={expense.id}>
                    <td>{new Date(expense.date).toLocaleDateString()}</td>
                    <td>{expense.description}</td>
                    <td>{formatMoney(expense.amount)}</td>
                    <td></td>
                  </tr>
                ))
              ) : (
              <tr>
                <td colSpan={4} className="payments-empty-state">No expenses yet.</td>
              </tr>
              )}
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
                    <span className="payments-amount-currency">₹</span>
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
