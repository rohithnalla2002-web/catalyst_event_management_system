import React, { useState } from 'react';
import '../css/pages/add-employee.css';
import { usePopup } from '../../utils/popup';

const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";

const AddEmployee = ({ onNavigate }) => {
  const { showError, showSuccess } = usePopup();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    dateOfBirth: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    department: '',
    position: '',
    hireDate: '',
    salary: '',
    bankAccountNumber: '',
    ifscCode: '',
    bankName: '',
    panNumber: '',
    aadharNumber: '',
    emergencyContactName: '',
    emergencyContactMobile: '',
    status: 'Active'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE}/employees`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to add employee');
      }

      showSuccess('Employee added successfully!');
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        mobile: '',
        dateOfBirth: '',
        address: '',
        city: '',
        state: '',
        pincode: '',
        department: '',
        position: '',
        hireDate: '',
        salary: '',
        bankAccountNumber: '',
        ifscCode: '',
        bankName: '',
        panNumber: '',
        aadharNumber: '',
        emergencyContactName: '',
        emergencyContactMobile: '',
        status: 'Active'
      });

      // Navigate to my employees after successful addition
      setTimeout(() => {
        onNavigate && onNavigate('my-employees');
      }, 1500);
    } catch (error) {
      console.error('Error adding employee:', error);
      showError(error.message || 'Failed to add employee');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-content">
      <div className="add-employee-header">
        <div>
          <h1>Add New Employee</h1>
          <p>Fill in the employee details to add them to your organization</p>
        </div>
        <button 
          className="btn btn-secondary" 
          onClick={() => onNavigate && onNavigate('my-employees')}
        >
          <i className="fas fa-arrow-left"></i> Back to Employees
        </button>
      </div>

      <div className="add-employee-form-card">
        <form onSubmit={handleSubmit} className="add-employee-form">
          {/* Personal Information */}
          <div className="form-section">
            <h2 className="form-section-title">
              <i className="fas fa-user"></i> Personal Information
            </h2>
            <div className="form-grid">
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter full name"
                />
              </div>
              <div className="form-group">
                <label>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="employee@example.com"
                />
              </div>
              <div className="form-group">
                <label>Mobile Number *</label>
                <input
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  required
                  placeholder="9876543210"
                />
              </div>
              <div className="form-group">
                <label>Date of Birth *</label>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          {/* Address Information */}
          <div className="form-section">
            <h2 className="form-section-title">
              <i className="fas fa-map-marker-alt"></i> Address Information
            </h2>
            <div className="form-grid">
              <div className="form-group form-group-full">
                <label>Street Address *</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  placeholder="Enter street address"
                />
              </div>
              <div className="form-group">
                <label>City *</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  placeholder="Enter city"
                />
              </div>
              <div className="form-group">
                <label>State *</label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  required
                  placeholder="Enter state"
                />
              </div>
              <div className="form-group">
                <label>Pincode *</label>
                <input
                  type="text"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  required
                  placeholder="123456"
                />
              </div>
            </div>
          </div>

          {/* Employment Information */}
          <div className="form-section">
            <h2 className="form-section-title">
              <i className="fas fa-briefcase"></i> Employment Information
            </h2>
            <div className="form-grid">
              <div className="form-group">
                <label>Department *</label>
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Department</option>
                  <option value="Management">Management</option>
                  <option value="Catering">Catering</option>
                  <option value="Decoration">Decoration</option>
                  <option value="Photography">Photography</option>
                  <option value="Music/DJ">Music/DJ</option>
                  <option value="Transportation">Transportation</option>
                  <option value="Security">Security</option>
                  <option value="Cleaning">Cleaning</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>Position *</label>
                <input
                  type="text"
                  name="position"
                  value={formData.position}
                  onChange={handleChange}
                  required
                  placeholder="e.g., Senior Caterer"
                />
              </div>
              <div className="form-group">
                <label>Hire Date *</label>
                <input
                  type="date"
                  name="hireDate"
                  value={formData.hireDate}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Monthly Salary (₹) *</label>
                <input
                  type="number"
                  name="salary"
                  value={formData.salary}
                  onChange={handleChange}
                  required
                  min="0"
                  placeholder="50000"
                />
              </div>
              <div className="form-group">
                <label>Employment Status *</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  required
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>
          </div>

          {/* Bank Information */}
          <div className="form-section">
            <h2 className="form-section-title">
              <i className="fas fa-university"></i> Bank Information
            </h2>
            <div className="form-grid">
              <div className="form-group">
                <label>Bank Name *</label>
                <input
                  type="text"
                  name="bankName"
                  value={formData.bankName}
                  onChange={handleChange}
                  required
                  placeholder="e.g., State Bank of India"
                />
              </div>
              <div className="form-group">
                <label>Account Number *</label>
                <input
                  type="text"
                  name="bankAccountNumber"
                  value={formData.bankAccountNumber}
                  onChange={handleChange}
                  required
                  placeholder="Enter account number"
                />
              </div>
              <div className="form-group">
                <label>IFSC Code *</label>
                <input
                  type="text"
                  name="ifscCode"
                  value={formData.ifscCode}
                  onChange={handleChange}
                  required
                  placeholder="SBIN0001234"
                />
              </div>
            </div>
          </div>

          {/* Documentation */}
          <div className="form-section">
            <h2 className="form-section-title">
              <i className="fas fa-id-card"></i> Documentation
            </h2>
            <div className="form-grid">
              <div className="form-group">
                <label>PAN Number *</label>
                <input
                  type="text"
                  name="panNumber"
                  value={formData.panNumber}
                  onChange={handleChange}
                  required
                  placeholder="ABCDE1234F"
                  maxLength="10"
                  style={{ textTransform: 'uppercase' }}
                />
              </div>
              <div className="form-group">
                <label>Aadhar Number *</label>
                <input
                  type="text"
                  name="aadharNumber"
                  value={formData.aadharNumber}
                  onChange={handleChange}
                  required
                  placeholder="1234 5678 9012"
                />
              </div>
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="form-section">
            <h2 className="form-section-title">
              <i className="fas fa-phone-alt"></i> Emergency Contact
            </h2>
            <div className="form-grid">
              <div className="form-group">
                <label>Contact Name *</label>
                <input
                  type="text"
                  name="emergencyContactName"
                  value={formData.emergencyContactName}
                  onChange={handleChange}
                  required
                  placeholder="Enter contact name"
                />
              </div>
              <div className="form-group">
                <label>Contact Mobile *</label>
                <input
                  type="tel"
                  name="emergencyContactMobile"
                  value={formData.emergencyContactMobile}
                  onChange={handleChange}
                  required
                  placeholder="9876543210"
                />
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onNavigate && onNavigate('my-employees')}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i> Adding...
                </>
              ) : (
                <>
                  <i className="fas fa-check"></i> Add Employee
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEmployee;

