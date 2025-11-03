import { useState } from 'react'
import '../css/pages/subscription.css'
import { usePopup } from '../../utils/popup'

const Subscription = () => {
  const [showModal, setShowModal] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState('')
  const { showSuccess } = usePopup()

  const plans = [
    {
      name: 'Basic',
      price: 29,
      description: 'Perfect for getting started',
      features: [
        { text: '5 Service Listings', available: true },
        { text: 'Basic Analytics', available: true },
        { text: '20 Calendar Slots', available: true },
        { text: 'Email Support', available: true },
        { text: 'Priority Search Listing', available: false },
        { text: 'Chatbot Support', available: false }
      ],
      buttonClass: 'btn-outline'
    },
    {
      name: 'Standard',
      price: 49,
      description: 'Ideal for growing businesses',
      features: [
        { text: '15 Service Listings', available: true },
        { text: 'Advanced Analytics', available: true },
        { text: '50 Calendar Slots', available: true },
        { text: 'Priority Email Support', available: true },
        { text: 'Priority Search Listing', available: true },
        { text: 'Chatbot Support', available: false }
      ],
      buttonClass: 'btn-outline-primary',
      popular: true
    },
    {
      name: 'Premium',
      price: 99,
      description: 'For established businesses',
      features: [
        { text: 'Unlimited Service Listings', available: true },
        { text: 'Premium Analytics', available: true },
        { text: 'Unlimited Calendar Slots', available: true },
        { text: '24/7 Phone Support', available: true },
        { text: 'Top Search Priority', available: true },
        { text: 'AI Chatbot Support', available: true }
      ],
      buttonClass: 'btn-outline'
    }
  ]

  const handleSubscribe = (planName) => {
    setSelectedPlan(planName)
    setShowModal(true)
  }

  return (
    <div className="dashboard-content">
      <div className="subscription-header">
        <h1>Choose Your Perfect Plan</h1>
        <p>Unlock premium features to grow your business and provide better service to your clients</p>
      </div>

      {/* Current Subscription Status */}
      <div className="card current-subscription-card">
        <div className="current-subscription-content">
          <div>
            <h2>Current Subscription</h2>
            <div className="current-subscription-info">
              <div>
                <p className="current-subscription-info-item">Plan Type</p>
                <p className="current-subscription-info-value plan">Standard</p>
              </div>
              <div>
                <p className="current-subscription-info-item">Status</p>
                <p className="current-subscription-info-value status">Active</p>
              </div>
              <div>
                <p className="current-subscription-info-item">Next Billing Date</p>
                <p className="current-subscription-info-value">November 23, 2025</p>
              </div>
            </div>
            <div className="current-subscription-benefits">
              <h3>Your Plan Benefits</h3>
              <ul className="benefits-grid">
                <li>
                  <i className="fas fa-check"></i>
                  <span>15 Service Listings</span>
                </li>
                <li>
                  <i className="fas fa-check"></i>
                  <span>Advanced Analytics</span>
                </li>
                <li>
                  <i className="fas fa-check"></i>
                  <span>50 Calendar Slots</span>
                </li>
                <li>
                  <i className="fas fa-check"></i>
                  <span>Priority Search Listing</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="current-subscription-payment">
            <p className="current-subscription-payment-label">Monthly Payment</p>
            <p className="current-subscription-payment-value">$59</p>
            <button className="btn btn-outline" style={{ marginTop: '1rem', display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '10px 20px', borderRadius: '4px' }}>Upgrade Plan</button>
          </div>
        </div>
      </div>

      {/* Plan Cards */}
      <div className="plan-cards">
        {plans.map((plan, idx) => (
          <div 
            key={idx} 
            className={`plan-card ${plan.popular ? 'popular' : ''}`}
          >
            <div className="plan-name">{plan.name}</div>
            <div className="plan-price">
              ${plan.price}<small>/month</small>
            </div>
            <p className="plan-description">{plan.description}</p>
            <ul className="plan-features">
              {plan.features.map((feature, i) => (
                <li key={i}>
                  <i className={`fas ${feature.available ? 'fa-check' : 'fa-times'}`}></i>
                  <span>{feature.text}</span>
                </li>
              ))}
            </ul>
            <button 
              className={`subscribe-btn ${plan.buttonClass}`}
              onClick={() => handleSubscribe(plan.name)}
            >
              {plan.name === 'Basic' && 'Get Started'}
              {plan.name === 'Standard' && 'Subscribe Now'}
              {plan.name === 'Premium' && 'Go Premium'}
            </button>
          </div>
        ))}
      </div>

      {/* Features Comparison */}
      <div className="features-comparison">
        <h2>Features Comparison</h2>
        <table className="comparison-table">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Basic</th>
              <th>Standard</th>
              <th>Premium</th>
            </tr>
          </thead>
          <tbody>
            {[
              { feature: 'Service Listings', basic: '5', standard: '15', premium: 'Unlimited' },
              { feature: 'Calendar Slots', basic: '20', standard: '50', premium: 'Unlimited' },
              { feature: 'Analytics', basic: 'Basic', standard: 'Advanced', premium: 'Premium' },
              { feature: 'Search Priority', basic: false, standard: true, premium: true },
              { feature: 'Support', basic: 'Email', standard: 'Priority Email', premium: '24/7 Phone' },
              { feature: 'Chatbot Support', basic: false, standard: false, premium: true },
              { feature: 'Custom Branding', basic: false, standard: true, premium: true },
              { feature: 'Booking Reports', basic: 'Basic', standard: 'Detailed', premium: 'Advanced' }
            ].map((row, idx) => (
              <tr key={idx}>
                <td>{row.feature}</td>
                <td>
                  {typeof row.basic === 'boolean' ? <i className={`fas fa-${row.basic ? 'check' : 'times'}`}></i> : row.basic}
                </td>
                <td>
                  {typeof row.standard === 'boolean' ? <i className={`fas fa-${row.standard ? 'check' : 'times'}`}></i> : row.standard}
                </td>
                <td>
                  {typeof row.premium === 'boolean' ? <i className={`fas fa-${row.premium ? 'check' : 'times'}`}></i> : row.premium}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Subscribe Modal */}
      {showModal && (
        <div className="subscription-modal" onClick={() => setShowModal(false)}>
          <div className="subscription-modal-content card" onClick={(e) => e.stopPropagation()}>
            <div className="subscription-modal-header">
              <h2>Confirm Subscription</h2>
              <button className="subscription-modal-close" onClick={() => setShowModal(false)}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="subscription-modal-body">
              <p>You are about to subscribe to the <strong>{selectedPlan}</strong> plan.</p>
              <form id="subscriptionForm">
                <div className="subscription-form-group">
                  <label className="subscription-form-label">Card Number</label>
                  <input type="text" className="subscription-form-control" placeholder="1234 5678 9012 3456" required />
                </div>
                <div className="subscription-form-row">
                  <div className="subscription-form-group">
                    <label className="subscription-form-label">Expiry Date</label>
                    <input type="text" className="subscription-form-control" placeholder="MM/YY" required />
                  </div>
                  <div className="subscription-form-group">
                    <label className="subscription-form-label">CVV</label>
                    <input type="text" className="subscription-form-control" placeholder="123" required />
                  </div>
                </div>
              </form>
            </div>
            <div className="subscription-modal-footer">
              <button className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => { showSuccess('Subscription successful'); setShowModal(false); }}>Confirm Subscription</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Subscription
