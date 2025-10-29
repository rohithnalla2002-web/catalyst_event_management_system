import { useState } from 'react'
import { useDashboard } from '../contexts/DashboardContext.jsx'
import '../css/pages/payout-settings.css'

const PayoutSettings = () => {
  const { payoutMethods, addPayoutMethod, removePayoutMethod } = useDashboard()
  const [formData, setFormData] = useState({
    type: 'Bank Account',
    label: '',
    details: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.label && formData.details) {
      addPayoutMethod({
        type: formData.type,
        label: formData.label,
        details: formData.details
      })
      setFormData({ type: 'Bank Account', label: '', details: '' })
      alert('Payout method added successfully')
    }
  }

  return (
    <div className="dashboard-content">
      <div className="payout-settings-header">
        <h1 className="payout-settings-title">Payout Settings</h1>
        <p className="payout-settings-description">
          Manage your payout methods. Add bank accounts, UPI IDs, PayPal or card transfers.  
          For demo this stores methods locally in the browser.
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

              <button type="submit" className="payout-settings-submit-btn">
                Add Method
              </button>
            </form>
          </div>

          {/* Existing Payout Methods */}
          <div className="card payout-settings-methods-card">
            <h3 className="payout-settings-methods-title">
              Current Payment Methods
            </h3>
            {payoutMethods.length > 0 ? (
              <div className="payout-settings-methods-list">
                {payoutMethods.map((method, idx) => (
                  <div key={idx} className="payout-settings-method-item">
                    <div className="payout-settings-method-info">
                      <div className="payout-settings-method-type">{method.type}</div>
                      <div className="payout-settings-method-label">{method.label}</div>
                      <div className="payout-settings-method-details">{method.details}</div>
                    </div>
                    <button
                      className="btn btn-outline payout-settings-remove-btn"
                      onClick={() => removePayoutMethod(idx)}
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
