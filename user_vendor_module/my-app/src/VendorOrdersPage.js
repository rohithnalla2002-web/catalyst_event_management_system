import React, { useEffect, useState } from "react";

function VendorOrdersPage() {
  const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";
  const [tab, setTab] = useState('pending');
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState("");

  const fetchOrders = async (status) => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_BASE}/vendor-orders?status=${encodeURIComponent(status)}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to load orders');
      setOrders(data.orders || []);
    } catch (e) {
      setOrders([]);
      setToast(e.message);
      setTimeout(() => setToast(''), 2000);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders(tab);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  const updateStatus = async (orderId, status) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_BASE}/vendor-orders/${orderId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ status })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to update');
      setToast(status === 'accepted' ? 'Order accepted' : status === 'rejected' ? 'Order rejected' : 'Updated');
      setTimeout(() => setToast(''), 1500);
      fetchOrders(tab);
    } catch (e) {
      setToast(e.message);
      setTimeout(() => setToast(''), 2000);
    }
  };

  return (
    <div className="signup-container">
      {toast && (
        <div className="success-toast" style={{ position: 'fixed', top: 16, left: '50%', transform: 'translateX(-50%)', background: '#10b981', color: '#fff', padding: '10px 16px', borderRadius: 8, boxShadow: '0 8px 24px rgba(0,0,0,0.15)', zIndex: 1000 }}>{toast}</div>
      )}
      <div className="signup-card" style={{ maxWidth: 1000 }}>
        <h2>Orders</h2>
        <div style={{ display: 'flex', gap: 8, margin: '10px 0 16px 0' }}>
          {['pending','accepted','rejected'].map(s => (
            <button
              key={s}
              onClick={() => setTab(s)}
              className="vendor-primary-btn"
              style={{ background: tab===s ? 'linear-gradient(90deg, #7f5af0, #ff5470)' : '#eef2ff', color: tab===s ? '#fff' : '#374151' }}
            >{s.charAt(0).toUpperCase()+s.slice(1)}</button>
          ))}
        </div>

        {loading ? (
          <div style={{ padding: 16 }}>Loading...</div>
        ) : orders.length === 0 ? (
          <div style={{ padding: 16, color: '#6b7280' }}>No {tab} orders.</div>
        ) : (
          <div style={{ display: 'grid', gap: 12 }}>
            {orders.map((o) => (
              <div key={o._id} style={{ border: '1px solid #e5e7eb', borderRadius: 12, padding: 14, boxShadow: '0 6px 16px rgba(0,0,0,0.06)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                  <div>
                    <div style={{ fontWeight: 700 }}>{o.fromName} • {o.fromPhone}</div>
                    <div style={{ color: '#6b7280' }}>{o.fromEmail}</div>
                    <div style={{ marginTop: 8 }}>{o.message}</div>
                    {o.vendorName && <div style={{ marginTop: 6, color: '#6b7280', fontSize: 13 }}>For: {o.vendorName}</div>}
                  </div>
                  {tab === 'pending' && (
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button className="vendor-primary-btn" onClick={() => updateStatus(o._id, 'accepted')}>Accept</button>
                      <button className="vendor-primary-btn" style={{ background: '#fee2e2', color: '#b91c1c' }} onClick={() => updateStatus(o._id, 'rejected')}>Reject</button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default VendorOrdersPage;


