// src/App.js
import React, { useState, useEffect } from "react";
import "./App.css";
import Navbar from "./navbar";
import PopularSearches from "./popularsearches";
import WeddingCategories from "./WeddingCategories";
import WeddingCategoriesPage from "./WeddingCategoriesPage";
import VendorListingPage from "./VendorListingPage";
import Footer from "./Footer";
import VendorListing from "./venue";
import SignupPage from "./SignupPage";
import PhotosPage from "./PhotosPage";
import InvitesPage from "./InvitesPage";
import InviteDetailPage from "./InviteDetailPage";
import VendorSignupPage from "./VendorSignupPage";
import EditProfilePage from "./EditProfilePage";
import VendorAddServicePage from "./VendorAddServicePage";
import VendorMyServicesPage from "./VendorMyServicesPage";
import VendorDetailPage from "./VendorDetailPage";
import VendorOrdersPage from "./VendorOrdersPage";
import ChatbotWidget from "./ChatbotWidget";
import VendorDashboard from "./VendorDashboard";
import LoginPage from "./LoginPage";
import MyOrders from "./MyOrders";
import OrderDetailPage from "./OrderDetailPage";
import InvoicePage from "./InvoicePage";
import ReceiptPage from "./ReceiptPage";
import UserMessaging from "./UserMessaging";
import UserTickets from "./UserTickets";
import { PopupProvider } from "./utils/popup";

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [pageFilters, setPageFilters] = useState({});

  // Check URL parameters on component mount and handle browser navigation
  useEffect(() => {
    const handleUrlChange = () => {
      const urlParams = new URLSearchParams(window.location.search);
      const page = urlParams.get('page');
      if (page === 'wedding-categories') {
        setCurrentPage('wedding-categories');
      } else if (page === 'vendors') {
        setCurrentPage('vendors');
      } else if (page === 'venues') {
        setCurrentPage('venues');
      } else if (page === 'signup') {
        setCurrentPage('signup');
      } else if (page === 'photos') {
        setCurrentPage('photos');
      } else if (page === 'invites') {
        setCurrentPage('invites');
      } else if (page === 'invite-detail') {
        setCurrentPage('invite-detail');
      } else if (page === 'vendor-signup') {
        setCurrentPage('vendor-signup');
      } else if (page === 'profile') {
        setCurrentPage('profile');
      } else if (page === 'vendor-add-service') {
        setCurrentPage('vendor-add-service');
      } else if (page === 'vendor-my-services') {
        setCurrentPage('vendor-my-services');
      } else if (page === 'vendor-orders') {
        setCurrentPage('vendor-orders');
      } else if (page === 'vendor-detail') {
        setCurrentPage('vendor-detail');
      } else if (page === 'vendor-dashboard') {
        setCurrentPage('vendor-dashboard');
      } else if (page === 'login') {
        setCurrentPage('login');
      } else if (page === 'my-orders') {
        setCurrentPage('my-orders');
      } else if (page && page.startsWith('order-detail-')) {
        setCurrentPage(page);
      } else if (page === 'invoice') {
        setCurrentPage('invoice');
      } else if (page === 'receipt') {
        setCurrentPage('receipt');
      } else if (page === 'messaging') {
        setCurrentPage('messaging');
      } else if (page === 'tickets') {
        setCurrentPage('tickets');
      } else {
        setCurrentPage('home');
      }
    };

    // Check initial URL
    handleUrlChange();

    // Listen for browser back/forward
    window.addEventListener('popstate', handleUrlChange);
    
    return () => {
      window.removeEventListener('popstate', handleUrlChange);
    };
  }, []);

  const handleNavigate = (page, filters = {}) => {
    setCurrentPage(page);
    setPageFilters(filters);
    
    // Update URL without page reload
    const url = new URL(window.location);
    if (page === 'home') {
      url.searchParams.delete('page');
    } else {
      url.searchParams.set('page', page);
    }
    // add filters to query
    Object.entries(filters || {}).forEach(([k, v]) => {
      if (v !== undefined && v !== null) url.searchParams.set(k, v);
    });
    window.history.pushState({ page }, '', url);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'vendors':
        return <VendorListingPage onNavigate={handleNavigate} initialFilters={pageFilters} />;
      case 'wedding-categories':
        return <WeddingCategoriesPage onNavigate={handleNavigate} />;
      case 'venues':
        return <VendorListing initialFilters={pageFilters} />;
      case 'signup':
        return <SignupPage />;
      case 'photos':
        return <PhotosPage initialFilters={pageFilters} />;
      case 'invites':
        return <InvitesPage onNavigate={handleNavigate} initialFilters={pageFilters} />;
      case 'invite-detail':
        return <InviteDetailPage initialFilters={pageFilters} />;
      case 'vendor-signup':
        return <VendorSignupPage onNavigate={handleNavigate} />;
      case 'profile':
        return <EditProfilePage />;
      case 'vendor-add-service':
        return <VendorAddServicePage />;
      case 'vendor-my-services':
        return <VendorMyServicesPage />;
      case 'vendor-orders':
        return <VendorOrdersPage />;
      case 'vendor-detail':
        return <VendorDetailPage />;
      case 'vendor-dashboard':
        return <VendorDashboard />;
      case 'login':
        return <LoginPage onNavigate={handleNavigate} />;
      case 'my-orders':
        return <MyOrders onNavigate={handleNavigate} />;
      case 'invoice':
        return <InvoicePage />;
      case 'receipt':
        return <ReceiptPage />;
      case 'messaging':
        return <UserMessaging onNavigate={handleNavigate} />;
      case 'tickets':
        return <UserTickets />;
      default:
        // Handle order-detail pages
        if (currentPage.startsWith('order-detail-')) {
          const orderId = currentPage.replace('order-detail-', '');
          return <OrderDetailPage orderId={orderId} onNavigate={handleNavigate} />;
        }
        return (
          <>
            {/* Hero Section */}
            <header className="hero">
              <div className="hero-content">
                <h1>Your Wedding, Your Way</h1>
                <p>Find the best wedding vendors with thousands of trusted reviews</p>
                <div className="search-box">
                  <select>
                    <option>Select vendor type</option>
                    <option>Photographers</option>
                    <option>Makeup</option>
                    <option>Venues</option>
                  </select>
                  <select>
                    <option>Select city</option>
                    <option>Mumbai</option>
                    <option>Bangalore</option>
                    <option>Hyderabad</option>
                  </select>
                  <button 
                    className="blue-btn"
                    onClick={() => setCurrentPage('vendors')}
                  >
                    Get Started
                  </button>
                </div>
              </div>
            </header>

            <PopularSearches />
            <WeddingCategories />
          </>
        );
    }
  };

  // Check if we're on pages that should hide navbar/footer
  const isVendorDashboard = currentPage === 'vendor-dashboard';
  const isLoginPage = currentPage === 'login';
  const isSignupPage = currentPage === 'signup';
  const isVendorSignupPage = currentPage === 'vendor-signup';
  const isInvoicePage = currentPage === 'invoice';
  const isReceiptPage = currentPage === 'receipt';
  const hideLayoutElements = isVendorDashboard || isLoginPage || isSignupPage || isVendorSignupPage || isInvoicePage || isReceiptPage;

  return (
    <PopupProvider>
      <div>
        {/* Navbar - Hide on vendor dashboard, login, signup, and vendor signup */}
        {!hideLayoutElements && <Navbar onNavigate={handleNavigate} />}
        
        {renderPage()}
        
        {/* Footer - Hide on vendor dashboard, login, signup, and vendor signup */}
        {!hideLayoutElements && <Footer />}
        
    {/* Chatbot Widget - Hide on vendor dashboard, login, signup, and vendor signup */}
    {!hideLayoutElements && <ChatbotWidget />}
      </div>
    </PopupProvider>
  );
}

export default App;
