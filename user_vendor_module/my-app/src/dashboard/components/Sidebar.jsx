import React, { useState } from 'react';
import './Sidebar.css';
import '../css/sidebar-submenu.css';

const Sidebar = ({ open, onClose, onNavigate = () => {} }) => {
  const [openSubmenus, setOpenSubmenus] = useState(new Set());

  const toggleSubmenu = (menuName) => {
    setOpenSubmenus(prev => {
      const newSet = new Set(prev);
      if (newSet.has(menuName)) {
        newSet.delete(menuName);
      } else {
        newSet.add(menuName);
      }
      return newSet;
    });
  };

  return (
    <>
      {open && <div className="sidebar-overlay" onClick={onClose}></div>}
      <aside className={`sidebar ${open ? 'active' : ''}`} onClick={(e) => e.stopPropagation()}>
      <div className="sidebar-header">
        <h3>Event Vendor</h3>
      </div>
      <ul className="sidebar-menu">
        <li>
          <div className="sidebar-menu-item" onClick={() => { onClose(); onNavigate && onNavigate('dashboard'); }}>
            <i className="fas fa-home"></i><span>Dashboard</span>
          </div>
        </li>
        
        {/* Bookings with submenu */}
        <li className={`has-submenu ${openSubmenus.has('bookings') ? 'open' : ''}`}>
          <div className="sidebar-menu-item" onClick={(e) => { e.preventDefault(); toggleSubmenu('bookings'); }}>
            <i className="fas fa-clipboard-list"></i><span>Bookings</span>
          </div>
          <ul className="submenu">
            <li><div className="sidebar-menu-item" onClick={() => { onClose(); onNavigate && onNavigate('bookings'); }}><i className="fas fa-list"></i><span>Orders</span></div></li>
            <li><div className="sidebar-menu-item" onClick={() => { onClose(); onNavigate && onNavigate('calendar'); }}><i className="fas fa-calendar-alt"></i><span>Calendar</span></div></li>
            <li><div className="sidebar-menu-item" onClick={() => { onClose(); onNavigate && onNavigate('upcoming-events'); }}><i className="fas fa-hourglass-start"></i><span>Upcoming Events</span></div></li>
            <li><div className="sidebar-menu-item" onClick={() => { onClose(); onNavigate && onNavigate('ongoing-events'); }}><i className="fas fa-spinner"></i><span>Ongoing Events</span></div></li>
            <li><div className="sidebar-menu-item" onClick={() => { onClose(); onNavigate && onNavigate('completed-events'); }}><i className="fas fa-check-circle"></i><span>Completed Events</span></div></li>
          </ul>
        </li>
        
        {/* My Services */}
        <li><div className="sidebar-menu-item" onClick={() => { onClose(); onNavigate && onNavigate('my-services'); }}>
          <i className="fas fa-concierge-bell"></i><span>My Services</span>
        </div></li>
        
        {/* My Employees */}
        <li className={`has-submenu ${openSubmenus.has('employees') ? 'open' : ''}`}>
          <div className="sidebar-menu-item" onClick={(e) => { e.preventDefault(); toggleSubmenu('employees'); }}>
            <i className="fas fa-users"></i><span>My Employees</span>
          </div>
          <ul className="submenu">
            <li><div className="sidebar-menu-item" onClick={() => { onClose(); onNavigate && onNavigate('add-employee'); }}><i className="fas fa-user-plus"></i><span>Add Employee</span></div></li>
            <li><div className="sidebar-menu-item" onClick={() => { onClose(); onNavigate && onNavigate('my-employees'); }}><i className="fas fa-users"></i><span>My Employees</span></div></li>
            <li><div className="sidebar-menu-item" onClick={() => { onClose(); onNavigate && onNavigate('employee-payouts'); }}><i className="fas fa-rupee-sign"></i><span>Payouts</span></div></li>
            <li><div className="sidebar-menu-item" onClick={() => { onClose(); onNavigate && onNavigate('leave-requests'); }}><i className="fas fa-calendar-check"></i><span>Leave Requests</span></div></li>
          </ul>
        </li>
        
        {/* Finance */}
        <li className={`has-submenu ${openSubmenus.has('finance') ? 'open' : ''}`}>
          <div className="sidebar-menu-item" onClick={(e) => { e.preventDefault(); toggleSubmenu('finance'); }}>
            <i className="fas fa-credit-card"></i><span>Finance</span>
          </div>
          <ul className="submenu">
            <li><div className="sidebar-menu-item" onClick={() => { onClose(); onNavigate && onNavigate('payments'); }}><i className="fas fa-money-bill"></i><span>Payments & Transactions</span></div></li>
            <li><div className="sidebar-menu-item" onClick={() => { onClose(); onNavigate && onNavigate('expenses'); }}><i className="fas fa-file-invoice-dollar"></i><span>Expenses</span></div></li>
            <li><div className="sidebar-menu-item" onClick={() => { onClose(); onNavigate && onNavigate('subscription'); }}><i className="fas fa-star"></i><span>Subscriptions</span></div></li>
            <li><div className="sidebar-menu-item" onClick={() => { onClose(); onNavigate && onNavigate('payout-settings'); }}><i className="fas fa-credit-card"></i><span>Accepted Payment Methods</span></div></li>
          </ul>
        </li>

        {/* Analytics */}
        <li className={`has-submenu ${openSubmenus.has('analytics') ? 'open' : ''}`}>
          <div className="sidebar-menu-item" onClick={(e) => { e.preventDefault(); toggleSubmenu('analytics'); }}>
            <i className="fas fa-chart-line"></i><span>Analytics</span>
          </div>
          <ul className="submenu">
            <li><div className="sidebar-menu-item" onClick={() => { onClose(); onNavigate && onNavigate('analytics'); }}><i className="fas fa-chart-bar"></i>Overall Performance</div></li>
            <li><div className="sidebar-menu-item" onClick={() => { onClose(); onNavigate && onNavigate('service-performance'); }}><i className="fas fa-chart-pie"></i><span>Service Performance</span></div></li>
            <li><div className="sidebar-menu-item" onClick={() => { onClose(); onNavigate && onNavigate('feedback-analysis'); }}><i className="fas fa-comments"></i><span>Feedback Analysis</span></div></li>
            <li><div className="sidebar-menu-item" onClick={() => { onClose(); onNavigate && onNavigate('general-ledger'); }}><i className="fas fa-book"></i><span>General Ledger</span></div></li>
          </ul>
        </li>

        {/* Messaging */}
        <li><div className="sidebar-menu-item" onClick={() => { onClose(); onNavigate && onNavigate('messaging'); }}>
          <i className="fas fa-comments"></i><span>Messaging</span>
        </div></li>
        
        {/* Support */}
        <li className={`has-submenu ${openSubmenus.has('support') ? 'open' : ''}`}>
          <div className="sidebar-menu-item" onClick={(e) => { e.preventDefault(); toggleSubmenu('support'); }}>
            <i className="fas fa-life-ring"></i><span>Support</span>
          </div>
          <ul className="submenu">
            <li><div className="sidebar-menu-item" onClick={() => { onClose(); onNavigate && onNavigate('contact'); }}><i className="fas fa-address-card"></i><span>Contact Support</span></div></li>
            <li><div className="sidebar-menu-item" onClick={() => { onClose(); onNavigate && onNavigate('faq'); }}><i className="fas fa-question-circle"></i><span>FAQ</span></div></li>
            <li><div className="sidebar-menu-item" onClick={() => { onClose(); onNavigate && onNavigate('guide'); }}><i className="fas fa-book-open"></i><span>Guide</span></div></li>
            <li><div className="sidebar-menu-item" onClick={() => { onClose(); onNavigate && onNavigate('tickets'); }}><i className="fas fa-ticket-alt"></i><span>Support Tickets</span></div></li>
          </ul>
        </li>

        {/* Logout */}
        <li>
          <div className="sidebar-menu-item" onClick={(e) => { 
            e.preventDefault(); 
            localStorage.removeItem('token');
            localStorage.removeItem('authName');
            window.location.href = '/';
          }}>
            <i className="fas fa-sign-out-alt"></i><span>Logout</span>
          </div>
        </li>
      </ul>
    </aside>
    </>
  );
};

export default Sidebar;

