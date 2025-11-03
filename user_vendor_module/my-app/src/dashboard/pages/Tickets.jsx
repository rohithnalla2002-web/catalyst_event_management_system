import React, { useState, useEffect } from 'react'
import '../css/pages/tickets.css'
import { usePopup } from '../../utils/popup'

const Tickets = ({ onNavigate }) => {
  const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";
  const [tickets, setTickets] = useState([])
  const [filteredTickets, setFilteredTickets] = useState([])
  const [statusFilter, setStatusFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [selectedTicket, setSelectedTicket] = useState(null)
  const [showRaiseTicketModal, setShowRaiseTicketModal] = useState(false)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'Normal',
    email: '',
    attachment: null
  })
  const { showError, showSuccess, showWarning } = usePopup()

  useEffect(() => {
    loadTickets()
  }, [])

  useEffect(() => {
    filterTickets()
  }, [tickets, statusFilter, priorityFilter, startDate, endDate, searchQuery])

  const loadTickets = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem('token')
      if (!token) {
        setLoading(false)
        return
      }

      const response = await fetch(`${API_BASE}/tickets`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      if (response.ok) {
        const data = await response.json()
        setTickets(data.tickets || [])
      } else {
        console.error('Failed to fetch tickets')
      }
    } catch (error) {
      console.error('Error fetching tickets:', error)
    } finally {
      setLoading(false)
    }
  }

  const filterTickets = () => {
    let filtered = [...tickets]

    if (statusFilter !== 'all') {
      filtered = filtered.filter(t => t.status === statusFilter)
    }

    if (priorityFilter !== 'all') {
      filtered = filtered.filter(t => t.priority === priorityFilter)
    }

    if (startDate) {
      filtered = filtered.filter(t => new Date(t.createdAt) >= new Date(startDate))
    }

    if (endDate) {
      filtered = filtered.filter(t => new Date(t.createdAt) <= new Date(endDate))
    }

    if (searchQuery) {
      filtered = filtered.filter(t => 
        t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (t.description || '').toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    setFilteredTickets(filtered)
  }

  const closeTicket = async (id) => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        showWarning('Please login to close tickets', 'Login Required')
        return
      }

      const response = await fetch(`${API_BASE}/tickets/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status: 'Closed' })
      })

      if (response.ok) {
        const data = await response.json()
        setTickets(tickets.map(t => t._id === id ? data.ticket : t))
        showSuccess('Ticket closed successfully')
      } else {
        const errorData = await response.json()
        showError(errorData.message || 'Failed to close ticket')
      }
    } catch (error) {
      console.error('Error closing ticket:', error)
      showError('Error closing ticket')
    }
  }

  const handleRaiseTicket = () => {
    setShowRaiseTicketModal(true)
  }

  const handleRaiseTicketSubmit = async (e) => {
    e.preventDefault()
    if (!formData.title || !formData.description) {
      showWarning('Please fill in title and description', 'Validation Required')
      return
    }

    try {
      setSubmitting(true)
      const token = localStorage.getItem('token')
      if (!token) {
        showWarning('Please login to raise a ticket', 'Login Required')
        return
      }

      const response = await fetch(`${API_BASE}/tickets`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
          priority: formData.priority,
          email: formData.email,
          attachment: formData.attachment
        })
      })

      if (response.ok) {
        const data = await response.json()
        setTickets([data.ticket, ...tickets])
        setFormData({
          title: '',
          description: '',
          priority: 'Normal',
          email: '',
          attachment: null
        })
        setShowRaiseTicketModal(false)
        showSuccess('Ticket raised successfully')
      } else {
        const errorData = await response.json()
        showError(errorData.message || 'Failed to raise ticket')
      }
    } catch (error) {
      console.error('Error raising ticket:', error)
      showError('Error raising ticket')
    } finally {
      setSubmitting(false)
    }
  }

  const clearFilters = () => {
    setStatusFilter('all')
    setPriorityFilter('all')
    setStartDate('')
    setEndDate('')
    setSearchQuery('')
  }

  const viewTicket = (ticket) => {
    setSelectedTicket(ticket)
    setShowModal(true)
  }

  const activeFiltersDisplay = () => {
    const filters = []
    if (statusFilter !== 'all') filters.push(`Status: ${statusFilter}`)
    if (priorityFilter !== 'all') filters.push(`Priority: ${priorityFilter}`)
    if (startDate || endDate) {
      const dateRange = []
      if (startDate) dateRange.push(`From ${startDate}`)
      if (endDate) dateRange.push(`To ${endDate}`)
      filters.push(dateRange.join(' '))
    }
    if (searchQuery) filters.push(`Search: ${searchQuery}`)

    if (filters.length === 0) return 'No active filters'

    return filters.map((f, i) => (
      <span key={i} className="tickets-filter-tag">
        {f}
      </span>
    ))
  }

  return (
    <div className="dashboard-content">
      <div className="content-header">
        <div>
          <h1>Support Tickets</h1>
        </div>
        <button 
          onClick={handleRaiseTicket} 
          className="btn btn-primary"
        >
          <i className="fas fa-plus"></i> Raise Ticket
        </button>
      </div>

      <div className="card tickets-filter-card">
        <div className="card-body" style={{ padding: 0 }}>
          <div className="tickets-filters-container">
            <div className="tickets-filter-group">
              <label className="tickets-filter-label">Status</label>
              <select className="tickets-filter-control" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="all">All Status</option>
                <option value="Open">Open</option>
                <option value="Closed">Closed</option>
              </select>
            </div>
            
            <div className="tickets-filter-group">
              <label className="tickets-filter-label">Priority</label>
              <select className="tickets-filter-control" value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
                <option value="all">All Priority</option>
                <option value="High">High</option>
                <option value="Normal">Normal</option>
                <option value="Low">Low</option>
              </select>
            </div>
            
            <div className="tickets-filter-group">
              <label className="tickets-filter-label">Date Range</label>
              <div className="tickets-date-inputs">
                <input type="date" className="form-control" value={startDate} onChange={(e) => setStartDate(e.target.value)} placeholder="Start Date" />
                <input type="date" className="form-control" value={endDate} onChange={(e) => setEndDate(e.target.value)} placeholder="End Date" />
              </div>
            </div>

            <div className="tickets-filter-group">
              <label className="tickets-filter-label">Search</label>
              <input 
                type="text" 
                className="form-control tickets-filter-control" 
                value={searchQuery} 
                onChange={(e) => setSearchQuery(e.target.value)} 
                placeholder="Search tickets..."
              />
            </div>
            
            <div className="tickets-filter-actions">
              <button className="btn btn-outline tickets-filter-clear-btn" onClick={clearFilters}>
                <i className="fas fa-times"></i> Clear
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="card tickets-results-card">
        <div className="card-header" style={{ padding: 0 }}>
          <div className="tickets-results-info">
            <span className="tickets-results-count">{filteredTickets.length} ticket{filteredTickets.length !== 1 ? 's' : ''}</span>
            <span className="tickets-active-filters">{activeFiltersDisplay()}</span>
          </div>
        </div>
        <div className="card-body">
          {loading ? (
            <div className="tickets-loading">
              <div>Loading tickets...</div>
            </div>
          ) : filteredTickets.length === 0 ? (
            <div className="tickets-empty-state">
              <p>No tickets found matching your filters.</p>
            </div>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Priority</th>
                    <th>Contact</th>
                    <th>Status</th>
                    <th>Created</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTickets.map(ticket => (
                    <tr key={ticket._id}>
                      <td>{ticket.title}</td>
                      <td>
                        <span className={`priority-badge ${ticket.priority.toLowerCase()}`}>
                          {ticket.priority}
                        </span>
                      </td>
                      <td>{ticket.email || '-'}</td>
                      <td>
                        <span className={`status-badge ${ticket.status === 'Open' ? 'pending' : 'completed'}`}>
                          {ticket.status}
                        </span>
                      </td>
                      <td>{new Date(ticket.createdAt).toLocaleString()}</td>
                      <td className="tickets-actions-cell">
                        <button className="btn btn-outline btn-sm tickets-view-btn" onClick={() => viewTicket(ticket)}>
                          View
                        </button>
                        {ticket.status === 'Open' && (
                          <button className="btn btn-danger btn-sm tickets-close-btn" onClick={() => closeTicket(ticket._id)}>
                            Close
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {showModal && selectedTicket && (
        <div className="tickets-modal">
          <div className="tickets-modal-content card" role="dialog">
            <div className="tickets-modal-header card-header">
              <h2 className="card-title">Ticket Details</h2>
              <button className="modal-close-btn" onClick={() => setShowModal(false)}>&times;</button>
            </div>
            <div className="tickets-modal-body">
              <p><strong>Priority:</strong> {selectedTicket.priority}</p>
              <p><strong>Contact:</strong> {selectedTicket.email || '-'}</p>
              <p><strong>Status:</strong> {selectedTicket.status}</p>
              <p><strong>Description:</strong></p>
              <p>{selectedTicket.description || '—'}</p>
              {selectedTicket.attachment && (
                <p><strong>Attachment:</strong> {selectedTicket.attachment}</p>
              )}
              <p className="tickets-small-text">Created: {new Date(selectedTicket.createdAt).toLocaleString()}</p>
            </div>
            <div className="tickets-modal-footer card-actions">
              <button className="btn btn-secondary tickets-modal-close-footer-btn" onClick={() => setShowModal(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Raise Ticket Modal */}
      {showRaiseTicketModal && (
        <div className="tickets-modal" onClick={() => setShowRaiseTicketModal(false)}>
          <div className="tickets-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="tickets-modal-header">
              <h2>Raise Support Ticket</h2>
              <button className="modal-close-btn" onClick={() => setShowRaiseTicketModal(false)}>&times;</button>
            </div>
            <div className="tickets-modal-body">
              <form onSubmit={handleRaiseTicketSubmit}>
                <div className="form-group">
                  <label htmlFor="ticket-title">
                    Issue Title <span style={{ color: '#ef4444' }}>*</span>
                  </label>
                  <input
                    id="ticket-title"
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Brief summary of the issue"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="ticket-description">
                    Description <span style={{ color: '#ef4444' }}>*</span>
                  </label>
                  <textarea
                    id="ticket-description"
                    rows="6"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Describe the issue in detail"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="ticket-priority">
                    Priority
                  </label>
                  <select
                    id="ticket-priority"
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                  >
                    <option value="Low">Low</option>
                    <option value="Normal">Normal</option>
                    <option value="High">High</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="ticket-email">
                    Contact Email
                  </label>
                  <input
                    id="ticket-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your@email.com"
                  />
                </div>

                <div className="tickets-modal-footer">
                  <button 
                    type="button"
                    className="tickets-modal-close-footer-btn" 
                    onClick={() => {
                      setShowRaiseTicketModal(false)
                      setFormData({
                        title: '',
                        description: '',
                        priority: 'Normal',
                        email: '',
                        attachment: null
                      })
                    }}
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="btn-primary"
                    disabled={submitting}
                  >
                    <i className="fas fa-paper-plane"></i>
                    {submitting ? 'Submitting...' : 'Raise Ticket'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Tickets

