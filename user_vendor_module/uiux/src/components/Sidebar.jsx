import { useState } from 'react'
import { Link } from 'react-router-dom'

const Sidebar = ({ open, onClose }) => {
  const [openSubmenus, setOpenSubmenus] = useState(new Set())

  const toggleSubmenu = (menuName) => {
    setOpenSubmenus(prev => {
      const newSet = new Set(prev)
      if (newSet.has(menuName)) {
        newSet.delete(menuName)
      } else {
        newSet.add(menuName)
      }
      return newSet
    })
  }

  return (
    <aside className={`sidebar ${open ? 'active' : ''}`} onClick={onClose}>
      <div className="sidebar-header">
        <h3>Event Vendor</h3>
      </div>
      <ul className="sidebar-menu">
        <li>
          <Link to="/" onClick={() => onClose()}>
            <i className="fas fa-home"></i><span>Dashboard</span>
          </Link>
        </li>
        
        {/* Bookings with submenu */}
        <li className={`has-submenu ${openSubmenus.has('bookings') ? 'open' : ''}`}>
          <a href="#" onClick={(e) => { e.preventDefault(); toggleSubmenu('bookings') }}>
            <i className="fas fa-clipboard-list"></i><span>Bookings</span>
          </a>
          <ul className="submenu">
            <li><Link to="/bookings" onClick={() => onClose()}><i className="fas fa-list"></i><span>Orders</span></Link></li>
            <li><Link to="/calendar" onClick={() => onClose()}><i className="fas fa-calendar-alt"></i><span>Calendar</span></Link></li>
            <li><Link to="/upcoming-events" onClick={() => onClose()}><i className="fas fa-hourglass-start"></i><span>Upcoming Events</span></Link></li>
            <li><Link to="/ongoing-events" onClick={() => onClose()}><i className="fas fa-spinner"></i><span>Ongoing Events</span></Link></li>
            <li><Link to="/completed-events" onClick={() => onClose()}><i className="fas fa-check-circle"></i><span>Completed Events</span></Link></li>
          </ul>
        </li>
        
        {/* My Services */}
        <li><Link to="/services" onClick={() => onClose()}>
          <i className="fas fa-concierge-bell"></i><span>My Services</span>
        </Link></li>
        
        {/* Finance */}
        <li className={`has-submenu ${openSubmenus.has('finance') ? 'open' : ''}`}>
          <a href="#" onClick={(e) => { e.preventDefault(); toggleSubmenu('finance') }}>
            <i className="fas fa-credit-card"></i><span>Finance</span>
          </a>
          <ul className="submenu">
            <li><Link to="/payments" onClick={() => onClose()}><i className="fas fa-money-bill"></i><span>Payments & Transactions</span></Link></li>
            <li><Link to="/expenses" onClick={() => onClose()}><i className="fas fa-file-invoice-dollar"></i><span>Expenses</span></Link></li>
            <li><Link to="/subscription" onClick={() => onClose()}><i className="fas fa-star"></i><span>Subscriptions</span></Link></li>
            <li><Link to="/payout-settings" onClick={() => onClose()}><i className="fas fa-credit-card"></i><span>Accepted Payment Methods</span></Link></li>
          </ul>
        </li>

        {/* Analytics */}
        <li className={`has-submenu ${openSubmenus.has('analytics') ? 'open' : ''}`}>
          <a href="#" onClick={(e) => { e.preventDefault(); toggleSubmenu('analytics') }}>
            <i className="fas fa-chart-line"></i><span>Analytics</span>
          </a>
          <ul className="submenu">
            <li><Link to="/analytics" onClick={() => onClose()}><i className="fas fa-chart-bar"></i><span>Performance Metrics</span></Link></li>
            <li><Link to="/service-performance" onClick={() => onClose()}><i className="fas fa-chart-pie"></i><span>Service Performance</span></Link></li>
            <li><Link to="/feedback-analysis" onClick={() => onClose()}><i className="fas fa-comments"></i><span>Feedback Analysis</span></Link></li>
            <li><Link to="/general-ledger" onClick={() => onClose()}><i className="fas fa-book"></i><span>General Ledger</span></Link></li>
          </ul>
        </li>

        {/* Messaging */}
        <li><Link to="/messaging" onClick={() => onClose()}>
          <i className="fas fa-comments"></i><span>Messaging</span>
        </Link></li>
        
        {/* Support */}
        <li className={`has-submenu ${openSubmenus.has('support') ? 'open' : ''}`}>
          <a href="#" onClick={(e) => { e.preventDefault(); toggleSubmenu('support') }}>
            <i className="fas fa-life-ring"></i><span>Support</span>
          </a>
          <ul className="submenu">
            <li><Link to="/contact" onClick={() => onClose()}><i className="fas fa-address-card"></i><span>Contact Support</span></Link></li>
            <li><Link to="/faq" onClick={() => onClose()}><i className="fas fa-question-circle"></i><span>FAQ</span></Link></li>
            <li><Link to="/guide" onClick={() => onClose()}><i className="fas fa-book-open"></i><span>Guide</span></Link></li>
            <li><Link to="/tickets" onClick={() => onClose()}><i className="fas fa-ticket-alt"></i><span>Support Tickets</span></Link></li>
          </ul>
        </li>

        {/* Logout */}
        <li>
          <a href="#" onClick={(e) => { e.preventDefault(); alert('Logout functionality'); }}>
            <i className="fas fa-sign-out-alt"></i><span>Logout</span>
          </a>
        </li>
      </ul>
    </aside>
  )
}

export default Sidebar
