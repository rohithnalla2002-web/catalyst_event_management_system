import { Link } from 'react-router-dom'


const TopNavbar = ({ onMenuClick }) => {
  return (
    <nav className="top-navbar">
      <button className="sidebar-toggle d-md-none" onClick={onMenuClick}>
        <i className="fas fa-bars"></i>
      </button>
      
      <div className="search-bar">
        <i className="fas fa-search"></i>
        <input type="text" placeholder="Search..." />
      </div>
      
      <div className="user-menu">
        <Link to="/tickets" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '0 16px', color: 'inherit', textDecoration: 'none' }}>
          <i className="fas fa-life-ring"></i>
          <span>Support</span>
        </Link>
        <div className="notification-icon">
          <i className="fas fa-bell"></i>
          <span className="notification-badge">3</span>
        </div>
        
        <div className="user-profile">
          <div className="user-avatar">
            <img src="https://randomuser.me/api/portraits/women/65.jpg" alt="User Avatar" />
          </div>
          <span className="user-name">Jane Smith</span>
        </div>
      </div>
    </nav>
  )
}

export default TopNavbar
