import { useState } from 'react'
import '../css/pages/general-ledger.css'

const GeneralLedger = () => {
  const [serviceFilter, setServiceFilter] = useState('all')
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')

  const credits = [
    { id: 1, date: '2023-11-15', description: 'Wedding Photography Payment', amount: 5000, service: 'Photography' },
    { id: 2, date: '2023-11-10', description: 'Event Catering Payment', amount: 3000, service: 'Catering' },
    { id: 3, date: '2023-11-05', description: 'Venue Decoration Payment', amount: 2000, service: 'Decoration' }
  ]

  const debits = [
    { id: 1, date: '2023-11-12', description: 'Equipment Purchase', amount: 1200, service: 'Equipment' },
    { id: 2, date: '2023-11-08', description: 'Office Rent', amount: 800, service: 'Rent' },
    { id: 3, date: '2023-11-03', description: 'Marketing Campaign', amount: 500, service: 'Marketing' }
  ]

  const totalCredits = credits.reduce((sum, item) => sum + item.amount, 0)
  const totalDebits = debits.reduce((sum, item) => sum + item.amount, 0)
  const profit = totalCredits - totalDebits

  const summaryCards = [
    { icon: 'fa-wallet', label: 'Total Assets', value: '$128,750.00', trend: '+15.4% vs last month', trendType: 'up' },
    { icon: 'fa-receipt', label: 'Total Liabilities', value: '$32,480.00', trend: '−8.2% vs last month', trendType: 'down' },
    { icon: 'fa-chart-line', label: 'Net Worth', value: '$96,270.00', trend: '+12.8% vs last month', trendType: 'up' }
  ]

  return (
    <div className="dashboard-content">
      <div className="ledger-header-flex">
        <div className="ledger-header-left">
          <h1>General Ledger</h1>
          <p>Track and manage your financial records and accounts</p>
        </div>
      </div>

      {/* Summary Cards Section */}
      <div className="ledger-summary-grid">
        {summaryCards.map((card, idx) => (
          <div key={idx} className="ledger-summary-card">
            <div className="ledger-summary-icon">
              <i className={`fas ${card.icon}`}></i>
            </div>
            <div className="ledger-summary-content">
              <div className="ledger-summary-label">{card.label}</div>
              <div className="ledger-summary-value">{card.value}</div>
              <div className={`ledger-summary-trend trend-${card.trendType}`}>
                <i className={`fas fa-arrow-${card.trendType === 'up' ? 'up' : 'down'}`}></i> {card.trend}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Combined Entries Section */}
      <div className="ledger-card">
        <div className="ledger-card-header">
          <div className="ledger-card-header-left">
            <i className="fas fa-book-open ledger-card-header-icon"></i>
            <h3 className="ledger-card-header-title">Entries</h3>
          </div>

          <div className="ledger-card-header-actions">
            <select className="ledger-filter-select" value={serviceFilter} onChange={(e) => setServiceFilter(e.target.value)}>
              <option value="all">All Services</option>
              <option value="Photography">Photography</option>
              <option value="Catering">Catering</option>
              <option value="Decoration">Decoration</option>
            </select>

            <input type="date" className="ledger-filter-select" value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
            <input type="date" className="ledger-filter-select" value={toDate} onChange={(e) => setToDate(e.target.value)} />

            <button className="ledger-action-btn">
              <i className="fas fa-download"></i> Export Credits
            </button>
            <button className="ledger-action-btn">
              <i className="fas fa-download"></i> Export Debits
            </button>
          </div>
        </div>

        <div className="ledger-entries-grid">
          {/* Credits Section */}
          <div>
            <div className="ledger-section-header">
              <i className="fas fa-arrow-up"></i>
              <h4>Credits</h4>
            </div>

            <div className="ledger-list-card">
              <div className="ledger-list-title">Credits List</div>
              <div className="ledger-items-container">
                {credits.map((credit) => (
                  <div key={credit.id} className="ledger-entry-card">
                    <div className="ledger-entry-header">
                      <div className="ledger-entry-date">{new Date(credit.date).toLocaleDateString()}</div>
                      <div className="ledger-entry-amount credit">${credit.amount.toLocaleString()}</div>
                    </div>
                    <div className="ledger-entry-description">{credit.description}</div>
                    <div className="ledger-entry-service">{credit.service}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="ledger-total-row">
              <div>Total Credits</div>
              <div className="ledger-total-value">${totalCredits.toLocaleString()}.00</div>
            </div>
          </div>

          {/* Debits Section */}
          <div>
            <div className="ledger-section-header">
              <i className="fas fa-arrow-down"></i>
              <h4>Debits</h4>
            </div>

            <div className="ledger-list-card">
              <div className="ledger-list-title">Debits List</div>
              <div className="ledger-items-container">
                {debits.map((debit) => (
                  <div key={debit.id} className="ledger-entry-card">
                    <div className="ledger-entry-header">
                      <div className="ledger-entry-date">{new Date(debit.date).toLocaleDateString()}</div>
                      <div className="ledger-entry-amount debit">${debit.amount.toLocaleString()}</div>
                    </div>
                    <div className="ledger-entry-description">{debit.description}</div>
                    <div className="ledger-entry-service">{debit.service}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="ledger-total-row">
              <div>Total Debits</div>
              <div className="ledger-total-value">${totalDebits.toLocaleString()}.00</div>
            </div>
          </div>
        </div>

        {/* Profit summary */}
        <div className="ledger-profit-container">
          <div className="ledger-profit-summary">
            <div className="ledger-profit-header">
              <div>
                <div className="ledger-profit-label">Profit (Credits − Debits)</div>
                <div className="ledger-profit-value">${profit.toLocaleString()}.00</div>
              </div>
              <div>
                <button className="ledger-action-btn btn-primary">
                  <i className="fas fa-file-export"></i> Export Summary
                </button>
              </div>
            </div>
            <div className="ledger-profit-note">
              This is calculated from visible Credits and Debits after filters are applied.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GeneralLedger
