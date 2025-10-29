import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { ErrorBoundary } from './components/ErrorBoundary.jsx'

// Import CSS files directly
import './css/variables.css'
import './css/style.css'
import './css/layout-fixes.css'
import './css/button-overrides.css'
import './css/sidebar-submenu.css'

console.log('React app is mounting...')

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>,
)

console.log('React app mounted successfully')
