import { useState } from 'react'
import '../css/pages/faq.css'

const FAQ = () => {
  const [openItems, setOpenItems] = useState(new Set())
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [helpfulCounts, setHelpfulCounts] = useState({})

  const faqs = [
    {id:'1', q:'How do I add a new service to my vendor profile?', a:'To add a new service, go to My Services → Click "Add New Service" → Fill in the service details including title, description, pricing, and availability. Upload high-quality images and set your booking preferences before publishing.', cat:'account'},
    {id:'2', q:'What commission rates apply to my bookings?', a:'Our standard commission rate is 10% per booking. Premium vendors may qualify for reduced rates. View your current rates and tier status in Payments → Commission Structure. Volume-based discounts apply automatically.', cat:'billing'},
    {id:'3', q:'How can I manage multiple event bookings on the same day?', a:'Use the Calendar view to manage multiple bookings. You can set buffer times between events, specify preparation time, and block out unavailable times.', cat:'booking'},
    {id:'4', q:'How do I integrate my existing calendar with the platform?', a:'Go to Calendar → Settings → External Calendar Integration. We support Google Calendar, Outlook, and iCal. Once connected, your external events will sync and show.', cat:'technical'},
    {id:'5', q:'When and how do I receive my payments?', a:'Payments are processed every Monday for the previous week\'s completed events. Set up your preferred payout method in Payout Settings.', cat:'billing'},
    {id:'6', q:'How do I handle customer disputes or complaints?', a:'For any customer issues, access Tickets → Create New → Select "Customer Dispute". Attach relevant documentation.', cat:'account'},
    {id:'7', q:'How can I optimize my service listing to get more bookings?', a:'Update your service details in Service Management → Add high-quality photos, detailed descriptions, and clear pricing.', cat:'booking'},
    {id:'8', q:'What happens if I need to cancel a confirmed booking?', a:'While we discourage cancellations, if necessary: Open Bookings → Select booking → Click "Cancel" → Provide reason.', cat:'booking'},
    {id:'9', q:'How do I set up automated responses for inquiries?', a:'Go to Messaging → Templates → Create New. Set up automatic responses for common questions.', cat:'technical'},
    {id:'10', q:'How can I track my service performance and analytics?', a:'Access Analytics → Service Performance to view booking rates, revenue trends, and customer satisfaction scores.', cat:'technical'}
  ]

  const catLabels = {all:'All', account:'Account', billing:'Billing', booking:'Booking', technical:'Technical'}

  const toggleItem = (id) => {
    setOpenItems(prev => {
      const newSet = new Set(prev)
      newSet.has(id) ? newSet.delete(id) : newSet.add(id)
      return newSet
    })
  }

  const markHelpful = (id) => {
    setHelpfulCounts(prev => ({...prev, [id]: (prev[id] || 0) + 1}))
  }

  const copyLink = (id) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.origin + window.location.pathname + `#faq-${id}`)
    } else {
      alert('Clipboard not supported on this browser.')
    }
  }

  const expandAll = () => setOpenItems(new Set(faqs.map(f => f.id)))
  const collapseAll = () => setOpenItems(new Set())

  const filteredFAQs = faqs.filter(faq => {
    const matchesSearch = !searchQuery ||
      faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.a.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = activeCategory === 'all' || faq.cat === activeCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="dashboard-content">
      <div className="content-header">
        <h1>Frequently Asked Questions</h1>
        <p className="faq-small-muted">Find answers, or search quickly to get the help you need.</p>
      </div>

      <div className="faq-header">
        <div className="faq-search-container">
          <div className="faq-search">
            <i className="fas fa-search faq-search-icon"></i>
            <input
              type="search"
              placeholder="Search FAQs, keywords, or topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="faq-search-input"
            />
            {searchQuery && (
              <button className="faq-clear-btn" onClick={() => setSearchQuery('')}>
                <i className="fas fa-times"></i>
              </button>
            )}
          </div>
        </div>

        <div className="faq-controls">
          <button className="btn btn-outline" onClick={expandAll}>Expand all</button>
          <button className="btn btn-outline" onClick={collapseAll}>Collapse all</button>
        </div>
      </div>

      <div className="faq-categories">
        {Object.keys(catLabels).map(cat => (
          <div
            key={cat}
            className={`faq-category ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {catLabels[cat]}
          </div>
        ))}
      </div>

      <div className="faq-list">
        {filteredFAQs.map(faq => (
          <div key={faq.id} className="faq-card" id={`faq-${faq.id}`}>
            <div className="faq-question">
              <h3>{faq.q}</h3>
              <div className="faq-actions">
                <span className="badge">{catLabels[faq.cat]}</span>
                <button onClick={() => copyLink(faq.id)}><i className="fas fa-link"></i></button>
                <button onClick={() => markHelpful(faq.id)}>
                  <i className="fas fa-thumbs-up"></i> {helpfulCounts[faq.id] || ''}
                </button>
                <button onClick={() => toggleItem(faq.id)}>
                  <i className={`fas fa-chevron-${openItems.has(faq.id) ? 'up' : 'down'}`}></i>
                </button>
              </div>
            </div>
            {openItems.has(faq.id) && <div className="faq-answer">{faq.a}</div>}
          </div>
        ))}
      </div>
    </div>
  )
}

export default FAQ
