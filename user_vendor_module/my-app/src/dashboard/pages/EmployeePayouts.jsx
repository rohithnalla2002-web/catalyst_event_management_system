import React, { useState, useEffect } from 'react';
import '../css/pages/employee-payouts.css';
import { usePopup } from '../../utils/popup';

const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";

const EmployeePayouts = ({ onNavigate }) => {
  const { showError, showSuccess } = usePopup();
  const [payouts, setPayouts] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [payoutMethods, setPayoutMethods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedPayout, setSelectedPayout] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [formData, setFormData] = useState({
    employeeId: '',
    payoutPeriod: 'Monthly',
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
    workingDays: '',
    leaveDays: '0',
    totalDays: '',
    baseSalary: '',
    deductions: '0',
    bonuses: '0',
    netSalary: '',
    notes: ''
  });

  useEffect(() => {
    fetchPayouts();
    fetchEmployees();
    fetchPayoutMethods();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchPayouts = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE}/employee-payouts`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch payouts');
      }

      setPayouts(data.payouts || []);
    } catch (error) {
      console.error('Error fetching payouts:', error);
      showError(error.message || 'Failed to fetch payouts');
    } finally {
      setLoading(false);
    }
  };

  const fetchEmployees = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE}/employees`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const data = await response.json();

      if (response.ok) {
        setEmployees(data.employees || []);
      }
    } catch (error) {
      console.error('Error fetching employees:', error);
    }
  };

  const fetchPayoutMethods = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE}/payout-methods`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const data = await response.json();

      if (response.ok) {
        setPayoutMethods(data.payoutMethods || []);
      }
    } catch (error) {
      console.error('Error fetching payout methods:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Auto-calculate net salary and total days
    if (name === 'baseSalary' || name === 'deductions' || name === 'bonuses') {
      const base = parseFloat(formData.baseSalary || (name === 'baseSalary' ? value : 0));
      const deductions = parseFloat(formData.deductions || (name === 'deductions' ? value : 0));
      const bonuses = parseFloat(formData.bonuses || (name === 'bonuses' ? value : 0));
      const net = base - deductions + bonuses;
      setFormData(prev => ({ ...prev, netSalary: isNaN(net) ? '' : net.toString() }));
    }

    if (name === 'workingDays' || name === 'leaveDays') {
      const working = parseFloat(formData.workingDays || (name === 'workingDays' ? value : 0));
      const leave = parseFloat(formData.leaveDays || (name === 'leaveDays' ? value : 0));
      const total = working + leave;
      setFormData(prev => ({ ...prev, totalDays: isNaN(total) ? '' : total.toString() }));
    }
  };

  const handleEmployeeChange = (e) => {
    const selectedEmployee = employees.find(emp => emp._id === e.target.value);
    if (selectedEmployee) {
      setFormData(prev => ({
        ...prev,
        employeeId: e.target.value,
        baseSalary: selectedEmployee.salary
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE}/employee-payouts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          ...formData,
          paymentStatus: 'Pending'
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to create payout');
      }

      showSuccess('Payout created successfully!');
      setShowForm(false);
      fetchPayouts();
      
      // Reset form
      setFormData({
        employeeId: '',
        payoutPeriod: 'Monthly',
        month: new Date().getMonth() + 1,
        year: new Date().getFullYear(),
        workingDays: '',
        leaveDays: '0',
        totalDays: '',
        baseSalary: '',
        deductions: '0',
        bonuses: '0',
        netSalary: '',
        notes: ''
      });
    } catch (error) {
      console.error('Error creating payout:', error);
      showError(error.message || 'Failed to create payout');
    }
  };

  const handleViewDetails = (payout) => {
    setSelectedPayout(payout);
    setShowDetailsModal(true);
  };

  const handlePayPayout = async (payoutId, paymentMethodId) => {
    if (!paymentMethodId) {
      showError('Please select a payment method');
      return;
    }

    const payout = payouts.find(p => p._id === payoutId);
    if (!payout) return;

    if (!window.confirm(`Confirm payment of ₹${payout.netSalary} to ${payout.employeeId?.name}?`)) {
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE}/employee-payouts/${payoutId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          paymentStatus: 'Completed',
          paymentDate: new Date().toISOString()
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to process payment');
      }

      showSuccess('Payment processed successfully!');
      setShowDetailsModal(false);
      setSelectedPayout(null);
      fetchPayouts();
    } catch (error) {
      console.error('Error processing payment:', error);
      showError(error.message || 'Failed to process payment');
    }
  };

  const getMonthName = (month) => {
    const months = ['January', 'February', 'March', 'April', 'May', 'June',
                   'July', 'August', 'September', 'October', 'November', 'December'];
    return months[month - 1] || '';
  };

  const stats = {
    totalPayouts: payouts.length,
    totalAmount: payouts.reduce((sum, p) => sum + (p.netSalary || 0), 0),
    pendingPayouts: payouts.filter(p => p.paymentStatus === 'Pending').length,
    completedPayouts: payouts.filter(p => p.paymentStatus === 'Completed').length
  };

  if (loading) {
    return (
      <div className="dashboard-content">
        <div style={{ padding: '40px', textAlign: 'center' }}>Loading payouts...</div>
      </div>
    );
  }

  return (
    <div className="dashboard-content">
      <div className="payouts-header">
        <div>
          <h1>Employee Payouts</h1>
          <p>Manage salary payments and payroll for your employees</p>
        </div>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(true)}
        >
          <i className="fas fa-plus"></i> Process Payout
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="payout-stats-grid">
        <div className="payout-stat-card stat-total">
          <div className="stat-icon">
            <i className="fas fa-receipt"></i>
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.totalPayouts}</div>
            <div className="stat-label">Total Payouts</div>
          </div>
        </div>
        <div className="payout-stat-card stat-amount">
          <div className="stat-icon">
            <i className="fas fa-rupee-sign"></i>
          </div>
          <div className="stat-content">
            <div className="stat-value">₹{stats.totalAmount.toLocaleString()}</div>
            <div className="stat-label">Total Amount Paid</div>
          </div>
        </div>
        <div className="payout-stat-card stat-pending">
          <div className="stat-icon">
            <i className="fas fa-clock"></i>
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.pendingPayouts}</div>
            <div className="stat-label">Pending Payouts</div>
          </div>
        </div>
        <div className="payout-stat-card stat-completed">
          <div className="stat-icon">
            <i className="fas fa-check-circle"></i>
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.completedPayouts}</div>
            <div className="stat-label">Completed Payouts</div>
          </div>
        </div>
      </div>

      {/* Add Payout Form */}
      {showForm && (
        <div className="payout-form-card">
          <div className="form-header">
            <h2>Process New Payout</h2>
            <button className="close-btn" onClick={() => setShowForm(false)}>
              <i className="fas fa-times"></i>
            </button>
          </div>
          <form onSubmit={handleSubmit} className="payout-form">
            <div className="form-row">
              <div className="form-group">
                <label>Employee *</label>
                <select
                  name="employeeId"
                  value={formData.employeeId}
                  onChange={handleEmployeeChange}
                  required
                >
                  <option value="">Select Employee</option>
                  {employees.map(emp => (
                    <option key={emp._id} value={emp._id}>
                      {emp.name} - {emp.department}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Payout Period *</label>
                <select
                  name="payoutPeriod"
                  value={formData.payoutPeriod}
                  onChange={handleChange}
                  required
                >
                  <option value="Weekly">Weekly</option>
                  <option value="Bi-weekly">Bi-weekly</option>
                  <option value="Monthly">Monthly</option>
                  <option value="Quarterly">Quarterly</option>
                  <option value="Yearly">Yearly</option>
                </select>
              </div>
              <div className="form-group">
                <label>Month *</label>
                <select
                  name="month"
                  value={formData.month}
                  onChange={handleChange}
                  required
                >
                  {Array.from({ length: 12 }, (_, i) => i + 1).map(m => (
                    <option key={m} value={m}>{getMonthName(m)}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Year *</label>
                <input
                  type="number"
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  required
                  min="2020"
                  max="2030"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Working Days *</label>
                <input
                  type="number"
                  name="workingDays"
                  value={formData.workingDays}
                  onChange={handleChange}
                  required
                  min="0"
                  placeholder="22"
                />
              </div>
              <div className="form-group">
                <label>Leave Days</label>
                <input
                  type="number"
                  name="leaveDays"
                  value={formData.leaveDays}
                  onChange={handleChange}
                  min="0"
                  placeholder="0"
                />
              </div>
              <div className="form-group">
                <label>Total Days</label>
                <input
                  type="number"
                  name="totalDays"
                  value={formData.totalDays}
                  readOnly
                  className="readonly-input"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Base Salary *</label>
                <input
                  type="number"
                  name="baseSalary"
                  value={formData.baseSalary}
                  onChange={handleChange}
                  required
                  min="0"
                  placeholder="50000"
                />
              </div>
              <div className="form-group">
                <label>Deductions</label>
                <input
                  type="number"
                  name="deductions"
                  value={formData.deductions}
                  onChange={handleChange}
                  min="0"
                  placeholder="0"
                />
              </div>
              <div className="form-group">
                <label>Bonuses</label>
                <input
                  type="number"
                  name="bonuses"
                  value={formData.bonuses}
                  onChange={handleChange}
                  min="0"
                  placeholder="0"
                />
              </div>
              <div className="form-group">
                <label>Net Salary</label>
                <input
                  type="number"
                  name="netSalary"
                  value={formData.netSalary}
                  readOnly
                  className="readonly-input"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group form-group-full">
                <label>Notes</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Additional notes or comments..."
                />
              </div>
            </div>

            <div className="form-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                <i className="fas fa-check"></i> Process Payout
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Payouts Table */}
      <div className="payout-table-card">
        {payouts.length === 0 ? (
          <div className="empty-state">
            <i className="fas fa-receipt"></i>
            <h3>No payouts yet</h3>
            <p>Start processing payouts for your employees</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="payout-table">
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Period</th>
                  <th>Month/Year</th>
                  <th>Days</th>
                  <th>Net Salary</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {payouts.map(payout => (
                  <tr key={payout._id}>
                    <td>
                      <div className="employee-info">
                        <div className="employee-name">{payout.employeeId?.name || 'N/A'}</div>
                        <div className="employee-dept">{payout.employeeId?.department || ''}</div>
                      </div>
                    </td>
                    <td>{payout.payoutPeriod}</td>
                    <td>{getMonthName(payout.month)} {payout.year}</td>
                    <td>
                      {payout.workingDays || 0}W + {payout.leaveDays || 0}L = {payout.totalDays || 0}
                    </td>
                    <td>
                      <span className="salary-amount">
                        ₹{payout.netSalary.toLocaleString()}
                      </span>
                    </td>
                    <td>
                      <span className={`status-badge status-${payout.paymentStatus.toLowerCase()}`}>
                        {payout.paymentStatus}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn-view-details"
                        onClick={() => handleViewDetails(payout)}
                        title="View Details"
                      >
                        <i className="fas fa-eye"></i> View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Details Modal */}
      {showDetailsModal && selectedPayout && (
        <div className="modal-overlay" onClick={() => { setShowDetailsModal(false); setSelectedPayout(null); }}>
          <div className="payout-details-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Payout Details</h2>
              <button className="modal-close-btn" onClick={() => { setShowDetailsModal(false); setSelectedPayout(null); }}>
                <i className="fas fa-times"></i>
              </button>
            </div>

            <div className="modal-body">
              {/* Employee Information Section */}
              <div className="details-section">
                <h3 className="section-title">
                  <i className="fas fa-user"></i> Employee Information
                </h3>
                <div className="details-grid">
                  <div className="detail-item">
                    <span className="detail-label">Name</span>
                    <span className="detail-value">{selectedPayout.employeeId?.name || 'N/A'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Email</span>
                    <span className="detail-value">{selectedPayout.employeeId?.email || 'N/A'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Mobile</span>
                    <span className="detail-value">{selectedPayout.employeeId?.mobile || 'N/A'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Department</span>
                    <span className="detail-value">{selectedPayout.employeeId?.department || 'N/A'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Position</span>
                    <span className="detail-value">{selectedPayout.employeeId?.position || 'N/A'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Bank Account</span>
                    <span className="detail-value">{selectedPayout.employeeId?.bankAccountNumber || 'N/A'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Bank Name</span>
                    <span className="detail-value">{selectedPayout.employeeId?.bankName || 'N/A'}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">IFSC Code</span>
                    <span className="detail-value">{selectedPayout.employeeId?.ifscCode || 'N/A'}</span>
                  </div>
                </div>
              </div>

              {/* Payment Information Section */}
              <div className="details-section">
                <h3 className="section-title">
                  <i className="fas fa-money-bill-wave"></i> Payment Information
                </h3>
                <div className="details-grid">
                  <div className="detail-item">
                    <span className="detail-label">Payout Period</span>
                    <span className="detail-value">{selectedPayout.payoutPeriod}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Month/Year</span>
                    <span className="detail-value">{getMonthName(selectedPayout.month)} {selectedPayout.year}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Working Days</span>
                    <span className="detail-value">{selectedPayout.workingDays || 0}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Leave Days</span>
                    <span className="detail-value">{selectedPayout.leaveDays || 0}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Total Days</span>
                    <span className="detail-value">{selectedPayout.totalDays || 0}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Base Salary</span>
                    <span className="detail-value">₹{selectedPayout.baseSalary.toLocaleString()}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Deductions</span>
                    <span className="detail-value">₹{(selectedPayout.deductions || 0).toLocaleString()}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Bonuses</span>
                    <span className="detail-value">₹{(selectedPayout.bonuses || 0).toLocaleString()}</span>
                  </div>
                  <div className="detail-item detail-item-full">
                    <span className="detail-label">Net Salary</span>
                    <span className="detail-value highlight">₹{selectedPayout.netSalary.toLocaleString()}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Payment Status</span>
                    <span className={`status-badge status-${selectedPayout.paymentStatus.toLowerCase()}`}>
                      {selectedPayout.paymentStatus}
                    </span>
                  </div>
                  {selectedPayout.paymentDate && (
                    <div className="detail-item">
                      <span className="detail-label">Payment Date</span>
                      <span className="detail-value">
                        {new Date(selectedPayout.paymentDate).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </span>
                    </div>
                  )}
                  {selectedPayout.transactionId && (
                    <div className="detail-item">
                      <span className="detail-label">Transaction ID</span>
                      <span className="detail-value">{selectedPayout.transactionId}</span>
                    </div>
                  )}
                  {selectedPayout.notes && (
                    <div className="detail-item detail-item-full">
                      <span className="detail-label">Notes</span>
                      <span className="detail-value">{selectedPayout.notes}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="modal-footer">
              {selectedPayout.paymentStatus === 'Pending' && (
                <div className="payment-action-section">
                  <label className="payment-method-label">Select Payment Method:</label>
                  <select
                    className="payment-method-select-modal"
                    defaultValue=""
                    onChange={(e) => {
                      if (e.target.value) {
                        handlePayPayout(selectedPayout._id, e.target.value);
                        e.target.value = '';
                      }
                    }}
                  >
                    <option value="">Choose Payment Method</option>
                    {payoutMethods.map(method => (
                      <option key={method._id} value={method._id}>
                        {method.type} - {method.label} ({method.details})
                      </option>
                    ))}
                  </select>
                </div>
              )}
              <button
                className="btn btn-secondary"
                onClick={() => { setShowDetailsModal(false); setSelectedPayout(null); }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeePayouts;

