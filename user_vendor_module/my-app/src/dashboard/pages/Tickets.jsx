import React, { useState, useEffect } from 'react'
import '../css/pages/tickets.css'

const Tickets = ({ onNavigate }) => {
  const [tickets, setTickets] = useState([])
  const [filteredTickets, setFilteredTickets] = useState([])
  const [statusFilter, setStatusFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [selectedTicket, setSelectedTicket] = useState(null)

  useEffect(() => {
    loadTickets()
  }, [])

  useEffect(() => {
    filterTickets()
  }, [tickets, statusFilter, priorityFilter, startDate, endDate, searchQuery])

  const loadTickets = () => {
    const stored = localStorage.getItem('supportTickets_v1')
    const loadedTickets = stored ? JSON.parse(stored) : []
    setTickets(loadedTickets)
  }

  const filterTickets = () => {
    let filtered = [...tickets]

    if (statusFilter == 'all') {
      filtered = filtered.filter(t => t.status === statusFilter)
    }

    if (priorityFilter == 'all') {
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

  const closeTicket = (id) => {
    const updated = tickets.map(t => 
      t.id === id ? {...t, status: 'Closed', updatedAt: new Date().toISOString()} : t
    )
    setTickets(updated)
    localStorage.setItem('supportTickets_v1', JSON.stringify(updated))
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
          onClick={() => onNavigate && onNavigate('raise-ticket')} 
          className="btn btn-primary"
        >
          <i className="fas fa-plus"></i> Raise Ticket
        </button>
      </div>

      <div className="card tickets-filter-card">
        <div className="card-body">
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
            
            <div className="tickets-filter-actions">
              <button className="btn btn-outline tickets-filter-clear-btn" onClick={clearFilters}>
                <i className="fas fa-times"></i> Clear
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="tickets-results-info">
            <span className="tickets-results-count">{filteredTickets.length} ticket{filteredTickets.length !== 1 ? 's' : ''}</span>
            <span className="tickets-active-filters">{activeFiltersDisplay()}</span>
          </div>
        </div>
        <div className="card-body">
          {filteredTickets.length === 0 ? (
            <p>No tickets found matching your filters.</p>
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
                    <tr key={ticket.id}>
                      <td>{ticket.title}</td>
                      <td>{ticket.priority}</td>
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
                          <button className="btn btn-danger btn-sm tickets-close-btn" onClick={() => closeTicket(ticket.id)}>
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
    </div>
  )
}

export default Tickets

