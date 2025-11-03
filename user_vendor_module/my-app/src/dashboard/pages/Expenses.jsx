import { useState, useEffect } from 'react'
import '../css/pages/expenses.css'
import { usePopup } from '../../utils/popup'

const Expenses = () => {
  const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";
  const [formData, setFormData] = useState({
    bookingId: '',
    expenseTitle: '',
    expenseAmount:'',
    expenseCategory:'',
    expenseDate:'',
    expenseDescription:'',
    expenseReceipt:''})

  const [expenses, setExpenses] = useState([])
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const { showError, showSuccess } = usePopup()
  
  const [statsCards, setStatsCards] = useState([
    { label:'Total Expenses This Month', value:'$0', icon:'fa-dollar-sign', change:'0% from last month', changeType:'negative' },
    { label:'Total Expense Records', value:'0', icon:'fa-receipt', change:'0 new this month', changeType:'positive' },
    { label:'Average Monthly Expense', value:'$0', icon:'fa-chart-pie', change:'0% from average', changeType:'negative' }
  ])

  useEffect(() => {
    fetchExpenses()
    fetchBookings()
  }, [])

  const fetchExpenses = async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem('token')
      const res = await fetch(`${API_BASE}/vendor/expenses`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      
      if (res.ok) {
        const data = await res.json()
        const formattedExpenses = data.expenses.map(exp => ({
          id: exp._id,
          date: new Date(exp.expenseDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          title: exp.title,
          category: exp.category,
          amount: exp.amount,
          description: exp.description,
          bookingId: exp.bookingId?._id || exp.bookingId || null,
          bookingName: exp.bookingId?.vendorServiceId?.name || null,
          status: 'confirmed'
        }))
        setExpenses(formattedExpenses)
        
        // Calculate stats
        const currentMonth = new Date().getMonth()
        const currentYear = new Date().getFullYear()
        const monthExpenses = formattedExpenses.filter(exp => {
          const expDate = new Date(exp.date)
          return expDate.getMonth() === currentMonth && expDate.getFullYear() === currentYear
        })
        const totalMonth = monthExpenses.reduce((sum, exp) => sum + exp.amount, 0)
        const avgMonth = formattedExpenses.length > 0 ? totalMonth / formattedExpenses.length : 0
        
        setStatsCards([
          { label:'Total Expenses This Month', value:`$${totalMonth.toLocaleString()}`, icon:'fa-dollar-sign', change:'+12% from last month', changeType:'negative' },
          { label:'Total Expense Records', value:formattedExpenses.length.toString(), icon:'fa-receipt', change:'5 new this month', changeType:'positive' },
          { label:'Average Monthly Expense', value:`$${Math.round(avgMonth).toLocaleString()}`, icon:'fa-chart-pie', change:'8% from average', changeType:'negative' }
        ])
      }
    } catch (error) {
      console.error('Error fetching expenses:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem('token')
      const res = await fetch(`${API_BASE}/vendor-orders`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      
      if (res.ok) {
        const data = await res.json()
        setBookings(data.orders || [])
      }
    } catch (error) {
      console.error('Error fetching bookings:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (formData.expenseTitle && formData.expenseAmount && formData.expenseCategory && formData.expenseDate) {
      try {
        const token = localStorage.getItem('token')
        const expensePayload = {
          bookingId: formData.bookingId || null,
          title: formData.expenseTitle,
          amount: parseFloat(formData.expenseAmount),
          category: formData.expenseCategory,
          expenseDate: formData.expenseDate,
          description: formData.expenseDescription,
          receiptUrl: formData.expenseReceipt
        }
        
        const res = await fetch(`${API_BASE}/vendor/expenses`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(expensePayload)
        })
        
        if (res.ok) {
          showSuccess('Expense added successfully')
          setFormData({
            bookingId: '',
            expenseTitle: '',
            expenseAmount: '',
            expenseCategory:'',
            expenseDate:'',
            expenseDescription:'',
            expenseReceipt:''})
          fetchExpenses()
        } else {
          showError('Failed to add expense')
        }
      } catch (error) {
        console.error('Error adding expense:', error)
        showError('Error adding expense')
      }
    }
  }

  if (loading && expenses.length === 0) {
    return (
      <div className="dashboard-content">
        <div style={{ padding: '40px', textAlign: 'center' }}>Loading expenses...</div>
      </div>
    )
  }

  return (
    <div className="dashboard-content">
      <div className="expenses-header">
        <div>
          <h1>Expenses Management</h1>
          <p>Track and manage your business expenses</p>
        </div>
        <button className="btn btn-primary expenses-add-btn">
          <i className="fas fa-plus"></i> Add New Expense
        </button>
      </div>

      {/* Expense Statistics */}
      <div className="expenses-stats-grid">
        {statsCards.map((stat, idx) => (
          <div key={idx} className="expenses-stat-card">
            <div className="expenses-stat-card-header">
              <div className="expenses-stat-card-icon">
                <i className={`fas ${stat.icon}`}></i>
              </div>
            </div>
            <div className="expenses-stat-value">{stat.value}</div>
            <div className="expenses-stat-label">{stat.label}</div>
            <div className={`expenses-stat-change ${stat.changeType}`}>
              <i className="fas fa-arrow-up"></i> {stat.change}
            </div>
          </div>
        ))}
      </div>

      {/* Add Expense Form Card */}
      <div className="card expenses-form-card">
        <div className="card-header expenses-form-card-header">
          <h2 className="expenses-form-title">Add New Expense</h2>
        </div>
        <form id="expenseForm" onSubmit={handleSubmit} className="expenses-form-grid">
          <div className="form-group">
            <label htmlFor="bookingId" className="expenses-form-label">Booking ID (Optional)</label>
            <select
              id="bookingId"
              name="bookingId"
              className="expenses-form-select"
              value={formData.bookingId}
              onChange={(e) => setFormData({...formData, bookingId: e.target.value})}
            >
              <option value="">None - General Expense</option>
              {bookings.map(booking => (
                <option key={booking._id} value={booking._id}>
                  {booking._id.substring(0, 8)} - {booking.vendorServiceId?.name || 'Service'}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="expenseTitle" className="expenses-form-label">Expense Title</label>
            <input 
              type="text" 
              id="expenseTitle" 
              name="expenseTitle" 
              className="expenses-form-input" 
              required
              value={formData.expenseTitle}
              onChange={(e) => setFormData({...formData, expenseTitle:e.target.value})}
            />
          </div>
          <div className="form-group">
            <label htmlFor="expenseAmount" className="expenses-form-label">Amount</label>
            <input 
              type="number" 
              id="expenseAmount" 
              name="expenseAmount" 
              className="expenses-form-input" 
              required
              value={formData.expenseAmount}
              onChange={(e) => setFormData({...formData, expenseAmount:e.target.value})}
            />
          </div>
          <div className="form-group">
            <label htmlFor="expenseCategory" className="expenses-form-label">Category</label>
            <select 
              id="expenseCategory" 
              name="expenseCategory" 
              className="expenses-form-select" 
              required
              value={formData.expenseCategory}
              onChange={(e) => setFormData({...formData, expenseCategory:e.target.value})}
            >
              <option value="">Select Category</option>
              <option value="Supplies">Supplies</option>
              <option value="Equipment">Equipment</option>
              <option value="Utilities">Utilities</option>
              <option value="Rent">Rent</option>
              <option value="Salaries">Salaries</option>
              <option value="Marketing">Marketing</option>
              <option value="Others">Others</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="expenseDate" className="expenses-form-label">Date</label>
            <input 
              type="date" 
              id="expenseDate" 
              name="expenseDate" 
              className="expenses-form-input" 
              required
              value={formData.expenseDate}
              onChange={(e) => setFormData({...formData, expenseDate:e.target.value})}
            />
          </div>
          <div className="form-group expenses-form-span-full">
            <label htmlFor="expenseDescription" className="expenses-form-label">Description</label>
            <textarea 
              id="expenseDescription" 
              name="expenseDescription" 
              className="expenses-form-textarea" 
              rows={3}
              value={formData.expenseDescription}
              onChange={(e) => setFormData({...formData, expenseDescription:e.target.value})}
            ></textarea>
          </div>
          <div className="form-group expenses-form-span-full">
            <label htmlFor="expenseReceipt" className="expenses-form-label">Attach Receipt</label>
            <input 
              type="file" 
              id="expenseReceipt" 
              name="expenseReceipt" 
              className="expenses-form-input"
              onChange={(e) => setFormData({...formData, expenseReceipt:e.target.value})}
            />
          </div>
          <div className="expenses-form-actions">
            <button type="submit" className="expenses-form-submit-btn">
              Add Expense
            </button>
          </div>
        </form>
      </div>

      {/* Expense History */}
      <div className="card expenses-history-card">
        <div className="expenses-history-card-header">
          <h2 className="expenses-history-title">Expense History</h2>
          <div className="expenses-history-actions">
            <button className="expenses-history-export-btn">
              <i className="fas fa-download"></i> Export
            </button>
            <div className="expenses-search-bar">
              <i className="fas fa-search"></i>
              <input type="text" placeholder="Search expenses..." className="expenses-search-input" />
            </div>
          </div>
        </div>
        
        <div className="expenses-history-table-container">
          <table className="expenses-history-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Title</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Booking</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {expenses.length > 0 ? (
                expenses.map((expense) => (
                  <tr key={expense.id}>
                    <td>{expense.date}</td>
                    <td className="title">{expense.title}</td>
                    <td>{expense.category}</td>
                    <td>${expense.amount.toLocaleString()}</td>
                    <td>{expense.bookingId && typeof expense.bookingId === 'string' ? expense.bookingId.substring(0, 8) : expense.bookingName || 'N/A'}</td>
                    <td>
                      <span className="expenses-status-badge confirmed">
                        Recorded
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-outline btn-sm expenses-view-details-btn">View Details</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
                    No expenses recorded yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Expenses
