import { useState } from 'react'
import '../css/pages/event-ledger.css'

const EventLedger = () => {
  const [credits] = useState([
    { id: 1, description: 'Event Payment', amount: 5000.00, date: '2025-11-15' },
    { id: 2, description: 'Additional Services', amount: 1200.00, date: '2025-11-15' }
  ])
  const [debits] = useState([
    { id: 1, description: 'Photography Equipment Rental', amount: 350.00, date: '2025-11-14' },
    { id: 2, description: 'Assistant Fee', amount: 250.00, date: '2025-11-14' },
    { id: 3, description: 'Travel Expenses', amount: 180.00, date: '2025-11-14' }
  ])

  const calculateTotal = (items) => {
    return items.reduce((sum, item) => sum + item.amount, 0)
  }

  const creditsTotal = calculateTotal(credits)
  const debitsTotal = calculateTotal(debits)
  const profit = creditsTotal - debitsTotal

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD'}).format(value)
  }

  return (
    <div className="dashboard-content">
      <div className="event-ledger-header">
        <div>
          <h1>Event Ledger</h1>
          <p>Ledger details for this event. Showing credits, debits and profit for the selected booking.</p>
          <div className="booking-id">Booking ID#12345</div>
        </div>
      </div>

      {/* Client & Event Summary */}
      <div className="card event-summary-card">
        <div className="event-summary-client">
          <div className="event-summary-avatar">
            <img src="https://randomuser.me/api/portraits/women/65.jpg" alt="Client" />
          </div>
          <div className="event-summary-info">
            <div className="client-name">Jane Doe</div>
            <div className="client-detail">jane.doe@example.com</div>
            <div className="client-detail">+1 234-567-890</div>
          </div>
        </div>

        <div className="event-summary-details">
          <div className="event-summary-item">
            <div className="event-summary-label">Event</div>
            <div className="event-summary-value">Wedding Photography</div>
          </div>
          <div className="event-summary-item">
            <div className="event-summary-label">Date & Time</div>
            <div className="event-summary-value muted">2025-11-15 • 14:00 - 18:00</div>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="event-ledger-summary-grid">
        <div className="event-ledger-summary-card">
          <div className="event-ledger-summary-icon">
            <i className="fas fa-wallet"></i>
          </div>
          <div className="event-ledger-summary-content">
            <div className="event-ledger-summary-label">Total Assets</div>
            <div className="event-ledger-summary-value">{formatCurrency(128750)}</div>
            <div className="event-ledger-summary-trend up">
              <i className="fas fa-arrow-up"></i>
              <span>15.4% vs last month</span>
            </div>
          </div>
        </div>

        <div className="event-ledger-summary-card">
          <div className="event-ledger-summary-icon">
            <i className="fas fa-receipt"></i>
          </div>
          <div className="event-ledger-summary-content">
            <div className="event-ledger-summary-label">Total Liabilities</div>
            <div className="event-ledger-summary-value">{formatCurrency(32480)}</div>
            <div className="event-ledger-summary-trend down">
              <i className="fas fa-arrow-down"></i>
              <span>8.2% vs last month</span>
            </div>
          </div>
        </div>

        <div className="event-ledger-summary-card">
          <div className="event-ledger-summary-icon">
            <i className="fas fa-chart-line"></i>
          </div>
          <div className="event-ledger-summary-content">
            <div className="event-ledger-summary-label">Net Worth</div>
            <div className="event-ledger-summary-value">{formatCurrency(96270)}</div>
            <div className="event-ledger-summary-trend up">
              <i className="fas fa-arrow-up"></i>
              <span>12.8% vs last month</span>
            </div>
          </div>
        </div>
      </div>

      {/* Entries Section */}
      <div className="card event-ledger-entries-card">
        <div className="event-ledger-entries-header">
          <div className="event-ledger-entries-title">
            <i className="fas fa-book-open"></i>
            <h3>Entries</h3>
          </div>
          <div className="event-ledger-entries-actions">
            <button className="btn btn-outline">
              <i className="fas fa-download"></i> Export Credits
            </button>
            <button className="btn btn-outline">
              <i className="fas fa-download"></i> Export Debits
            </button>
          </div>
        </div>

        <div className="event-ledger-entries-content">
          {/* Credits Section */}
          <div className="event-ledger-section">
            <div className="event-ledger-section-header">
              <i className="fas fa-arrow-up up"></i>
              <h4>Credits</h4>
            </div>

            <div className="event-ledger-list-container">
              <div className="event-ledger-list-label">Credits List</div>
              <div className="event-ledger-list">
                {credits.map((credit) => (
                  <div key={credit.id} className="event-ledger-list-item">
                    <div className="event-ledger-list-item-row">
                      <span className="event-ledger-list-item-title">{credit.description}</span>
                      <span className="event-ledger-list-item-amount positive">{formatCurrency(credit.amount)}</span>
                    </div>
                    <div className="event-ledger-list-item-date">{credit.date}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="event-ledger-total">
              <div className="event-ledger-total-label">Total Credits</div>
              <div className="event-ledger-total-value">{formatCurrency(creditsTotal)}</div>
            </div>
          </div>

          {/* Debits Section */}
          <div className="event-ledger-section">
            <div className="event-ledger-section-header">
              <i className="fas fa-arrow-down down"></i>
              <h4>Debits</h4>
            </div>

            <div className="event-ledger-list-container">
              <div className="event-ledger-list-label">Debits List</div>
              <div className="event-ledger-list">
                {debits.map((debit) => (
                  <div key={debit.id} className="event-ledger-list-item">
                    <div className="event-ledger-list-item-row">
                      <span className="event-ledger-list-item-title">{debit.description}</span>
                      <span className="event-ledger-list-item-amount negative">-{formatCurrency(debit.amount)}</span>
                    </div>
                    <div className="event-ledger-list-item-date">{debit.date}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="event-ledger-total">
              <div className="event-ledger-total-label">Total Debits</div>
              <div className="event-ledger-total-value">{formatCurrency(debitsTotal)}</div>
            </div>
          </div>
        </div>

        {/* Profit Summary */}
        <div className="event-ledger-profit">
          <div className="event-ledger-profit-card">
            <div className="event-ledger-profit-header">
              <div>
                <div className="event-ledger-profit-label">Profit (Credits − Debits)</div>
                <div className={`event-ledger-profit-value ${profit >= 0 ? 'positive' : 'negative'}`}>{formatCurrency(profit)}</div>
              </div>
              <div>
                <button className="btn btn-primary">
                  <i className="fas fa-file-export"></i> Export Summary
                </button>
              </div>
            </div>
            <div className="event-ledger-profit-note">This is calculated from visible Credits and Debits after filters are applied.</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EventLedger
