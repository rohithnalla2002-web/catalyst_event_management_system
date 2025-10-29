import React, { useState, useEffect } from 'react';
import './dashboard/css/pages/receipt.css';

const ReceiptPage = () => {
  const [receipt, setReceipt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [vendorInfo, setVendorInfo] = useState({
    businessName: '',
    address: '',
    email: '',
    phone: ''
  });
  const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";

  useEffect(() => {
    const fetchReceiptData = async () => {
      try {
        const urlParams = new URLSearchParams(window.location.search);
        const paymentId = urlParams.get('paymentId');
        const orderId = urlParams.get('orderId');

        if (paymentId) {
          // Fetch payment details from vendor payments endpoint
          const token = localStorage.getItem('token');
          const paymentsRes = await fetch(`${API_BASE}/vendor/payments`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          
          if (paymentsRes.ok) {
            const paymentsData = await paymentsRes.json();
            const allPayments = paymentsData.payments || [];
            const payment = allPayments.find(p => p._id === paymentId);
            
            if (!payment) {
              setLoading(false);
              return;
            }
            
            // Get vendor info - fetch from vendor endpoint
            const vendorRes = await fetch(`${API_BASE}/vendor/me`, {
              headers: { Authorization: `Bearer ${token}` }
            });
            
            if (vendorRes.ok) {
              const vendorData = await vendorRes.json();
              const vendor = vendorData.vendor;
              setVendorInfo({
                businessName: vendor.businessName || vendor.contactName || 'Vendor',
                address: `${vendor.city || ''}${vendor.state ? ', ' + vendor.state : ''}`.trim() || vendor.location || '',
                email: vendor.email || '',
                phone: vendor.phone || ''
              });
            }
            
            // Get related payments for this specific booking/event from allPayments
            const relatedPayments = allPayments.filter(p => {
              // Filter by bookingId to get only payments for this specific event
              if (typeof p.bookingId === 'object' && p.bookingId !== null) {
                return String(p.bookingId._id) === String(orderId)
              }
              return String(p.bookingId) === String(orderId)
            });
            
            // Fetch booking details for price
            const orderRes = await fetch(`${API_BASE}/vendor-orders/${orderId}`, {
              headers: { Authorization: `Bearer ${token}` }
            });
            
            let totalDue = Number(payment.amount) || 0;
            let order = null;
            if (orderRes.ok) {
              const orderData = await orderRes.json();
              order = orderData.order;
              totalDue = Number(order.vendorServiceId?.price) || Number(payment.amount) || 0;
            }
            
            const totalPaid = relatedPayments
              .filter(p => p.paymentStatus === 'Successful')
              .reduce((sum, p) => sum + (Number(p.amount) || 0), 0);
            const balance = Math.max(0, totalDue - totalPaid);
            
            setReceipt({
              payment: {
                id: payment._id || paymentId,
                clientName: payment.userId?.name || payment.userName || 'Client',
                clientEmail: payment.userId?.email || payment.userEmail || '',
                amount: Number(payment.amount) || 0,
                date: new Date(payment.createdAt).toISOString().slice(0, 10),
                description: order?.vendorServiceId?.name || payment.description || 'Service',
                paymentMethod: payment.paymentMode || 'N/A',
                status: payment.paymentStatus || 'confirmed',
                notes: payment.notes || 'Thank you for your payment.',
                location: payment.userId?.address || ''
              },
              totals: {
                totalPaid,
                balance
              },
              allPayments: relatedPayments.map(p => ({
                id: p._id,
                clientName: p.userId?.name || 'Client',
                clientEmail: p.userId?.email || '',
                amount: Number(p.amount) || 0,
                date: new Date(p.createdAt).toISOString().slice(0, 10),
                description: p.bookingId?.vendorServiceId?.name || p.description || 'Service',
                paymentMethod: p.paymentMode || 'N/A',
                status: p.paymentStatus || 'confirmed'
              }))
            });
          }
        } else if (orderId) {
          // Fetch order details for receipt
          const token = localStorage.getItem('token');
          const res = await fetch(`${API_BASE}/user/orders/${orderId}`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          
          if (res.ok) {
            const data = await res.json();
            const order = data.order;
            
            // Extract vendor details from the order
            if (order.vendorId) {
              const vendor = order.vendorId;
              setVendorInfo({
                businessName: vendor.businessName || vendor.contactName || 'Vendor',
                address: `${vendor.city || ''}${vendor.state ? ', ' + vendor.state : ''}`.trim() || vendor.location || '',
                email: vendor.email || '',
                phone: vendor.phone || ''
              });
            }
            
            setReceipt({
              payment: {
                id: order._id,
                clientName: order.fromName || 'Client',
                clientEmail: order.fromEmail || '',
                amount: Number(order.advanceAmount) || Number(order.vendorServiceId?.price) || 0,
                date: new Date(order.createdAt).toISOString().slice(0, 10),
                description: order.vendorServiceId?.name || 'Service',
                paymentMethod: 'N/A',
                status: order.advancePaid ? 'confirmed' : 'pending',
                notes: order.message || 'Thank you for your payment.',
                location: ''
              },
              totals: {
                totalPaid: Number(order.advanceAmount) || 0,
                balance: Math.max(0, (Number(order.vendorServiceId?.price) || 0) - (Number(order.advanceAmount) || 0))
              },
              allPayments: []
            });
          }
        }
      } catch (error) {
        console.error('Error fetching receipt data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchReceiptData();
  }, [API_BASE]);

  const formatCurrency = (v) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(v);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleClose = () => {
    window.history.back();
  };

  if (loading) {
    return <div className="receipt-container">Loading receipt...</div>;
  }

  if (!receipt) {
    return <div className="receipt-container">No receipt data available</div>;
  }

  const { payment, totals, allPayments } = receipt;

  return (
    <div className="receipt-container">
      <div className="receipt-actions">
        <button className="btn btn-outline" onClick={handleClose}>Close</button>
        <button className="btn btn-primary" onClick={handlePrint}>Print / Download</button>
      </div>

      <div className="receipt-wrapper">
        <div className="receipt-stamp">
          <img src="/logo.png" alt="Logo" className="receipt-logo-watermark" />
        </div>
        
        <div className="receipt-header">
          <div className="receipt-company-logo">
            <div>
              <div className="receipt-company-name">{vendorInfo.businessName}</div>
              <div className="receipt-company-address">
                {vendorInfo.address}<br/>
                {vendorInfo.email ? `${vendorInfo.email}` : ''}
                {vendorInfo.email && vendorInfo.phone ? ' | ' : ''}
                {vendorInfo.phone || ''}
              </div>
            </div>
          </div>
          <div className="receipt-meta">
            <div className="receipt-title">RECEIPT</div>
            <div>Receipt #: <strong>{payment.id}</strong></div>
            <div>Date: <span>{payment.date}</span></div>
          </div>
        </div>

        <hr className="receipt-divider" />

        <div className="receipt-bill-to">
          <div>
            <div className="receipt-section-title">Bill To</div>
            <div>{payment.clientName}</div>
            <div className="receipt-section-value">{payment.clientEmail}</div>
            <div className="receipt-section-value address">{payment.location}</div>
          </div>
          <div>
            <div className="receipt-section-title">Event</div>
            <div>{payment.description}</div>
            <div className="receipt-section-value">{payment.date}</div>
          </div>
        </div>

        <div className="receipt-transaction-summary">
          <div>
            <div className="receipt-transaction-label">Transaction</div>
            <div className="receipt-transaction-value">{formatCurrency(Number(payment.amount))}</div>
          </div>
          <div className="receipt-transaction-total">
            <div className="receipt-transaction-label">Total Paid (all transactions)</div>
            <div className="receipt-transaction-value">{formatCurrency(totals.totalPaid)}</div>
            <div className="receipt-balance-remaining">Balance Remaining</div>
            <div className="receipt-balance-value">{formatCurrency(totals.balance)}</div>
          </div>
        </div>

        <div className="receipt-notes-section">
          <div className="receipt-notes-label">Notes</div>
          <div className="receipt-notes-text">{payment.notes || 'Thank you for your payment.'}</div>
        </div>

        {allPayments && allPayments.length > 0 && (
          <>
            <hr className="receipt-history-divider" />
            <div className="receipt-history-section">
              <h3 className="receipt-history-title">Payment History</h3>
              <table className="receipt-history-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Description</th>
                    <th>Payment Method</th>
                    <th>Status</th>
                    <th className="text-right">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {allPayments.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map((pay, idx) => (
                    <tr key={idx}>
                      <td>{new Date(pay.date).toLocaleDateString()}</td>
                      <td>{pay.description || 'Payment'}</td>
                      <td>{pay.paymentMethod || '--'}</td>
                      <td>
                        <span className={`receipt-status-badge ${pay.status === 'pending' ? 'pending' : 'confirmed'}`}>
                          {pay.status || 'Paid'}
                        </span>
                      </td>
                      <td className="text-right">{formatCurrency(Number(pay.amount) || 0)}</td>
                    </tr>
                  ))}
                  <tr className="total-row">
                    <td colSpan={4} className="text-right">Total Paid:</td>
                    <td className="text-right">{formatCurrency(totals.totalPaid)}</td>
                  </tr>
                  {totals.balance > 0 && (
                    <tr className="balance-row">
                      <td colSpan={4} className="text-right">Balance Remaining:</td>
                      <td className="text-right">{formatCurrency(totals.balance)}</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ReceiptPage;

