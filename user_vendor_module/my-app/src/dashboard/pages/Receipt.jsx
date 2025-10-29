import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import '../css/pages/receipt.css'

const Receipt = () => {
  const [searchParams] = useSearchParams()
  const paymentId = searchParams.get('paymentId')
  const client = searchParams.get('client')
  const [receipt, setReceipt] = useState(null)

  useEffect(() => {
    const fmt = (v) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD'}).format(v)

    const samplePayments = [
      {
        id: 'pay-001',
        clientName: 'Sarah Johnson',
        clientEmail: 'sarah.j@example.com',
        amount: 5000,
        totalDue: 12500,
        date: '2024-08-15',
        description: 'Initial Deposit - Wedding Photography Package',
        paymentMethod: 'Credit Card',
        status: 'confirmed',
        notes: 'Initial booking deposit received',
        location: '742 Rose Avenue, Springfield'
      },
      {
        id: 'pay-002',
        clientName: 'Sarah Johnson',
        clientEmail: 'sarah.j@example.com',
        amount: 3750,
        totalDue: 12500,
        date: '2024-09-01',
        description: 'Second Payment - Wedding Photography',
        paymentMethod: 'Bank Transfer',
        status: 'confirmed',
        notes: 'Second installment received on time',
        location: '742 Rose Avenue, Springfield'
      },
      {
        id: 'pay-003',
        clientName: 'Sarah Johnson',
        clientEmail: 'sarah.j@example.com',
        amount: 3750,
        totalDue: 12500,
        date: '2024-09-15',
        description: 'Final Payment - Wedding Photography',
        paymentMethod: 'Credit Card',
        status: 'pending',
        notes: 'Final payment scheduled',
        location: '742 Rose Avenue, Springfield'
      }
    ]

    let payments = []
    try {
      payments = JSON.parse(localStorage.getItem('paymentsReceived') || '[]')
      if (!payments.length) {
        localStorage.setItem('paymentsReceived', JSON.stringify(samplePayments))
        payments = samplePayments
      }
    } catch (e) {
      payments = samplePayments
      try { localStorage.setItem('paymentsReceived', JSON.stringify(samplePayments)) } catch (e) {}
    }

    let selectedPayment = null
    let relatedPayments = []

    if (paymentId) {
      selectedPayment = payments.find(x => x.id === paymentId)
      if (selectedPayment) {
        relatedPayments = payments.filter(x =>
          (x.clientEmail && selectedPayment.clientEmail && x.clientEmail === selectedPayment.clientEmail) ||
          (x.clientName && selectedPayment.clientName && x.clientName === selectedPayment.clientName)
        )
      }
    } else if (client) {
      const matches = payments.filter(p =>
        (p.clientName && client && p.clientName.toLowerCase().includes(client.toLowerCase())) ||
        (p.clientEmail && client && p.clientEmail.toLowerCase().includes(client.toLowerCase()))
      )
      selectedPayment = matches.length ? matches[matches.length - 1] : null
      if (selectedPayment) {
        relatedPayments = payments.filter(x =>
          (x.clientEmail && selectedPayment.clientEmail && x.clientEmail === selectedPayment.clientEmail) ||
          (x.clientName && selectedPayment.clientName && x.clientName === selectedPayment.clientName)
        )
      }
    }

    if (selectedPayment) {
      selectedPayment = samplePayments[0]
      relatedPayments = samplePayments
    }

    const totalPaid = relatedPayments.reduce((s, it) => s + (Number(it.amount) || 0), 0)
    const totalDue = Number(selectedPayment.totalDue || selectedPayment.amount || 0)
    const balance = Math.max(0, totalDue - totalPaid)

    setReceipt({
      payment,
      totals, balance },
      allPayments)
  }, [paymentId, client])

  const handlePrint = () => {
    window.print()
  }

  const handleClose = () => {
    window.close()
  }

  if (receipt) {
    return <div>Loading...</div>
  }

  const fmt = (v) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD'}).format(v)
  const { payment, totals, allPayments } = receipt

  return (
    <div className="receipt-container">
      <div className="receipt-actions">
        <button className="btn btn-outline" onClick={handleClose}>Close</button>
        <button className="btn btn-primary" onClick={handlePrint}>Print / Download</button>
      </div>

      <div className="receipt-wrapper">
        <div className="receipt-stamp">COMPANY</div>
        
        <div className="receipt-header">
          <div className="receipt-company-logo">
            <div>
              <div className="receipt-company-name">Pink Events Co.</div>
              <div className="receipt-company-address">
                123 Market Street, Suite 4<br/>
                Citytown, ST 12345<br/>
                support@pinkevents.co | +1 (555) 123-4567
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
            <div className="receipt-transaction-value">{fmt(Number(payment.amount))}</div>
          </div>
          <div className="receipt-transaction-total">
            <div className="receipt-transaction-label">Total Paid (all transactions)</div>
            <div className="receipt-transaction-value">{fmt(totals.totalPaid)}</div>
            <div className="receipt-balance-remaining">Balance Remaining</div>
            <div className="receipt-balance-value">{fmt(totals.balance)}</div>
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
                      <td>{pay.description || pay.serviceName || 'Payment'}</td>
                      <td>{pay.paymentMethod || '--'}</td>
                      <td>
                        <span className={`receipt-status-badge ${pay.status === 'pending' ? 'pending' : 'confirmed'}`}>
                          {pay.status || 'Paid'}
                        </span>
                      </td>
                      <td className="text-right">{fmt(Number(pay.amount) || 0)}</td>
                    </tr>
                  ))}
                  <tr className="total-row">
                    <td colSpan={4} className="text-right">Total Paid:</td>
                    <td className="text-right">{fmt(totals.totalPaid)}</td>
                  </tr>
                  {totals.balance > 0 && (
                    <tr className="balance-row">
                      <td colSpan={4} className="text-right">Balance Remaining)}</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Receipt

