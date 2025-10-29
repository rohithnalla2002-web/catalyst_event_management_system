import React, { useState } from "react";
import "../styles/vendor-registration.css";

export default function VendorRegistration() {
  const [formData, setFormData] = useState({
    businessName: "",
    personName: "",
    email: "",
    emailOtp: "",
    phoneNumber: "",
    mobileOtp: "",
    category: "",
    city: "",
    password: "",
    confirmPassword: "",
    panCard: null,
    registrationDoc: null,
    gstCertificate: null,
  });

  const [errors, setErrors] = useState({});
  const [verification, setVerification] = useState({
    emailVerified: false,
    phoneVerified: false,
    emailOtpSent: false,
    phoneOtpSent: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const categories = [
    "Select Category",
    "Food & Beverage",
    "Hospitality",
    "Entertainment",
    "Event Planning",
    "Catering",
    "Venue",
    "Photography",
    "Music",
    "Decoration",
  ];

  const cities = [
    "Select City",
    "Mumbai",
    "Delhi",
    "Bangalore",
    "Hyderabad",
    "Chennai",
    "Kolkata",
    "Pune",
    "Ahmedabad",
    "Jaipur",
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleFileChange = (e, fieldName) => {
    const file = e.target.files?.[0] || null;
    setFormData((prev) => ({
      ...prev,
      [fieldName]: file,
    }));
  };

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhoneNumber = (phone) => /^[0-9]{10}$/.test(phone.replace(/\D/g, ""));

  const handleSendEmailOtp = () => {
    if (!formData.email) {
      setErrors((prev) => ({ ...prev, email: "Email is required" }));
      return;
    }
    if (!validateEmail(formData.email)) {
      setErrors((prev) => ({ ...prev, email: "Please enter a valid email" }));
      return;
    }
    setVerification((prev) => ({ ...prev, emailOtpSent: true }));
    alert(`OTP sent to ${formData.email}`);
  };

  const handleSendPhoneOtp = () => {
    if (!formData.phoneNumber) {
      setErrors((prev) => ({ ...prev, phoneNumber: "Phone number is required" }));
      return;
    }
    if (!validatePhoneNumber(formData.phoneNumber)) {
      setErrors((prev) => ({ ...prev, phoneNumber: "Please enter a valid 10-digit phone number" }));
      return;
    }
    setVerification((prev) => ({ ...prev, phoneOtpSent: true }));
    alert(`OTP sent to ${formData.phoneNumber}`);
  };

  const handleVerifyEmailOtp = () => {
    if (!formData.emailOtp) {
      setErrors((prev) => ({ ...prev, emailOtp: "OTP is required" }));
      return;
    }
    if (formData.emailOtp.length !== 6 || !/^\d+$/.test(formData.emailOtp)) {
      setErrors((prev) => ({ ...prev, emailOtp: "Please enter a valid 6-digit OTP" }));
      return;
    }
    setVerification((prev) => ({ ...prev, emailVerified: true, emailOtpSent: false }));
    setSuccessMessage("Email verified successfully!");
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const handleVerifyPhoneOtp = () => {
    if (!formData.mobileOtp) {
      setErrors((prev) => ({ ...prev, mobileOtp: "OTP is required" }));
      return;
    }
    if (formData.mobileOtp.length !== 6 || !/^\d+$/.test(formData.mobileOtp)) {
      setErrors((prev) => ({ ...prev, mobileOtp: "Please enter a valid 6-digit OTP" }));
      return;
    }
    setVerification((prev) => ({ ...prev, phoneVerified: true, phoneOtpSent: false }));
    setSuccessMessage("Phone number verified successfully!");
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.businessName.trim()) newErrors.businessName = "Business Name is required";
    if (!formData.personName.trim()) newErrors.personName = "Person Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!validateEmail(formData.email)) newErrors.email = "Invalid email format";
    if (!verification.emailVerified) newErrors.emailVerified = "Email must be verified";
    if (!formData.phoneNumber.trim()) newErrors.phoneNumber = "Phone Number is required";
    else if (!validatePhoneNumber(formData.phoneNumber)) newErrors.phoneNumber = "Invalid phone number";
    if (!verification.phoneVerified) newErrors.phoneVerified = "Phone must be verified";
    if (!formData.category || formData.category === "Select Category") newErrors.category = "Please select a category";
    if (!formData.city || formData.city === "Select City") newErrors.city = "Please select a city";
    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 8) newErrors.password = "Password must be at least 8 characters";
    if (!formData.confirmPassword) newErrors.confirmPassword = "Confirm Password is required";
    else if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "Passwords do not match";
    if (!formData.panCard) newErrors.panCard = "PAN Card is required";
    if (!formData.registrationDoc) newErrors.registrationDoc = "Registration/Ownership Document is required";
    if (!formData.gstCertificate) newErrors.gstCertificate = "GST/VAT Certificate is required";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setSubmitted(true);
    setSuccessMessage("Vendor registration successful! Redirecting...");
    setTimeout(() => {
      window.location.href = "/vendor";
    }, 2000);
  };

  return (
    <div className="vendor-registration-container">
      <div className="vendor-registration-wrapper">
        <div className="vendor-registration-header">
          <h1>Create Vendor Account</h1>
          <p>Fill in the details below to register your business</p>
        </div>

        {successMessage && <div className="success-message"><span>{successMessage}</span></div>}

        <form onSubmit={handleSubmit} className="vendor-form">
          {/* --- Business Information --- */}
          <div className="form-section">
            <h2>Business Information</h2>
            <div className="form-grid">
              <div className="form-group">
                <label>Business Name <span className="required">*</span></label>
                <input
                  type="text"
                  name="businessName"
                  value={formData.businessName}
                  onChange={handleInputChange}
                  placeholder="Enter business name"
                  className={errors.businessName ? "error" : ""}
                />
                {errors.businessName && <span className="error-message">{errors.businessName}</span>}
              </div>

              <div className="form-group">
                <label>Person Name <span className="required">*</span></label>
                <input
                  type="text"
                  name="personName"
                  value={formData.personName}
                  onChange={handleInputChange}
                  placeholder="Enter person name"
                  className={errors.personName ? "error" : ""}
                />
                {errors.personName && <span className="error-message">{errors.personName}</span>}
              </div>
            </div>
          </div>

          {/* (Rest of the form remains same as your original code structure — Contact, OTP, City, Category, Documents, etc.) */}

          <button type="submit" className="submit-button" disabled={submitted}>
            {submitted ? "Creating Account..." : "Create Account"}
          </button>
        </form>
      </div>
    </div>
  );
}
