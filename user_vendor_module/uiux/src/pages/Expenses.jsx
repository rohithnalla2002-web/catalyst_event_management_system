import { useState } from 'react'
import '../css/pages/expenses.css'

const Expenses = () => {
  const [formData, setFormData] = useState({
    expenseTitle: '',
    expenseAmount:'',
    expenseCategory:'',
    expenseDate:'',
    expenseDescription:'',
    expenseReceipt:''})

  const [expenses, setExpenses] = useState([
    { id:'exp-001', date:'Oct 20, 2025', title:'New Camera Equipment', category:'Equipment', amount:1200, status:'confirmed' },
    { id:'exp-002', date:'Oct 18, 2025', title:'Office Rent', category:'Rent', amount:800, status:'confirmed' },
    { id:'exp-003', date:'Oct 15, 2025', title:'Marketing Campaign', category:'Marketing', amount:500, status:'confirmed' },
    { id:'exp-004', date:'Oct 12, 2025', title:'Staff Salaries', category:'Salaries', amount:2500, status:'confirmed' }
  ])

  const statsCards = [
    { label:'Total Expenses This Month', value:'$3,450', icon:'fa-dollar-sign', change:'+12% from last month', changeType:'negative' },
    { label:'Total Expense Records', value:'28', icon:'fa-receipt', change:'5 new this month', changeType:'positive' },
    { label:'Average Monthly Expense', value:'$890', icon:'fa-chart-pie', change:'8% from average', changeType:'negative' }
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.expenseTitle && formData.expenseAmount && formData.expenseCategory && formData.expenseDate) {
      const newExpense = {
        id: expenses.length + 1,
        date: new Date(formData.expenseDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        title: formData.expenseTitle,
        category: formData.expenseCategory,
        amount: parseFloat(formData.expenseAmount),
        status: 'confirmed'
      }
      setExpenses([newExpense, ...expenses])
      setFormData({
        expenseTitle: '',
        expenseAmount:    '',
        expenseCategory:'',
        expenseDate:'',
        expenseDescription:'',
        expenseReceipt:''})
      alert('Expense added successfully')
    }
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
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((expense) => (
                <tr key={expense.id}>
                  <td>{expense.date}</td>
                  <td className="title">{expense.title}</td>
                  <td>{expense.category}</td>
                  <td>${expense.amount.toLocaleString()}</td>
                  <td>
                    <span className="expenses-status-badge confirmed">
                      Recorded
                    </span>
                  </td>
                  <td>
                    <button className="btn btn-outline btn-sm expenses-view-details-btn">View Details</button>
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

export default Expenses
