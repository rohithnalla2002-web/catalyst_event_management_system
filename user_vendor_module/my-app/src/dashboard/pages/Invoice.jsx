import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import '../css/pages/invoice.css'

const Invoice = () => {
  const [searchParams] = useSearchParams()
  const client = searchParams.get('client')
  const paymentId = searchParams.get('paymentId')
  const [invoices, setInvoices] = useState([])

  useEffect(() => {
    const formatCurrency = (v) => {
      return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD'}).format(v)
    }

    const buildInvoice = (out) => {
      return {
        invoiceNumber: out.invoiceNumber,
        date: out.date,
        billToName: out.billToName,
        billToEmail: out.billToEmail,
        billToAddress: out.billToAddress,
        eventName: out.eventName,
        eventDate: out.eventDate,
        items: out.items || [],
        subtotal: out.subtotal || 0,
        tax: out.tax || 0,
        total: out.total || 0,
        notes: out.notes || ''
      }
    }

    const loadedInvoices = []

    if (client) {
      let payments = []
      try {
        payments = JSON.parse(localStorage.getItem('paymentsReceived') || '[]')
      } catch (e) {
        payments = []
      }
      
      const matches = payments.filter(p => 
        (p.clientName && p.clientName.toLowerCase().includes(client.toLowerCase())) ||
        (p.clientEmail && p.clientEmail.toLowerCase().includes(client.toLowerCase()))
      )

      if (matches.length) {
        matches.forEach((p, idx) => {
          const subtotal = p.amount || 0
          const tax = 0
          const total = subtotal + tax
          const invoice = buildInvoice({
            invoiceNumber: p.id || `RCPT-${idx + 1}`,
            date: new Date().toISOString().slice(0, 10),
            billToName: p.clientName || client,
            billToEmail: p.clientEmail || '',
            billToAddress: p.location || '',
            eventName: p.serviceName || p.description || 'Service',
            eventDate: p.date || '',
            items: [{ desc: p.description || p.serviceName || 'Service', qty: 1, unit: subtotal }],
            subtotal,
            tax,
            total,
            notes: p.notes || ''
          })
          loadedInvoices.push(invoice)
        })
      }
    }

    if (paymentId) {
      try {
        const payments = JSON.parse(localStorage.getItem('paymentsReceived') || '[]')
        const p = payments.find((x) => x.id === paymentId)
        if (p) {
          const invoice = buildInvoice({
            invoiceNumber: p.id || paymentId,
            date: new Date().toISOString().slice(0, 10),
            billToName: p.clientName || p.client || '',
            billToEmail: p.clientEmail || '',
            billToAddress: p.location || '',
            eventName: p.serviceName || p.description || '',
            eventDate: p.date || '',
            items: [{ desc: p.description || p.serviceName || 'Service', qty: 1, unit: Number(p.amount) || 0 }],
            subtotal: Number(p.amount) || 0,
            tax: Number(p.tax) || 0,
            total: Number(p.amount) || 0,
            notes: p.notes || ''
          })
          loadedInvoices.push(invoice)
        }
      } catch (e) {
        console.warn('paymentId render error', e)
      }
    }

    if (loadedInvoices.length === 0) {
      const sample = buildInvoice({
        invoiceNumber: 'INV-0001',
        date: new Date().toISOString().slice(0, 10),
        billToName: client || 'Client Name',
        billToEmail: 'client@example.com',
        billToAddress: 'Address',
        eventName: 'Service',
        eventDate: 'Date',
        items: [{ desc: 'Service Example', qty: 1, unit: 1200 }],
        subtotal: 1200,
        tax: 0,
        total: 1200
      })
      loadedInvoices.push(sample)
    }

    setInvoices(loadedInvoices)
  }, [client, paymentId])

  const formatCurrency = (v) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD'}).format(v)
  }

  const handlePrint = () => {
    window.print()
  }

  const handleClose = () => {
    window.close()
  }

  return (
    <div className="invoice-container">
      <div className="invoice-actions">
        <button className="btn btn-outline" onClick={handleClose}>Close</button>
        <button className="btn btn-primary" onClick={handlePrint}>Print All / Download</button>
      </div>

      <div className="invoice-list-container">
        {invoices.map((invoice, idx) => (
          <div key={idx} className="invoice-wrapper">
            <div className="invoice-stamp">COMPANY</div>
            
            <div className="invoice-header">
              <div className="company-logo">
                <div>
                  <div className="company-logo-name">Pink Events Co.</div>
                  <div className="company-logo-address">
                    123 Market Street, Suite 4<br/>
                    Citytown, ST 12345<br/>
                    support@pinkevents.co | +1 (555) 123-4567
                  </div>
                </div>
              </div>
              <div className="invoice-meta">
                <div className="invoice-title">RECEIPT</div>
                <div>Receipt #: <strong>{invoice.invoiceNumber}</strong></div>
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
  )
}

export default Invoice

