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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Basic validation
      if (!formData.email || !formData.password) {
        throw new Error("Please enter email and password");
      }

      const endpoint = isVendorMode ? "/vendors/login" : "/users/login";
      const response = await fetch(API_BASE + endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: String(formData.email).trim(),
          password: String(formData.password),
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        const message = data?.message || (response.status === 401 ? "Invalid email or password" : "Login failed");
        throw new Error(message);
      }

      if (!data?.token) {
        throw new Error("Invalid server response: missing token");
      }

      // Store token and user info
      localStorage.setItem("token", data.token);
      if (data.user) {
        localStorage.setItem("userRole", "user");
        localStorage.setItem("authName", data.user.name || data.user.email || formData.email);
      } else if (data.vendor) {
        localStorage.setItem("userRole", "vendor");
        localStorage.setItem("authName", data.vendor.businessName || data.vendor.email || formData.email);
      }

      // Redirect based on role
      if (isVendorMode) {
        if (onNavigate) {
          onNavigate("vendor-dashboard");
        } else {
          window.location.href = "/?page=vendor-dashboard";
        }
      } else {
        if (onNavigate) {
          onNavigate("home");
        } else {
          window.location.href = "/";
        }
      }
    } catch (err) {
      setError(err.message || "Login failed");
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
