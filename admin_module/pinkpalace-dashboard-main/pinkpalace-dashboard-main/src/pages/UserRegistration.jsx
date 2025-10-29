import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Mail, Phone, Lock, User } from "lucide-react";
import "../styles/user-registration.css";

export default function UserRegistration() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    emailOtp: "",
    mobileNumber: "",
    mobileOtp: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [verification, setVerification] = useState({
    emailVerified: false,
    phoneVerified: false,
    emailOtpSent: false,
    phoneOtpSent: false,
  });

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^[0-9]{10}$/;
    return phoneRegex.test(phone.replace(/\s+/g, ""));
  };

  const validatePassword = (password) => {
    return password.length >= 8;
  };

  const handleInputChange = (e, field) => {
    const value = e.target.value;
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
    }
  };

  const handleSendEmailOtp = () => {
    if (!formData.email) {
      setErrors((prev) => ({
        ...prev,
        email: "Email is required",
      }));
      return;
    }

    if (!validateEmail(formData.email)) {
      setErrors((prev) => ({
        ...prev,
        email: "Please enter a valid email",
      }));
      return;
    }

    setVerification((prev) => ({
      ...prev,
      emailOtpSent: true,
    }));
  };

  const handleVerifyEmailOtp = () => {
    if (!formData.emailOtp) {
      setErrors((prev) => ({
        ...prev,
        emailOtp: "OTP is required",
      }));
      return;
    }

    if (formData.emailOtp.length !== 6) {
      setErrors((prev) => ({
        ...prev,
        emailOtp: "OTP must be 6 digits",
      }));
      return;
    }

    setVerification((prev) => ({
      ...prev,
      emailVerified: true,
    }));
  };

  const handleSendPhoneOtp = () => {
    if (!formData.mobileNumber) {
      setErrors((prev) => ({
        ...prev,
        mobileNumber: "Mobile number is required",
      }));
      return;
    }

    if (!validatePhone(formData.mobileNumber)) {
      setErrors((prev) => ({
        ...prev,
        mobileNumber: "Please enter a valid 10-digit mobile number",
      }));
      return;
    }

    setVerification((prev) => ({
      ...prev,
      phoneOtpSent: true,
    }));
  };

  const handleVerifyPhoneOtp = () => {
    if (!formData.mobileOtp) {
      setErrors((prev) => ({
        ...prev,
        mobileOtp: "OTP is required",
      }));
      return;
    }

    if (formData.mobileOtp.length !== 6) {
      setErrors((prev) => ({
        ...prev,
        mobileOtp: "OTP must be 6 digits",
      }));
      return;
    }

    setVerification((prev) => ({
      ...prev,
      phoneVerified: true,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!verification.emailVerified) {
      newErrors.email = "Email verification is required";
    }

    if (!verification.phoneVerified) {
      newErrors.mobileNumber = "Mobile number verification is required";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (!validatePassword(formData.password)) {
      newErrors.password = "Password must be at least 8 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Confirm password is required";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    console.log("Form submitted:", formData);
    navigate("/users");
  };

  return (
    <div className="user-registration-container">
      <div className="user-registration-header">
        <button
          onClick={() => navigate("/users")}
          className="user-registration-back-btn"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to Users
        </button>
      </div>

      <Card className="user-registration-card">
        <div className="user-registration-title-section">
          <h1 className="user-registration-title">Create User Account</h1>
          <p className="user-registration-subtitle">
            Add a new user to the system with required information
          </p>
        </div>

        <form onSubmit={handleSubmit} className="user-registration-form">
          {/* Full Name Section */}
          <div className="user-registration-section">
            <h2 className="user-registration-section-title">
              <User className="h-5 w-5" />
              Personal Information
            </h2>
            <div className="user-registration-form-group">
              <label className="user-registration-label">
                Full Name <span className="required-asterisk">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter full name"
                value={formData.fullName}
                onChange={(e) => handleInputChange(e, "fullName")}
                className={`user-registration-input ${
                  errors.fullName ? "error" : ""
                }`}
              />
              {errors.fullName && (
                <span className="user-registration-error">
                  {errors.fullName}
                </span>
              )}
            </div>
          </div>

          {/* Email Verification Section */}
          <div className="user-registration-section">
            <h2 className="user-registration-section-title">
              <Mail className="h-5 w-5" />
              Email Verification
            </h2>
            <div className="user-registration-form-group">
              <label className="user-registration-label">
                Email <span className="required-asterisk">*</span>
              </label>
              <div className="user-registration-input-group">
                <input
                  type="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={(e) => handleInputChange(e, "email")}
                  className={`user-registration-input ${
                    errors.email ? "error" : ""
                  }`}
                  disabled={verification.emailVerified}
                />
                {!verification.emailVerified && (
                  <button
                    type="button"
                    onClick={handleSendEmailOtp}
                    className={`user-registration-otp-btn ${
                      verification.emailOtpSent ? "disabled" : ""
                    }`}
                  >
                    {verification.emailOtpSent ? "OTP Sent" : "Send OTP"}
                  </button>
                )}
                {verification.emailVerified && (
                  <span className="user-registration-verified">✓ Verified</span>
                )}
              </div>
              {errors.email && !verification.emailVerified && (
                <span className="user-registration-error">{errors.email}</span>
              )}
            </div>

            {verification.emailOtpSent && !verification.emailVerified && (
              <div className="user-registration-form-group">
                <label className="user-registration-label">
                  Email OTP <span className="required-asterisk">*</span>
                </label>
                <div className="user-registration-input-group">
                  <input
                    type="text"
                    placeholder="Enter 6-digit OTP"
                    value={formData.emailOtp}
                    onChange={(e) => handleInputChange(e, "emailOtp")}
                    maxLength={6}
                    className={`user-registration-input ${
                      errors.emailOtp ? "error" : ""
                    }`}
                  />
                  <button
                    type="button"
                    onClick={handleVerifyEmailOtp}
                    className="user-registration-verify-btn"
                  >
                    Verify OTP
                  </button>
                </div>
                {errors.emailOtp && (
                  <span className="user-registration-error">
                    {errors.emailOtp}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Mobile Verification Section */}
          <div className="user-registration-section">
            <h2 className="user-registration-section-title">
              <Phone className="h-5 w-5" />
              Mobile Verification
            </h2>
            <div className="user-registration-form-group">
              <label className="user-registration-label">
                Mobile Number <span className="required-asterisk">*</span>
              </label>
              <div className="user-registration-input-group">
                <input
                  type="tel"
                  placeholder="Enter 10-digit mobile number"
                  value={formData.mobileNumber}
                  onChange={(e) => handleInputChange(e, "mobileNumber")}
                  maxLength={10}
                  className={`user-registration-input ${
                    errors.mobileNumber ? "error" : ""
                  }`}
                  disabled={verification.phoneVerified}
                />
                {!verification.phoneVerified && (
                  <button
                    type="button"
                    onClick={handleSendPhoneOtp}
                    className={`user-registration-otp-btn ${
                      verification.phoneOtpSent ? "disabled" : ""
                    }`}
                  >
                    {verification.phoneOtpSent ? "OTP Sent" : "Send OTP"}
                  </button>
                )}
                {verification.phoneVerified && (
                  <span className="user-registration-verified">✓ Verified</span>
                )}
              </div>
              {errors.mobileNumber && !verification.phoneVerified && (
                <span className="user-registration-error">
                  {errors.mobileNumber}
                </span>
              )}
            </div>

            {verification.phoneOtpSent && !verification.phoneVerified && (
              <div className="user-registration-form-group">
                <label className="user-registration-label">
                  Mobile OTP <span className="required-asterisk">*</span>
                </label>
                <div className="user-registration-input-group">
                  <input
                    type="text"
                    placeholder="Enter 6-digit OTP"
                    value={formData.mobileOtp}
                    onChange={(e) => handleInputChange(e, "mobileOtp")}
                    maxLength={6}
                    className={`user-registration-input ${
                      errors.mobileOtp ? "error" : ""
                    }`}
                  />
                  <button
                    type="button"
                    onClick={handleVerifyPhoneOtp}
                    className="user-registration-verify-btn"
                  >
                    Verify OTP
                  </button>
                </div>
                {errors.mobileOtp && (
                  <span className="user-registration-error">
                    {errors.mobileOtp}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Password Section */}
          <div className="user-registration-section">
            <h2 className="user-registration-section-title">
              <Lock className="h-5 w-5" />
              Password
            </h2>
            <div className="user-registration-form-group">
              <label className="user-registration-label">
                Password <span className="required-asterisk">*</span>
              </label>
              <input
                type="password"
                placeholder="Enter password (min 8 characters)"
                value={formData.password}
                onChange={(e) => handleInputChange(e, "password")}
                className={`user-registration-input ${
                  errors.password ? "error" : ""
                }`}
              />
              {errors.password && (
                <span className="user-registration-error">
                  {errors.password}
                </span>
              )}
            </div>

            <div className="user-registration-form-group">
              <label className="user-registration-label">
                Confirm Password <span className="required-asterisk">*</span>
              </label>
              <input
                type="password"
                placeholder="Re-enter password"
                value={formData.confirmPassword}
                onChange={(e) => handleInputChange(e, "confirmPassword")}
                className={`user-registration-input ${
                  errors.confirmPassword ? "error" : ""
                }`}
              />
              {errors.confirmPassword && (
                <span className="user-registration-error">
                  {errors.confirmPassword}
                </span>
              )}
            </div>
          </div>

          {/* Form Actions */}
          <div className="user-registration-form-actions">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate("/users")}
              className="user-registration-cancel-btn"
            >
              Cancel
            </Button>
            <Button type="submit" className="user-registration-submit-btn">
              Sign Up
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
