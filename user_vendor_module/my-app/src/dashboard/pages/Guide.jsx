import '../css/pages/guide.css'

const Guide = () => {
  const guides = [
    { 
      icon: 'fa-calendar-check', 
      title: 'Accept Orders', 
      description: 'Learn how to accept and manage booking requests',
      image: 'guide_accept_order.svg' 
    },
    { 
      icon: 'fa-concierge-bell', 
      title: 'Add Service', 
      description: 'Create new services and manage your offerings',
      image: 'guide_add_service.svg' 
    },
    { 
      icon: 'fa-dollar-sign', 
      title: 'Add Expense', 
      description: 'Track and manage your business expenses',
      image: 'guide_add_expense.svg' 
    },
    { 
      icon: 'fa-file-invoice', 
      title: 'Download Invoice', 
      description: 'Generate and download invoices',
      image: 'guide_download_invoice.svg' 
    },
  ]

  return (
    <div className="dashboard-content">
      <div className="content-header">
        <div>
          <h1>Guide</h1>
          <p>Learn how to use all features of the dashboard</p>
        </div>
      </div>

      <div className="grid-container col-3">
        {guides.map((guide, idx) => (
          <div key={idx} className="card guide-card">
            <div className="guide-card-icon">
              <i className={`fas ${guide.icon}`}></i>
            </div>
            <h3 className="guide-card-title">{guide.title}</h3>
            <p className="guide-card-description">{guide.description}</p>
            <button className="btn btn-primary guide-card-button">
              View Guide
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Guide
