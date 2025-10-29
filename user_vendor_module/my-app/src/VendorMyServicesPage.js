import React, { useEffect, useState } from "react";

function VendorMyServicesPage() {
  const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";
  const [services, setServices] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    fetch(API_BASE + "/vendor-services/mine", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((d) => setServices(d.services || []));
  }, [API_BASE]);

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h2>My Services</h2>
        {services.length === 0 ? (
          <p className="signup-subtitle">No services yet.</p>
        ) : (
          <ul>
            {services.map((s) => (
              <li key={s._id} style={{ marginBottom: 8 }}>
                <strong>{s.name}</strong> — {s.type} — {s.city}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default VendorMyServicesPage;


