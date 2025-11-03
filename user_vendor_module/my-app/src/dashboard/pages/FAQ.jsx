import { useState, useEffect } from 'react'
import '../css/pages/faq.css'
import { usePopup } from '../../utils/popup'

const FAQ = () => {
  const [openItems, setOpenItems] = useState(new Set())
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [helpfulCounts, setHelpfulCounts] = useState({})
  const [faqs, setFaqs] = useState([])
  const [loading, setLoading] = useState(true)
  const { showWarning } = usePopup()
  
  const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:4000/api'

  useEffect(() => {
    fetchFAQs()
  }, [])

  const fetchFAQs = async () => {
    try {
      console.log('Fetching FAQs from:', `${API_BASE}/faqs`)
      const response = await fetch(`${API_BASE}/faqs`)
      const data = await response.json()
      console.log('FAQ API Response:', data)
      console.log('Number of FAQs received:', data.faqs?.length || 0)
      
      if (data.faqs) {
        // Transform database data to match the UI format
        const transformedFAQs = data.faqs.map(faq => ({
          id: faq._id,
          q: faq.question,
          a: faq.answer,
          cat: faq.category
        }))
        console.log('Transformed FAQs:', transformedFAQs)
        setFaqs(transformedFAQs)
        
        // Initialize helpful counts from database
        const counts = {}
        data.faqs.forEach(faq => {
          counts[faq._id] = faq.helpfulCount || 0
        })
        setHelpfulCounts(counts)
      } else {
        console.log('No FAQs in response data')
      }
    } catch (error) {
      console.error('Error fetching FAQs:', error)
      // Fallback to empty array on error
      setFaqs([])
    } finally {
      setLoading(false)
    }
  }

  const catLabels = {all:'All', account:'Account', billing:'Billing', booking:'Booking', technical:'Technical'}

  const toggleItem = (id) => {
    setOpenItems(prev => {
      const newSet = new Set(prev)
      newSet.has(id) ? newSet.delete(id) : newSet.add(id)
      return newSet
    })
  }

  const markHelpful = async (id) => {
    try {
      const response = await fetch(`${API_BASE}/faqs/${id}/helpful`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      })
      const data = await response.json()
      if (data.helpfulCount !== undefined) {
        setHelpfulCounts(prev => ({...prev, [id]: data.helpfulCount}))
      } else {
        // Fallback: increment locally
        setHelpfulCounts(prev => ({...prev, [id]: (prev[id] || 0) + 1}))
      }
    } catch (error) {
      console.error('Error marking helpful:', error)
      // Fallback: increment locally
      setHelpfulCounts(prev => ({...prev, [id]: (prev[id] || 0) + 1}))
    }
  }

  const copyLink = (id) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.origin + window.location.pathname + `#faq-${id}`)
    } else {
      showWarning('Clipboard not supported on this browser.', 'Clipboard Unavailable')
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

  if (loading) {
    return (
      <div className="dashboard-content">
        <div className="content-header">
          <h1>Frequently Asked Questions</h1>
          <p className="faq-small-muted">Loading FAQs...</p>
        </div>
      </div>
    )
  }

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
