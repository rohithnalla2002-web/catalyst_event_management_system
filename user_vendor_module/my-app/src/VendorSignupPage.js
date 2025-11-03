import React, { useState, useEffect } from "react";
import "./SignupPage.css";
import "./VendorSignupPage.css";
import { usePopup } from "./utils/popup";

function VendorSignupPage({ onNavigate }) {
  const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";
  const { showError, showSuccess, showWarning } = usePopup();
  const [form, setForm] = useState({
    businessName: "",
    contactName: "",
    email: "",
    phone: "",
    category: "",
    city: "",
    password: "",
    confirmPassword: "",
  });

  const [documents, setDocuments] = useState({
    panCard: null,
    registrationDoc: null,
    gstCertificate: null,
  });

  const [categories, setCategories] = useState([]);
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch categories and cities from database
  useEffect(() => {
    fetchCategoriesAndCities();
  }, []);

  const fetchCategoriesAndCities = async () => {
    try {
      // Fetch categories
      const categoriesRes = await fetch(`${API_BASE}/categories`);
      const categoriesData = await categoriesRes.json();
      
      // Fetch cities
      const citiesRes = await fetch(`${API_BASE}/cities`);
      const citiesData = await citiesRes.json();
      
      if (categoriesRes.ok) {
        setCategories(categoriesData.categories || []);
      }
      
      if (citiesRes.ok) {
        setCities(citiesData.cities || []);
      }
      
      setLoading(false);
    } catch (error) {
      console.error('Error fetching categories and cities:', error);
      setLoading(false);
    }
  };

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleFileChange = (docType, file) => {
    setDocuments((prev) => ({
      ...prev,
      [docType]: file,
    }));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.password || form.password !== form.confirmPassword) {
      showWarning("Passwords do not match", "Validation Error");
      return;
    }

    if (!documents.panCard || !documents.registrationDoc || !documents.gstCertificate) {
      showWarning("Please upload all required documents", "Documents Required");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("businessName", form.businessName);
      formData.append("contactName", form.contactName);
      formData.append("email", form.email);
      formData.append("phone", form.phone);
      formData.append("category", form.category);
      formData.append("city", form.city);
      formData.append("password", form.password);
      formData.append("panCard", documents.panCard);
      formData.append("registrationDoc", documents.registrationDoc);
      formData.append("gstCertificate", documents.gstCertificate);

      const res = await fetch(API_BASE + "/vendors/signup", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to signup");
      localStorage.setItem("token", data.token);
      if (data.vendor?.businessName) localStorage.setItem("authName", data.vendor.businessName);
      showSuccess("Vendor account created successfully!");
      // Redirect to vendor dashboard
      if (onNavigate) {
        onNavigate('vendor-dashboard');
      } else {
        // Fallback: redirect via URL
        window.location.href = '/?page=vendor-dashboard';
      }
    } catch (err) {
      showError(err.message);
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h2>Vendor Registration</h2>
        <p className="signup-subtitle">Create your vendor account</p>
        <form onSubmit={submit}>
          <div className="form-row">
            <div className="form-group">
              <label>Business Name</label>
              <input
                type="text"
                value={form.businessName}
                onChange={(e) => updateField("businessName", e.target.value)}
                placeholder="Your company or brand"
                required
              />
            </div>
            <div className="form-group">
              <label>Contact Person</label>
              <input
                type="text"
                value={form.contactName}
                onChange={(e) => updateField("contactName", e.target.value)}
                placeholder="Full name"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                placeholder="you@business.com"
                required
              />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                placeholder="10-digit mobile"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Category</label>
              <select
                value={form.category}
                onChange={(e) => updateField("category", e.target.value)}
                required
                disabled={loading}
              >
                <option value="">Select category</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>City</label>
              <select
                value={form.city}
                onChange={(e) => updateField("city", e.target.value)}
                required
                disabled={loading}
              >
                <option value="">Select city</option>
                {cities.map((city) => (
                  <option key={city._id} value={city.name}>
                    {city.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => updateField("password", e.target.value)}
                placeholder="Create a password"
                required
              />
            </div>
            <div className="form-group">
              <label>Confirm Password</label>
              <input
                type="password"
                value={form.confirmPassword}
                onChange={(e) => updateField("confirmPassword", e.target.value)}
                placeholder="Re-enter password"
                required
              />
            </div>
          </div>

          <div style={{ marginTop: '24px', borderTop: '2px solid #f0f0f0', paddingTop: '24px' }}>
            <h3 style={{ marginBottom: '20px', fontSize: '18px', color: '#333', fontWeight: '600' }}>
              📄 Upload Documents
            </h3>
            
            <div className="file-upload-group">
              <label className="file-upload-label">
                <i className="fas fa-file-invoice" style={{ marginRight: '8px' }}></i>
                PAN Card <span style={{color: '#ef4444'}}>*</span>
              </label>
              <div className={`file-upload-wrapper ${documents.panCard ? 'has-file' : ''}`}>
                <input
                  type="file"
                  className="file-input"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => handleFileChange("panCard", e.target.files[0])}
                  required
                  id="panCard"
                />
                <label htmlFor="panCard" className="file-upload-text">
                  {documents.panCard ? documents.panCard.name : "Select PAN card document"}
                </label>
                <label htmlFor="panCard" className="file-upload-btn">Browse</label>
              </div>
            </div>

            <div className="file-upload-group">
              <label className="file-upload-label">
                <i className="fas fa-file-contract" style={{ marginRight: '8px' }}></i>
                Registration/Ownership Document <span style={{color: '#ef4444'}}>*</span>
              </label>
              <div className={`file-upload-wrapper ${documents.registrationDoc ? 'has-file' : ''}`}>
                <input
                  type="file"
                  className="file-input"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => handleFileChange("registrationDoc", e.target.files[0])}
                  required
                  id="registrationDoc"
                />
                <label htmlFor="registrationDoc" className="file-upload-text">
                  {documents.registrationDoc ? documents.registrationDoc.name : "Select registration document"}
                </label>
                <label htmlFor="registrationDoc" className="file-upload-btn">Browse</label>
              </div>
            </div>

            <div className="file-upload-group">
              <label className="file-upload-label">
                <i className="fas fa-certificate" style={{ marginRight: '8px' }}></i>
                VAT/GST Certificate <span style={{color: '#ef4444'}}>*</span>
              </label>
              <div className={`file-upload-wrapper ${documents.gstCertificate ? 'has-file' : ''}`}>
                <input
                  type="file"
                  className="file-input"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => handleFileChange("gstCertificate", e.target.files[0])}
                  required
                  id="gstCertificate"
                />
                <label htmlFor="gstCertificate" className="file-upload-text">
                  {documents.gstCertificate ? documents.gstCertificate.name : "Select GST certificate"}
                </label>
                <label htmlFor="gstCertificate" className="file-upload-btn">Browse</label>
              </div>
            </div>

            <p style={{ fontSize: '12px', color: '#666', marginTop: '16px', textAlign: 'center' }}>
              Accepted formats: PDF, JPG, PNG (Max size: 5MB per file)
            </p>
          </div>

          <button type="submit" className="primary-login-btn vendor-primary-btn" style={{ width: '100%', marginTop: 24 }}>Create Account</button>
        </form>
      </div>
    </div>
  );
}

export default VendorSignupPage;


