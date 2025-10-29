import { useState, ReactNode, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Sidebar from './Sidebar.jsx'
import TopNavbar from './TopNavbar.jsx'

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()

  // Close sidebar when route changes
  useEffect(() => {
    setSidebarOpen(false)
  }, [location])

  return (
    <div className="dashboard-container">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="main-content">
        <TopNavbar onMenuClick={() => setSidebarOpen(true)} />
        {children}
      </main>
    </div>
  )
}

export default Layout
