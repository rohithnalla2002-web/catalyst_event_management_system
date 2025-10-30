import { useState, useEffect } from 'react'
import '../css/pages/general-ledger.css'
import { formatINR } from '../../utils/currency'

const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";

const GeneralLedger = () => {
  const [serviceFilter, setServiceFilter] = useState('all')
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')
  const [credits, setCredits] = useState([])
  const [debits, setDebits] = useState([])
  const [loading, setLoading] = useState(true)
  const [summary, setSummary] = useState({
    totalRevenue: 0,
    totalExpenditure: 0,
    netProfit: 0,
    revenueTrend: '0%',
    expenditureTrend: '0%',
    profitTrend: '0%'
  })
  const [availableServices, setAvailableServices] = useState([])

  useEffect(() => {
    fetchGeneralLedger()
    fetchServices()
  }, [serviceFilter, fromDate, toDate])

  const fetchServices = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) return
      
      const res = await fetch(`${API_BASE}/vendor-services/mine`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      
      if (res.ok) {
        const data = await res.json()
        const services = data.services || []
        // Extract unique service names for filter
        const serviceNames = [...new Set(services.map(s => s.name).filter(Boolean))]
        setAvailableServices(serviceNames)
      }
    } catch (e) {
      console.error('Error fetching services:', e)
    }
  }

  const fetchGeneralLedger = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem('token')
      if (!token) {
        console.error('No token found')
        setLoading(false)
        return
      }

      // Build query parameters
      const params = new URLSearchParams()
      if (serviceFilter && serviceFilter !== 'all') {
        params.append('serviceFilter', serviceFilter)
      }
      if (fromDate) {
        params.append('fromDate', fromDate)
      }
      if (toDate) {
        params.append('toDate', toDate)
      }

      const url = `${API_BASE}/vendor/general-ledger${params.toString() ? '?' + params.toString() : ''}`
      
      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` }
      })

      if (!res.ok) {
        throw new Error('Failed to fetch general ledger data')
      }

      const data = await res.json()
      
      setCredits(data.credits || [])
      setDebits(data.debits || [])
      
      if (data.summary) {
        setSummary(data.summary)
      }
    } catch (e) {
      console.error('Error fetching general ledger:', e)
      setCredits([])
      setDebits([])
    } finally {
      setLoading(false)
    }
  }

  const totalCredits = credits.reduce((sum, item) => sum + (item.amount || 0), 0)
  const totalDebits = debits.reduce((sum, item) => sum + (item.amount || 0), 0)
  const profit = totalCredits - totalDebits

  const summaryCards = [
    { 
      icon: 'fa-wallet', 
      label: 'Total revenue', 
      value: formatINR(summary.totalRevenue), 
      trend: `${summary.revenueTrend} vs last month`, 
      trendType: summary.revenueTrend.startsWith('+') ? 'up' : 'down' 
    },
    { 
      icon: 'fa-receipt', 
      label: 'Total expenditure', 
      value: formatINR(summary.totalExpenditure), 
      trend: `${summary.expenditureTrend} vs last month`, 
      trendType: summary.expenditureTrend.startsWith('-') || summary.expenditureTrend === '0%' ? 'down' : 'up' 
    },
    { 
      icon: 'fa-chart-line', 
      label: 'Net profit', 
      value: formatINR(summary.netProfit), 
      trend: `${summary.profitTrend} vs last month`, 
      trendType: summary.profitTrend.startsWith('+') ? 'up' : 'down' 
    }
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
              {availableServices.map(service => (
                <option key={service} value={service}>{service}</option>
              ))}
              {/* Include expense categories as service options */}
              <option value="Supplies">Supplies</option>
              <option value="Equipment">Equipment</option>
              <option value="Utilities">Utilities</option>
              <option value="Rent">Rent</option>
              <option value="Salaries">Salaries</option>
              <option value="Marketing">Marketing</option>
              <option value="Others">Others</option>
            </select>

            <input 
              type="date" 
              className="ledger-filter-select" 
              value={fromDate} 
              onChange={(e) => setFromDate(e.target.value)}
              placeholder="From Date"
            />
            <input 
              type="date" 
              className="ledger-filter-select" 
              value={toDate} 
              onChange={(e) => setToDate(e.target.value)}
              placeholder="To Date"
            />

            <button className="ledger-action-btn" onClick={() => {
              // Export credits functionality (can be implemented later)
              console.log('Export credits')
            }}>
              <i className="fas fa-download"></i> Export Credits
            </button>
            <button className="ledger-action-btn" onClick={() => {
              // Export debits functionality (can be implemented later)
              console.log('Export debits')
            }}>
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
              {loading ? (
                <div style={{ padding: '20px', textAlign: 'center' }}>Loading...</div>
              ) : credits.length === 0 ? (
                <div style={{ padding: '20px', textAlign: 'center', color: '#999' }}>No credits found</div>
              ) : (
              <div className="ledger-items-container">
                {credits.map((credit) => (
                  <div key={credit.id} className="ledger-entry-card">
                    <div className="ledger-entry-header">
                      <div className="ledger-entry-date">{new Date(credit.date).toLocaleDateString()}</div>
                        <div className="ledger-entry-amount credit">{formatINR(credit.amount)}</div>
                    </div>
                    <div className="ledger-entry-description">{credit.description}</div>
                    <div className="ledger-entry-service">{credit.service}</div>
                  </div>
                ))}
              </div>
              )}
            </div>

            <div className="ledger-total-row">
              <div>Total Credits</div>
              <div className="ledger-total-value">{formatINR(totalCredits)}</div>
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
              {loading ? (
                <div style={{ padding: '20px', textAlign: 'center' }}>Loading...</div>
              ) : debits.length === 0 ? (
                <div style={{ padding: '20px', textAlign: 'center', color: '#999' }}>No debits found</div>
              ) : (
              <div className="ledger-items-container">
                {debits.map((debit) => (
                  <div key={debit.id} className="ledger-entry-card">
                    <div className="ledger-entry-header">
                      <div className="ledger-entry-date">{new Date(debit.date).toLocaleDateString()}</div>
                        <div className="ledger-entry-amount debit">{formatINR(debit.amount)}</div>
                    </div>
                    <div className="ledger-entry-description">{debit.description}</div>
                    <div className="ledger-entry-service">{debit.service}</div>
                  </div>
                ))}
              </div>
              )}
            </div>

            <div className="ledger-total-row">
              <div>Total Debits</div>
              <div className="ledger-total-value">{formatINR(totalDebits)}</div>
            </div>
          </div>
        </div>

        {/* Profit summary */}
        <div className="ledger-profit-container">
          <div className="ledger-profit-summary">
            <div className="ledger-profit-header">
              <div>
                <div className="ledger-profit-label">Profit (Credits − Debits)</div>
                <div className="ledger-profit-value">{formatINR(profit)}</div>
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
