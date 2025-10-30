import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import TopNavbar from './TopNavbar';
import './Sidebar.css';
import './TopNavbar.css';
import '../css/mobile-responsive.css';
import '../css/pages-responsive.css';
import '../css/sidebar-mobile-fix.css';

const Layout = ({ children, onNavigate }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Close sidebar when component updates
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setSidebarOpen(false);
      }
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="dashboard-container">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} onNavigate={onNavigate} />
      <main className="main-content">
        <TopNavbar onMenuClick={() => setSidebarOpen(true)} onNavigate={onNavigate} />
        {children}
      </main>
    </div>
  );
};

Layout.defaultProps = {
  onNavigate: () => {}
};

export default Layout;

