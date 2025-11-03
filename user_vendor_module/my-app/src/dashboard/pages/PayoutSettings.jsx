import { useState, useEffect } from 'react'
import '../css/pages/payout-settings.css'
import { usePopup } from '../../utils/popup'

const PayoutSettings = () => {
  const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";
  const [payoutMethods, setPayoutMethods] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    type: 'Bank Account',
    label: '',
    details: ''
  })
  const { showError, showSuccess, showWarning } = usePopup()

  useEffect(() => {
    fetchPayoutMethods()
  }, [])

  const fetchPayoutMethods = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem('token')
      if (!token) {
        setLoading(false)
        return
      }

      const response = await fetch(`${API_BASE}/payout-methods`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      if (response.ok) {
        const data = await response.json()
        setPayoutMethods(data.payoutMethods || [])
      } else {
        console.error('Failed to fetch payout methods')
      }
    } catch (error) {
      console.error('Error fetching payout methods:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.label || !formData.details) {
      showWarning('Please fill in all required fields', 'Validation Required')
      return
    }

    try {
      setSubmitting(true)
      const token = localStorage.getItem('token')
      if (!token) {
        showWarning('Please login to add payout methods', 'Login Required')
        return
      }

      const response = await fetch(`${API_BASE}/payout-methods`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          type: formData.type,
          label: formData.label,
          details: formData.details
        })
      })

      if (response.ok) {
        const data = await response.json()
        setPayoutMethods([data.payoutMethod, ...payoutMethods])
        setFormData({ type: 'Bank Account', label: '', details: '' })
        showSuccess('Payout method added successfully')
      } else {
        const errorData = await response.json()
        showError(errorData.message || 'Failed to add payout method')
      }
    } catch (error) {
      console.error('Error adding payout method:', error)
      showError('Error adding payout method')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (methodId) => {
    if (!window.confirm('Are you sure you want to delete this payout method?')) {
      return
    }

    try {
      const token = localStorage.getItem('token')
      if (!token) {
        showWarning('Please login to delete payout methods', 'Login Required')
        return
      }

      const response = await fetch(`${API_BASE}/payout-methods/${methodId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      if (response.ok) {
        setPayoutMethods(payoutMethods.filter(m => m._id !== methodId))
        showSuccess('Payout method deleted successfully')
      } else {
        const errorData = await response.json()
        showError(errorData.message || 'Failed to delete payout method')
      }
    } catch (error) {
      console.error('Error deleting payout method:', error)
      showError('Error deleting payout method')
    }
  }

  return (
    <div className="dashboard-content">
      <div className="payout-settings-header">
        <h1 className="payout-settings-title">Payout Settings</h1>
        <p className="payout-settings-description">
          Manage your payout methods. Add bank accounts, UPI IDs, PayPal or card transfers.  
          These details will be visible to users when they make payments.
        </p>
      </div>

      <div className="payout-settings-layout">
        <div>
          {/* Add New Payout Method Form */}
          <div className="card payout-settings-form-card">
            <h3 className="payout-settings-form-title">Add New Payout Method</h3>
            <form id="addPayoutForm" onSubmit={handleSubmit}>
              
              {/* TYPE */}
              <div className="payout-settings-form-group">
                <label className="payout-settings-form-label">Type</label>
                <select
                  name="type"
                  className="payout-settings-form-select"
                  value={formData.type}
                  onChange={(e) =>
                    setFormData({ ...formData, type: e.target.value })
                  }
                >
                  <option value="Bank Account">Bank Account</option>
                  <option value="UPI">UPI</option>
                  <option value="PayPal">PayPal</option>
                  <option value="Card">Card</option>
                </select>
              </div>

              {/* LABEL */}
              <div className="payout-settings-form-group">
                <label className="payout-settings-form-label">
                  Label (e.g. My Bank, Primary)
                </label>
                <input
                  name="label"
                  className="payout-settings-form-input"
                  placeholder="Enter a label"
                  value={formData.label}
                  onChange={(e) =>
                    setFormData({ ...formData, label: e.target.value })
                  }
                  required
                />
              </div>

              {/* DETAILS */}
              <div className="payout-settings-form-group">
                <label className="payout-settings-form-label">
                  Details (account number / UPI ID / PayPal email / last 4 digits)
                </label>
                <input
                  name="details"
                  className="payout-settings-form-input"
                  placeholder="e.g. xxxxxxxxxx or example@bank"
                  value={formData.details}
                  onChange={(e) =>
                    setFormData({ ...formData, details: e.target.value })
                  }
                  required
                />
              </div>

              <button type="submit" className="payout-settings-submit-btn" disabled={submitting}>
                {submitting ? 'Adding...' : 'Add Method'}
              </button>
            </form>
          </div>

          {/* Existing Payout Methods */}
          <div className="card payout-settings-methods-card">
            <h3 className="payout-settings-methods-title">
              Current Payment Methods
            </h3>
            {loading ? (
              <p className="payout-settings-empty-state">Loading...</p>
            ) : payoutMethods.length > 0 ? (
              <div className="payout-settings-methods-list">
                {payoutMethods.map((method) => (
                  <div key={method._id} className="payout-settings-method-item">
                    <div className="payout-settings-method-info">
                      <div className="payout-settings-method-type">{method.type}</div>
                      <div className="payout-settings-method-label">{method.label}</div>
                      <div className="payout-settings-method-details">{method.details}</div>
                    </div>
                    <button
                      className="btn btn-outline payout-settings-remove-btn"
                      onClick={() => handleDelete(method._id)}
                    >
                      <i className="fas fa-trash"></i> Remove
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="payout-settings-empty-state">
                No payment methods added yet
              </p>
            )}
          </div>
        </div>

        {/* Sidebar Tips */}
        <aside className="card payout-settings-sidebar">
          <h3 className="payout-settings-sidebar-title">Tips</h3>
          <ul className="payout-settings-tips-list">
            <li className="payout-settings-tip-item">
              <i className="fas fa-info-circle payout-settings-tip-icon info"></i>
              <p className="payout-settings-tip-text">
                Use a clear label to remember which account is used for which payouts.
              </p>
            </li>
            <li className="payout-settings-tip-item">
              <i className="fas fa-shield-alt payout-settings-tip-icon shield"></i>
              <p className="payout-settings-tip-text">
                For bank accounts, verify your IBAN/account number carefully.
              </p>
            </li>
            <li className="payout-settings-tip-item">
              <i className="fas fa-exclamation-triangle payout-settings-tip-icon warning"></i>
              <p className="payout-settings-tip-text">UPI IDs are case-sensitive.</p>
            </li>
          </ul>
        </aside>
      </div>
    </div>
  )
}

export default PayoutSettings
