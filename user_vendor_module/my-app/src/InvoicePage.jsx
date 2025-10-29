import React, { useState, useEffect } from 'react';
import './dashboard/css/pages/invoice.css';

const InvoicePage = () => {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [vendorInfo, setVendorInfo] = useState({
    businessName: '',
    address: '',
    email: '',
    phone: ''
  });
  const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";

  useEffect(() => {
    const fetchInvoiceData = async () => {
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
            
            // Get vendor info from the order
            const orderRes = await fetch(`${API_BASE}/vendor-orders/${orderId}`, {
              headers: { Authorization: `Bearer ${token}` }
            });
            
            if (orderRes.ok) {
              const orderData = await orderRes.json();
              const order = orderData.order;
              
              // Get vendor info - we need to get it from the logged in vendor since we're in vendor dashboard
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
            
            const invoice = {
              invoiceNumber: payment._id || paymentId,
              date: new Date(payment.createdAt).toISOString().slice(0, 10),
              billToName: payment.userId?.name || payment.userName || 'Client',
              billToEmail: payment.userId?.email || payment.userEmail || '',
              billToAddress: payment.userId?.address || '',
              eventName: order.vendorServiceId?.name || payment.description || 'Service',
              eventDate: order.eventDate || '',
              items: [{
                desc: order.vendorServiceId?.name || payment.description || 'Service',
                qty: 1,
                unit: Number(order.vendorServiceId?.price) || Number(order.totalAmount) || Number(payment.amount) || 0
              }],
              subtotal: Number(order.vendorServiceId?.price) || Number(order.totalAmount) || Number(payment.amount) || 0,
              tax: Number(order.tax) || 0,
              total: Number(order.vendorServiceId?.price) || Number(order.totalAmount) || Number(payment.amount) || 0,
              notes: payment.notes || 'Thank you for your payment.'
            };
            
            setInvoices([invoice]);
          }
          }
        } else if (orderId) {
          // Fetch order details for invoice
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
            
            const invoice = {
              invoiceNumber: order._id,
              date: new Date(order.createdAt).toISOString().slice(0, 10),
              billToName: order.fromName || 'Client',
              billToEmail: order.fromEmail || '',
              billToAddress: '',
              eventName: order.vendorServiceId?.name || 'Service',
              eventDate: order.eventDate || '',
              items: [{
                desc: order.vendorServiceId?.name || 'Service',
                qty: 1,
                unit: Number(order.vendorServiceId?.price) || Number(order.advanceAmount) || 0
              }],
              subtotal: Number(order.advanceAmount) || Number(order.vendorServiceId?.price) || 0,
              tax: 0,
              total: Number(order.advanceAmount) || Number(order.vendorServiceId?.price) || 0,
              notes: order.message || 'Invoice for service booking.'
            };
            
            setInvoices([invoice]);
          }
        }
      } catch (error) {
        console.error('Error fetching invoice data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchInvoiceData();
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
    return <div className="invoice-container">Loading invoice...</div>;
  }

  return (
    <div className="invoice-container">
      <div className="invoice-actions">
        <button className="btn btn-outline" onClick={handleClose}>Close</button>
        <button className="btn btn-primary" onClick={handlePrint}>Print / Download</button>
      </div>

      <div className="invoice-list-container">
        {invoices.map((invoice, idx) => (
          <div key={idx} className="invoice-wrapper">
            <div className="invoice-stamp">
              <img src="/logo.png" alt="Logo" className="invoice-logo-watermark" />
            </div>
            
            <div className="invoice-header">
              <div className="company-logo">
                <div>
                  <div className="company-logo-name">{vendorInfo.businessName}</div>
                  <div className="company-logo-address">
                    {vendorInfo.address}<br/>
                    {vendorInfo.email ? `${vendorInfo.email}` : ''}
                    {vendorInfo.email && vendorInfo.phone ? ' | ' : ''}
                    {vendorInfo.phone || ''}
                  </div>
                </div>
              </div>
              <div className="invoice-meta">
                <div className="invoice-title">INVOICE</div>
                <div>Invoice #: <strong>{invoice.invoiceNumber}</strong></div>
                <div>Date: <span>{invoice.date}</span></div>
              </div>
            </div>

            <hr className="invoice-divider" />

            <div className="invoice-bill-to">
              <div>
                <div className="invoice-section-title">Bill To</div>
                <div>{invoice.billToName}</div>
                <div className="invoice-section-value">{invoice.billToEmail}</div>
                <div className="invoice-section-address">{invoice.billToAddress}</div>
              </div>
              <div>
                <div className="invoice-section-title">Event</div>
                <div>{invoice.eventName}</div>
                <div className="invoice-section-value">{invoice.eventDate}</div>
              </div>
            </div>

            <div className="invoice-line-items">
              <table className="invoice-table">
                <thead>
                  <tr>
                    <th>Description</th>
                    <th>Qty</th>
                    <th className="text-right">Unit</th>
                    <th className="text-right">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {invoice.items.map((item, i) => (
                    <tr key={i}>
                      <td>{item.desc}</td>
                      <td>{item.qty}</td>
                      <td className="text-right">{formatCurrency(item.unit)}</td>
                      <td className="text-right">{formatCurrency(item.qty * item.unit)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan={3} className="text-right">Subtotal</td>
                    <td className="text-right">{formatCurrency(invoice.subtotal)}</td>
                  </tr>
                  <tr>
                    <td colSpan={3} className="text-right">Tax</td>
                    <td className="text-right">{formatCurrency(invoice.tax)}</td>
                  </tr>
                  <tr className="invoice-total-row">
                    <td colSpan={3} className="text-right">Total</td>
                    <td className="text-right">{formatCurrency(invoice.total)}</td>
                  </tr>
                </tfoot>
              </table>
            </div>

            <div className="invoice-notes-section">
              <div className="invoice-notes-label">Notes</div>
              <div className="invoice-notes-text">
                {invoice.notes || 'Thank you for your payment.'}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InvoicePage;

