import React, { useState, useEffect } from 'react'
import { Line, Bar } from 'react-chartjs-2'
import '../css/pages/payments-client.css'
import { usePopup } from '../../utils/popup'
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

const PaymentsClient = ({ onNavigate, bookingId }) => {
  const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";
  const [showModal, setShowModal] = useState(false)
  const [clientInfo, setClientInfo] = useState(null)
  const [paymentHistory, setPaymentHistory] = useState([])
  const [pendingPayments, setPendingPayments] = useState([])
  const [loading, setLoading] = useState(true)
  const [summary, setSummary] = useState({
    totalAmountBooked: 0,
    totalAmountPaid: 0,
    outstandingBalance: 0
  })
  const { showError, showSuccess, showWarning } = usePopup()
  const [formData, setFormData] = useState({
    clientName: '',
    service: '',
    paymentType: 'deposit',
    amount: '',
    dueDate: '',
    message: ''
  })

  useEffect(() => {
    if (bookingId) {
      fetchBookingAndPaymentData(bookingId)
    }
  }, [bookingId])

  const fetchBookingAndPaymentData = async (id) => {
    setLoading(true)
    try {
      const token = localStorage.getItem('token')
      
      // Fetch booking details from vendor-orders (vendor bookings schema)
      const bookingRes = await fetch(`${API_BASE}/vendor-orders/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      
      if (bookingRes.ok) {
        const bookingData = await bookingRes.json()
        const booking = bookingData.order
        
        // Set client info from booking
        setClientInfo({
          name: booking.fromName,
          email: booking.fromEmail,
          phone: booking.fromPhone,
          service: booking.vendorServiceId?.name || 'Service',
          bookingId: booking._id
        })
        
        // Fetch ALL payments from payments schema (database) - using vendor endpoint
        const paymentsRes = await fetch(`${API_BASE}/vendor/payments`, {
          headers: { Authorization: `Bearer ${token}` }
        })
        
        if (paymentsRes.ok) {
          const paymentsData = await paymentsRes.json()
          const allPayments = paymentsData.payments || []
          
          // Filter payments for this specific booking by bookingId
          const clientPayments = allPayments.filter(p => {
            // Check if bookingId is populated object
            if (typeof p.bookingId === 'object' && p.bookingId !== null) {
              return p.bookingId._id === booking._id || String(p.bookingId._id) === String(booking._id)
            }
            // If bookingId is a string ID
            return String(p.bookingId) === String(booking._id)
          })
          
          console.log('All payments from server:', allPayments)
          console.log('Current booking ID:', booking._id)
          console.log('Filtered client payments:', clientPayments)
          console.log('Payment IDs in payments:', allPayments.map(p => ({ paymentId: p._id, bookingId: p.bookingId })))
          
          // Format payment history for display with all details from payments schema
          const formattedPayments = clientPayments.map(p => ({
            id: p._id,
            date: new Date(p.createdAt).toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' }),
            description: p.bookingId?.vendorServiceId?.name || p.description || 'Payment',
            amount: formatCurrency(Number(p.amount) || 0),
            status: p.paymentStatus === 'Successful' ? 'Paid' : 'Pending',
            paymentId: p._id,
            paymentMode: p.paymentMode || 'N/A',
            paymentType: p.paymentType || 'N/A',
            createdAt: p.createdAt,
            notes: p.notes || ''
          }))
          
          setPaymentHistory(formattedPayments)
          
          // Calculate totals from database:
          // 1. Total Amount Booked - use totalAmount if available, otherwise service price
          const totalAmountBooked = Number(booking.totalAmount) || Number(booking.vendorServiceId?.price) || 0
          
          // 2. Total Amount Paid - sum of all payments by this user from payments schema
          const totalAmountPaid = clientPayments
            .filter(p => p.paymentStatus === 'Successful')
            .reduce((sum, p) => sum + (Number(p.amount) || 0), 0)
          
          // 3. Remaining amount (Outstanding Balance)
          const outstandingBalance = totalAmountBooked - totalAmountPaid
          
          // Update summary with values from database
          setSummary({
            totalAmountBooked,
            totalAmountPaid,
            outstandingBalance
          })
          
          console.log('Payment Summary:', {
            totalAmountBooked,
            totalAmountPaid,
            outstandingBalance,
            clientPaymentsCount: clientPayments.length
          })
          
          // Set pending payment if there's an outstanding balance
          if (outstandingBalance > 0) {
            setPendingPayments([{
              requestDate: new Date().toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' }),
              description: 'Outstanding Balance',
              amount: formatCurrency(outstandingBalance),
              dueDate: booking.eventDate ? new Date(booking.eventDate).toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' }) : 'TBD'
            }])
          } else {
            setPendingPayments([])
          }
        }
      }
    } catch (error) {
      console.error('Error fetching payment data:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
  }

  // Calculate monthly revenue from payment history
  const calculateMonthlyRevenue = () => {
    const monthlyData = [0, 0, 0, 0, 0, 0] // Last 6 months
    const now = new Date()
    
    paymentHistory.forEach(payment => {
      if (payment.status === 'Paid' && payment.createdAt) {
        const paymentDate = new Date(payment.createdAt)
        const monthsAgo = (now.getFullYear() - paymentDate.getFullYear()) * 12 + (now.getMonth() - paymentDate.getMonth())
        
        if (monthsAgo >= 0 && monthsAgo < 6) {
          const amount = parseFloat(payment.amount.replace(/[^0-9.-]/g, ''))
          if (!isNaN(amount)) {
            monthlyData[5 - monthsAgo] += amount
          }
        }
      }
    })
    
    return monthlyData
  }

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
    datasets: [{
      label: 'Revenue',
      data: calculateMonthlyRevenue(),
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

  const handleRequestPayment = async (e) => {
    e.preventDefault()
    
    if (!formData.amount || !formData.dueDate) {
      showWarning('Please fill in all required fields', 'Validation Required')
      return
    }
    
    try {
      const token = localStorage.getItem('token')
      
      // Get the user ID from the booking
      const userResponse = await fetch(`${API_BASE}/vendor-orders/${bookingId}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      
      if (userResponse.ok) {
        const bookingData = await userResponse.json()
        const booking = bookingData.order
        
        // Create payment request
        const requestData = {
          bookingId: bookingId,
          userId: booking.userId,
          amount: parseFloat(formData.amount.replace(/,/g, '')),
          dueDate: formData.dueDate,
          description: formData.message || `${formData.paymentType} for ${booking.vendorServiceId?.name || 'service'}`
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
          setShowModal(false)
          setFormData({
            clientName: '',
            service: '',
            paymentType: 'deposit',
            amount: '',
            dueDate: '',
            message: ''
          })
          
          // Refresh data
          fetchBookingAndPaymentData(bookingId)
        } else {
          showError('Failed to send payment request')
        }
      }
    } catch (error) {
      console.error('Error creating payment request:', error)
      showError('Error creating payment request')
    }
  }

  const handleViewInvoice = (paymentId) => {
    if (bookingId && paymentId) {
      // Navigate to the main app's invoice page with proper parameters
      const invoiceUrl = `/?page=invoice&paymentId=${paymentId}&orderId=${bookingId}`
      window.open(invoiceUrl, '_blank')
    } else {
      showWarning('Payment information is not available', 'Information Missing')
    }
  }

  const handleViewReceipt = (paymentId) => {
    if (bookingId && paymentId) {
      // Navigate to the main app's receipt page with proper parameters
      const receiptUrl = `/?page=receipt&paymentId=${paymentId}&orderId=${bookingId}`
      window.open(receiptUrl, '_blank')
    } else {
      showWarning('Payment information is not available', 'Information Missing')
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
      <div className="payments-client-header">
        <div className="payments-client-header-left">
          <h1>Payments & Transactions</h1>
          <div className="payments-client-meta">
            Overview of payments for {clientInfo?.name || 'Client'}.
          </div>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <i className="fas fa-plus"></i> Request New Payment
        </button>
      </div>

      <div className="payments-client-summary-grid">
        <div className="card payments-client-summary-card">
          <div className="payments-client-summary-label">Total Amount Booked</div>
          <div className="payments-client-summary-value">{formatCurrency(summary.totalAmountBooked)}</div>
        </div>
        <div className="card payments-client-summary-card">
          <div className="payments-client-summary-label">Total Amount Paid</div>
          <div className="payments-client-summary-value">{formatCurrency(summary.totalAmountPaid)}</div>
        </div>
        <div className="card payments-client-summary-card">
          <div className="payments-client-summary-label">Outstanding Balance</div>
          <div className={`payments-client-summary-value ${summary.outstandingBalance > 0 ? 'danger' : ''}`}>
            {formatCurrency(summary.outstandingBalance)}
          </div>
        </div>
        <div className="card payments-client-summary-card">
          <div className="payments-client-summary-label">Client Contact</div>
          <div className="payments-client-contact-info">
            <div className="payments-client-contact-email">{clientInfo?.email || 'N/A'}</div>
            <button 
              onClick={() => handleViewInvoice(paymentHistory[0]?.paymentId)} 
              className="btn btn-outline btn-sm payments-client-invoice-btn"
              disabled={!paymentHistory[0]?.paymentId}
            >
              Invoice
            </button>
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
                <th>Payment Method</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paymentHistory.length > 0 ? (
                paymentHistory.map((payment, idx) => (
                <tr key={idx}>
                  <td className="payments-client-table-td">{payment.date}</td>
                  <td className="payments-client-table-td">{payment.description}</td>
                    <td className="payments-client-table-td">{payment.paymentMode}</td>
                  <td className="payments-client-table-td">{payment.amount}</td>
                  <td className="payments-client-table-td">
                      <span className={`payments-client-status-badge ${payment.status === 'Paid' ? 'confirmed' : 'pending'}`}>
                        {payment.status}
                      </span>
                  </td>
                  <td>
                    <button 
                        onClick={() => handleViewInvoice(payment.paymentId)} 
                      className="btn btn-outline btn-sm"
                    >
                      Invoice
                    </button>
                    <button 
                        onClick={() => handleViewReceipt(payment.paymentId)} 
                      className="btn btn-outline btn-sm"
                    >
                      Receipt
                    </button>
                  </td>
                </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
                    No payment history available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {pendingPayments.length > 0 && (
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
      )}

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
                Request Payment from {clientInfo?.name || 'Client'}
              </h2>
              <button className="payments-client-modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>

            <form onSubmit={handleRequestPayment}>
              <div className="modal-body">
                <div className="payments-client-modal-form-group">
                  <label className="form-hint">Booking/Service</label>
                  <input 
                    type="text" 
                    className="form-control payments-client-modal-select" 
                    value={clientInfo?.service || ''} 
                    disabled 
                  />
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
                      <input type="number" step="0.01" className="form-control payments-client-amount-input" value={formData.amount} onChange={(e) => setFormData({...formData, amount: e.target.value})} required />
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
