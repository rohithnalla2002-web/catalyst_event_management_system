import React, { useState, useEffect } from 'react';
import '../css/pages/leave-requests.css';
import { usePopup } from '../../utils/popup';

const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";

const LeaveRequests = ({ onNavigate }) => {
  const { showError, showSuccess } = usePopup();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, pending, approved, rejected

  useEffect(() => {
    fetchLeaveRequests();
  }, []);

  const fetchLeaveRequests = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE}/leave-requests`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch leave requests');
      }

      setRequests(data.leaveRequests || []);
    } catch (error) {
      console.error('Error fetching leave requests:', error);
      showError(error.message || 'Failed to fetch leave requests');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (requestId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE}/leave-requests/${requestId}/approve`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to approve leave request');
      }

      showSuccess('Leave request approved successfully!');
      fetchLeaveRequests();
    } catch (error) {
      console.error('Error approving leave request:', error);
      showError(error.message || 'Failed to approve leave request');
    }
  };

  const handleReject = async (requestId) => {
    const reason = prompt('Please provide a reason for rejection:');
    if (!reason) {
      showError('Rejection reason is required');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE}/leave-requests/${requestId}/reject`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ rejectionReason: reason })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to reject leave request');
      }

      showSuccess('Leave request rejected');
      fetchLeaveRequests();
    } catch (error) {
      console.error('Error rejecting leave request:', error);
      showError(error.message || 'Failed to reject leave request');
    }
  };

  const filteredRequests = filter === 'all' 
    ? requests
    : requests.filter(req => req.status.toLowerCase() === filter);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const calculateDays = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return diffDays;
  };

  const stats = {
    total: requests.length,
    pending: requests.filter(r => r.status === 'Pending').length,
    approved: requests.filter(r => r.status === 'Approved').length,
    rejected: requests.filter(r => r.status === 'Rejected').length
  };

  if (loading) {
    return (
      <div className="dashboard-content">
        <div style={{ padding: '40px', textAlign: 'center' }}>Loading leave requests...</div>
      </div>
    );
  }

  return (
    <div className="dashboard-content">
      <div className="leave-requests-header">
        <div>
          <h1>Leave Requests</h1>
          <p>Review and manage employee leave requests</p>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="leave-stats-grid">
        <div className="leave-stat-card stat-total">
          <div className="stat-icon">
            <i className="fas fa-calendar-alt"></i>
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.total}</div>
            <div className="stat-label">Total Requests</div>
          </div>
        </div>
        <div className="leave-stat-card stat-pending">
          <div className="stat-icon">
            <i className="fas fa-clock"></i>
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.pending}</div>
            <div className="stat-label">Pending Approval</div>
          </div>
        </div>
        <div className="leave-stat-card stat-approved">
          <div className="stat-icon">
            <i className="fas fa-check-circle"></i>
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.approved}</div>
            <div className="stat-label">Approved</div>
          </div>
        </div>
        <div className="leave-stat-card stat-rejected">
          <div className="stat-icon">
            <i className="fas fa-times-circle"></i>
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.rejected}</div>
            <div className="stat-label">Rejected</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="leave-filters">
        <div className="filter-buttons">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Requests
          </button>
          <button
            className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
            onClick={() => setFilter('pending')}
          >
            Pending
          </button>
          <button
            className={`filter-btn ${filter === 'approved' ? 'active' : ''}`}
            onClick={() => setFilter('approved')}
          >
            Approved
          </button>
          <button
            className={`filter-btn ${filter === 'rejected' ? 'active' : ''}`}
            onClick={() => setFilter('rejected')}
          >
            Rejected
          </button>
        </div>
      </div>

      {/* Leave Requests List */}
      <div className="leave-requests-list">
        {filteredRequests.length === 0 ? (
          <div className="empty-state">
            <i className="fas fa-inbox"></i>
            <h3>No leave requests found</h3>
            <p>{filter !== 'all' ? 'No ' + filter + ' requests at the moment' : 'No leave requests yet'}</p>
          </div>
        ) : (
          <div className="leave-cards-container">
            {filteredRequests.map(request => (
              <div key={request._id} className="leave-request-card">
                <div className="leave-card-header">
                  <div className="employee-info">
                    <div className="employee-avatar">
                      <i className="fas fa-user"></i>
                    </div>
                    <div>
                      <div className="employee-name">{request.employeeId?.name || 'N/A'}</div>
                      <div className="employee-dept">{request.employeeId?.department || ''}</div>
                    </div>
                  </div>
                  <span className={`status-badge status-${request.status.toLowerCase()}`}>
                    {request.status}
                  </span>
                </div>

                <div className="leave-card-body">
                  <div className="leave-info-grid">
                    <div className="leave-info-item">
                      <i className="fas fa-calendar"></i>
                      <div>
                        <div className="info-label">Leave Type</div>
                        <div className="info-value">{request.leaveType}</div>
                      </div>
                    </div>
                    <div className="leave-info-item">
                      <i className="fas fa-calendar-check"></i>
                      <div>
                        <div className="info-label">Start Date</div>
                        <div className="info-value">{formatDate(request.startDate)}</div>
                      </div>
                    </div>
                    <div className="leave-info-item">
                      <i className="fas fa-calendar-times"></i>
                      <div>
                        <div className="info-label">End Date</div>
                        <div className="info-value">{formatDate(request.endDate)}</div>
                      </div>
                    </div>
                    <div className="leave-info-item">
                      <i className="fas fa-clock"></i>
                      <div>
                        <div className="info-label">Total Days</div>
                        <div className="info-value">{request.totalDays} Days</div>
                      </div>
                    </div>
                  </div>

                  <div className="leave-reason">
                    <div className="reason-label">Reason</div>
                    <div className="reason-text">{request.reason}</div>
                  </div>

                  {request.rejectionReason && (
                    <div className="leave-rejection">
                      <div className="rejection-label">
                        <i className="fas fa-info-circle"></i> Rejection Reason
                      </div>
                      <div className="rejection-text">{request.rejectionReason}</div>
                    </div>
                  )}

                  {request.status === 'Approved' && request.approvedAt && (
                    <div className="leave-approved-info">
                      <i className="fas fa-check-circle"></i>
                      Approved on {formatDate(request.approvedAt)}
                    </div>
                  )}
                </div>

                {request.status === 'Pending' && (
                  <div className="leave-card-actions">
                    <button
                      className="btn btn-success"
                      onClick={() => handleApprove(request._id)}
                    >
                      <i className="fas fa-check"></i> Approve
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleReject(request._id)}
                    >
                      <i className="fas fa-times"></i> Reject
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LeaveRequests;

