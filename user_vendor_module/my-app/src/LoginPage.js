import React, { useState } from "react";
import "./LoginPage.css";

function LoginPage({ onNavigate }) {
  const [isVendorMode, setIsVendorMode] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    // Bypass authentication: immediately route to vendor dashboard
    try {
      localStorage.setItem("userRole", "vendor");
      localStorage.setItem("authName", formData.email || "Vendor");
      if (onNavigate) {
        onNavigate("vendor-dashboard");
      } else {
        window.location.href = "/?page=vendor-dashboard";
      }
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setIsVendorMode(!isVendorMode);
    setError("");
    setFormData({ email: "", password: "" });
  };

  return (
    <div className="login-container">
      <div className={`login-split ${isVendorMode ? "vendor-mode" : "user-mode"}`}>
        {/* Left Side - Content or Form */}
        <div className="login-side login-left">
          {isVendorMode ? (
            // Vendor Login Form
            <div className="login-form-wrapper">
              <div className="login-form-header">
                <h2>Vendor Login</h2>
                <p>Welcome back! Please login to your account</p>
              </div>

              <form onSubmit={handleSubmit} className="login-form">
                {error && <div className="login-error">{error}</div>}

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="vendor@business.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="password">Password</label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="login-btn" disabled={loading}>
                  {loading ? "Logging in..." : "Login"}
                </button>

                <div className="login-links">
                  <button type="button" className="forgot-password">Forgot Password?</button>
                </div>
              </form>

              <div className="login-footer">
                <span>Don't have an account?</span>
                <button type="button" className="signup-link" onClick={() => onNavigate && onNavigate("vendor-signup")}>
                  Sign up as Vendor
                </button>
              </div>

              <div className="mode-switch">
                <button type="button" onClick={toggleMode} className="switch-btn">
                  <i className="fas fa-arrow-left"></i> Login as User
                </button>
              </div>
            </div>
          ) : (
            // Company Details
            <div className="company-details">
              <div className="company-logo">
                <i className="fas fa-calendar-alt"></i>
              </div>
              <h1>Catalyst Info Land Pvt. Ltd.</h1>
              <p className="tagline">Empowering Event Vendors with Smart Solutions</p>
              <p className="description">
                Catalyst Events is your trusted partner in creating memorable moments.
                We provide innovative event management solutions and connect event vendors
                with clients seamlessly.
              </p>
              <button type="button" onClick={toggleMode} className="vendor-login-btn">
                Login as Vendor <i className="fas fa-arrow-right"></i>
              </button>
            </div>
          )}
        </div>

        {/* Right Side - Form or Content */}
        <div className="login-side login-right">
          {isVendorMode ? (
            // Company Details
            <div className="company-details">
              <div className="company-logo">
                <i className="fas fa-calendar-alt"></i>
              </div>
              <h1>Catalyst Info Land Pvt. Ltd.</h1>
              <p className="tagline">Empowering Event Vendors with Smart Solutions</p>
              <p className="description">
                Catalyst Events is your trusted partner in creating memorable moments.
                We provide innovative event management solutions and connect event vendors
                with clients seamlessly.
              </p>
              <button type="button" onClick={toggleMode} className="user-login-btn">
                <i className="fas fa-arrow-left"></i> Login as User
              </button>
            </div>
          ) : (
            // User Login Form
            <div className="login-form-wrapper">
              <div className="login-form-header">
                <h2>User Login</h2>
                <p>Welcome back! Please login to your account</p>
              </div>

              <form onSubmit={handleSubmit} className="login-form">
                {error && <div className="login-error">{error}</div>}

                <div className="form-group">
                  <label htmlFor="user-email">Email Address</label>
                  <input
                    type="email"
                    id="user-email"
                    name="email"
                    placeholder="user@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="user-password">Password</label>
                  <input
                    type="password"
                    id="user-password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="login-btn" disabled={loading}>
                  {loading ? "Logging in..." : "Login"}
                </button>

                <div className="login-links">
                  <button type="button" className="forgot-password">Forgot Password?</button>
                </div>
              </form>

              <div className="login-footer">
                <span>Don't have an account?</span>
                <button type="button" className="signup-link" onClick={() => onNavigate && onNavigate("signup")}>
                  Sign up as User
                </button>
              </div>

              <div className="mode-switch">
                <button type="button" onClick={toggleMode} className="switch-btn">
                  Login as Vendor <i className="fas fa-arrow-right"></i>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
