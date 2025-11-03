import React, { useEffect, useState } from 'react';
import './dashboard/css/pages/tickets.css';
import './user-tickets.css';
import { usePopup } from './utils/popup';

const UserTickets = () => {
  const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:4000/api';
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({ title: '', category: 'General', priority: 'Normal', description: '' });
  const { showError, showSuccess } = usePopup();

  const fetchTickets = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_BASE}/tickets`, { headers: { Authorization: `Bearer ${token}` } });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to load tickets');
      setTickets(data.tickets || []);
    } catch (e) {
      console.error('Load tickets error:', e);
      setTickets([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTickets(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.description.trim()) return;
    try {
      setCreating(true);
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_BASE}/tickets`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          title: form.title,
          description: form.description,
          priority: form.priority,
          category: form.category
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to create ticket');
      showSuccess('Ticket created successfully!');
      setForm({ title: '', category: 'General', priority: 'Medium', description: '' });
      fetchTickets();
    } catch (e) {
      console.error('Create ticket error:', e);
      showError(e.message);
    } finally {
      setCreating(false);
    }
  };

  const statusBadge = (status) => {
    switch ((status || 'open').toLowerCase()) {
      case 'resolved': return 'confirmed';
      case 'in_progress': return 'pending';
      case 'open':
      default: return 'pending';
    }
  };

  return (
    <div className="tickets-page-container ut-page">
      <div className="tickets-header">
        <div className="tickets-header-left">
          <h1>Support Tickets</h1>
          <div className="tickets-subtitle">Create a ticket and track its status</div>
        </div>
      </div>

      {/* Create Ticket */}
      <div className="card tickets-create-card ut-card">
        <h2 className="tickets-section-title">New Ticket</h2>
        <form className="tickets-form" onSubmit={handleCreate}>
          <div className="tickets-form-grid">
            <div className="form-group">
              <label>Title</label>
              <input className="form-control" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Brief issue summary" required />
            </div>
            <div className="form-group">
              <label>Category</label>
              <select className="form-select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                <option>General</option>
                <option>Payments</option>
                <option>Booking</option>
                <option>Technical</option>
              </select>
            </div>
            <div className="form-group">
              <label>Priority</label>
              <select className="form-select" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
                <option>Low</option>
                <option>Normal</option>
                <option>High</option>
              </select>
            </div>
            <div className="form-group tickets-form-span-2">
              <label>Description</label>
              <textarea className="form-control" rows="4" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Describe your issue in detail" required />
            </div>
          </div>
          <div className="tickets-actions">
            <button type="submit" className="btn btn-primary ut-btn ut-btn--primary" disabled={creating}>{creating ? 'Submitting...' : 'Submit Ticket'}</button>
          </div>
        </form>
      </div>

      {/* List Tickets */}
      <div className="card tickets-list-card ut-card">
        <h2 className="tickets-section-title">Your Tickets</h2>
        {loading ? (
          <div style={{ padding: '16px', textAlign: 'center', color: '#6b7280' }}>Loading...</div>
        ) : tickets.length === 0 ? (
          <div className="tickets-empty ut-empty">No tickets yet.</div>
        ) : (
          <div className="table-container ut-table-container">
            <table className="ut-table">
              <thead>
                <tr>
                  <th>Created</th>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Priority</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {tickets.map((t) => (
                  <tr key={t._id}>
                    <td>{new Date(t.createdAt).toLocaleDateString()}</td>
                    <td>{t.title}</td>
                    <td>{t.category}</td>
                    <td>{t.priority}</td>
                    <td>
                      <span className={`payments-status-badge ${statusBadge(t.status)}`}>{t.status || 'Open'}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserTickets;


