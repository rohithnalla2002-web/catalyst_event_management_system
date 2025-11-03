import React, { useState, useEffect } from 'react';
import '../css/pages/my-employees.css';
import { usePopup } from '../../utils/popup';

const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";

const MyEmployees = ({ onNavigate }) => {
  const { showError, showSuccess } = usePopup();
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, active, inactive
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE}/employees`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch employees');
      }

      setEmployees(data.employees || []);
    } catch (error) {
      console.error('Error fetching employees:', error);
      showError(error.message || 'Failed to fetch employees');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (employeeId) => {
    if (!window.confirm('Are you sure you want to delete this employee? This action cannot be undone.')) {
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE}/employees/${employeeId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete employee');
      }

      showSuccess('Employee deleted successfully');
      fetchEmployees();
    } catch (error) {
      console.error('Error deleting employee:', error);
      showError(error.message || 'Failed to delete employee');
    }
  };

  const filteredEmployees = employees.filter(emp => {
    const matchesFilter = filter === 'all' || 
                         (filter === 'active' && emp.status === 'Active') ||
                         (filter === 'inactive' && emp.status !== 'Active');
    
    const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         emp.department.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesFilter && matchesSearch;
  });

  const stats = {
    total: employees.length,
    active: employees.filter(e => e.status === 'Active').length,
    inactive: employees.filter(e => e.status !== 'Active').length
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  if (loading) {
    return (
      <div className="dashboard-content">
        <div style={{ padding: '40px', textAlign: 'center' }}>Loading employees...</div>
      </div>
    );
  }

  return (
    <div className="dashboard-content">
      <div className="my-employees-header">
        <div>
          <h1>My Employees</h1>
          <p>Manage your team members and their information</p>
        </div>
        <button 
          className="btn btn-primary"
          onClick={() => onNavigate && onNavigate('add-employee')}
        >
          <i className="fas fa-plus"></i> Add Employee
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="employee-stats-grid">
        <div className="employee-stat-card stat-total">
          <div className="stat-icon">
            <i className="fas fa-users"></i>
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.total}</div>
            <div className="stat-label">Total Employees</div>
          </div>
        </div>
        <div className="employee-stat-card stat-active">
          <div className="stat-icon">
            <i className="fas fa-user-check"></i>
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.active}</div>
            <div className="stat-label">Active Employees</div>
          </div>
        </div>
        <div className="employee-stat-card stat-inactive">
          <div className="stat-icon">
            <i className="fas fa-user-times"></i>
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.inactive}</div>
            <div className="stat-label">Inactive Employees</div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="employee-filters">
        <div className="filter-buttons">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Employees
          </button>
          <button
            className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
            onClick={() => setFilter('active')}
          >
            Active
          </button>
          <button
            className={`filter-btn ${filter === 'inactive' ? 'active' : ''}`}
            onClick={() => setFilter('inactive')}
          >
            Inactive
          </button>
        </div>
        <div className="search-box">
          <i className="fas fa-search"></i>
          <input
            type="text"
            placeholder="Search employees..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Employees Table */}
      <div className="employee-table-card">
        {filteredEmployees.length === 0 ? (
          <div className="empty-state">
            <i className="fas fa-user-slash"></i>
            <h3>No employees found</h3>
            <p>{searchTerm || filter !== 'all' ? 'Try adjusting your search or filter' : 'Get started by adding your first employee'}</p>
            {!searchTerm && filter === 'all' && (
              <button 
                className="btn btn-primary"
                onClick={() => onNavigate && onNavigate('add-employee')}
              >
                <i className="fas fa-plus"></i> Add Employee
              </button>
            )}
          </div>
        ) : (
          <div className="table-container">
            <table className="employee-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Contact</th>
                  <th>Department</th>
                  <th>Position</th>
                  <th>Salary</th>
                  <th>Hire Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredEmployees.map(employee => (
                  <tr key={employee._id}>
                    <td>
                      <div className="employee-name-cell">
                        <div className="employee-avatar">
                          <i className="fas fa-user"></i>
                        </div>
                        <div>
                          <div className="employee-name">{employee.name}</div>
                          <div className="employee-email">{employee.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="contact-info">
                        <i className="fas fa-phone"></i> {employee.mobile}
                      </div>
                    </td>
                    <td>
                      <span className={`department-badge department-${employee.department.toLowerCase().replace('/', '-')}`}>
                        {employee.department}
                      </span>
                    </td>
                    <td>{employee.position}</td>
                    <td>
                      <span className="salary-amount">
                        ₹{parseInt(employee.salary).toLocaleString()}
                      </span>
                    </td>
                    <td>{formatDate(employee.hireDate)}</td>
                    <td>
                      <span className={`status-badge status-${employee.status.toLowerCase()}`}>
                        {employee.status}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="action-btn btn-edit"
                          onClick={() => {
                            // TODO: Implement edit functionality
                            showError('Edit functionality coming soon');
                          }}
                          title="Edit"
                        >
                          <i className="fas fa-edit"></i>
                        </button>
                        <button
                          className="action-btn btn-delete"
                          onClick={() => handleDelete(employee._id)}
                          title="Delete"
                        >
                          <i className="fas fa-trash"></i>
                        </button>
                      </div>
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

export default MyEmployees;

