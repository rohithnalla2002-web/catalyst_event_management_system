import React, { useState } from 'react';
import Layout from './dashboard/components/Layout';
import { DashboardProvider } from './dashboard/contexts/DashboardContext';
import './dashboard/css/variables.css';
import './dashboard/css/style.css';
import './dashboard/css/pages/dashboard.css';
import './dashboard/css/button-styles.css';
import './dashboard/css/layout-fixes.css';

// Import all dashboard pages
import Dashboard from './dashboard/pages/Dashboard';
import Services from './dashboard/pages/Services';
import Bookings from './dashboard/pages/Bookings';
import Calendar from './dashboard/pages/Calendar';
import Payments from './dashboard/pages/Payments';
import PaymentsClient from './dashboard/pages/PaymentsClient';
import Expenses from './dashboard/pages/Expenses';
import Subscription from './dashboard/pages/Subscription';
import PayoutSettings from './dashboard/pages/PayoutSettings';
import Analytics from './dashboard/pages/Analytics';
import ServicePerformance from './dashboard/pages/ServicePerformance';
import ServiceDetail from './dashboard/pages/ServiceDetail';
import ServiceOverview from './dashboard/pages/ServiceOverview';
import FeedbackAnalysis from './dashboard/pages/FeedbackAnalysis';
import GeneralLedger from './dashboard/pages/GeneralLedger';
import Messaging from './dashboard/pages/Messaging';
import UpcomingEvents from './dashboard/pages/UpcomingEvents';
import UpcomingEventDetail from './dashboard/pages/UpcomingEventDetail';
import OngoingEventDetail from './dashboard/pages/OngoingEventDetail';
import CompletedEventDetail from './dashboard/pages/CompletedEventDetail';
import OngoingEvents from './dashboard/pages/OngoingEvents';
import CompletedEvents from './dashboard/pages/CompletedEvents';
import EventLedger from './dashboard/pages/EventLedger';
import Contact from './dashboard/pages/Contact';
import FAQ from './dashboard/pages/FAQ';
import Guide from './dashboard/pages/Guide';
import Tickets from './dashboard/pages/Tickets';
import Invoice from './dashboard/pages/Invoice';
import Receipt from './dashboard/pages/Receipt';
import BookingDetail from './dashboard/pages/BookingDetail';
import VendorAddServicePage from './VendorAddServicePage';
import AddEmployee from './dashboard/pages/AddEmployee';
import MyEmployees from './dashboard/pages/MyEmployees';
import EmployeePayouts from './dashboard/pages/EmployeePayouts';
import LeaveRequests from './dashboard/pages/LeaveRequests';

function VendorDashboard() {
  const [activeSection, setActiveSection] = useState('dashboard');

  const handleDashboardNavigate = (page) => {
    setActiveSection(page);
  };

  // Render different sections based on activeSection
  const renderDashboardContent = () => {
    // Handle dynamic routes with IDs
    if (activeSection.startsWith('service-detail-')) {
      return <ServiceDetail onNavigate={handleDashboardNavigate} serviceId={activeSection.replace('service-detail-', '')} />;
    }
    if (activeSection.startsWith('service-overview-')) {
      return <ServiceOverview onNavigate={handleDashboardNavigate} serviceId={activeSection.replace('service-overview-', '')} />;
    }
    if (activeSection.startsWith('service-performance-')) {
      return <ServicePerformance onNavigate={handleDashboardNavigate} serviceId={activeSection.replace('service-performance-', '')} />;
    }
    if (activeSection.startsWith('booking-detail-')) {
      return <BookingDetail onNavigate={handleDashboardNavigate} bookingId={activeSection.replace('booking-detail-', '')} onBack={() => setActiveSection('bookings')} />;
    }
    if (activeSection.startsWith('payments-client-')) {
      const bookingId = activeSection.replace('payments-client-', '');
      return <PaymentsClient onNavigate={handleDashboardNavigate} bookingId={bookingId} />;
    }
    if (activeSection.startsWith('upcoming-event-detail-')) {
      const eventId = activeSection.replace('upcoming-event-detail-', '');
      return <UpcomingEventDetail onNavigate={handleDashboardNavigate} eventId={eventId} onBack={() => setActiveSection('upcoming-events')} />;
    }
    if (activeSection.startsWith('ongoing-event-detail-')) {
      const eventId = activeSection.replace('ongoing-event-detail-', '');
      return <OngoingEventDetail onNavigate={handleDashboardNavigate} eventId={eventId} onBack={() => setActiveSection('ongoing-events')} />;
    }
    if (activeSection.startsWith('completed-event-detail-')) {
      const eventId = activeSection.replace('completed-event-detail-', '');
      return <CompletedEventDetail onNavigate={handleDashboardNavigate} eventId={eventId} onBack={() => setActiveSection('completed-events')} />;
    }

    switch(activeSection) {
      case 'dashboard':
        return <Dashboard onNavigate={handleDashboardNavigate} />;
      case 'my-services':
        return <Services onNavigate={handleDashboardNavigate} />;
      case 'add-service':
        return <VendorAddServicePage onNavigate={handleDashboardNavigate} />;
      case 'bookings':
        return <Bookings onNavigate={handleDashboardNavigate} />;
      case 'calendar':
        return <Calendar onNavigate={handleDashboardNavigate} />;
      case 'payments':
        return <Payments onNavigate={handleDashboardNavigate} />;
      case 'payments-client':
        return <PaymentsClient onNavigate={handleDashboardNavigate} />;
      case 'expenses':
        return <Expenses onNavigate={handleDashboardNavigate} />;
      case 'subscription':
        return <Subscription onNavigate={handleDashboardNavigate} />;
      case 'payout-settings':
        return <PayoutSettings onNavigate={handleDashboardNavigate} />;
      case 'analytics':
        return <Analytics onNavigate={handleDashboardNavigate} />;
      case 'service-performance':
        return <ServicePerformance onNavigate={handleDashboardNavigate} />;
      case 'service-detail':
        return <ServiceDetail onNavigate={handleDashboardNavigate} />;
      case 'service-overview':
        return <ServiceOverview onNavigate={handleDashboardNavigate} />;
      case 'feedback-analysis':
        return <FeedbackAnalysis onNavigate={handleDashboardNavigate} />;
      case 'general-ledger':
        return <GeneralLedger onNavigate={handleDashboardNavigate} />;
      case 'messaging':
        return <Messaging onNavigate={handleDashboardNavigate} />;
      case 'upcoming-events':
        return <UpcomingEvents onNavigate={handleDashboardNavigate} />;
      case 'ongoing-events':
        return <OngoingEvents onNavigate={handleDashboardNavigate} />;
      case 'completed-events':
        return <CompletedEvents onNavigate={handleDashboardNavigate} />;
      case 'event-ledger':
        return <EventLedger onNavigate={handleDashboardNavigate} />;
      case 'contact':
        return <Contact onNavigate={handleDashboardNavigate} />;
      case 'faq':
        return <FAQ onNavigate={handleDashboardNavigate} />;
      case 'guide':
        return <Guide onNavigate={handleDashboardNavigate} />;
      case 'tickets':
        return <Tickets onNavigate={handleDashboardNavigate} />;
      case 'add-employee':
        return <AddEmployee onNavigate={handleDashboardNavigate} />;
      case 'my-employees':
        return <MyEmployees onNavigate={handleDashboardNavigate} />;
      case 'employee-payouts':
        return <EmployeePayouts onNavigate={handleDashboardNavigate} />;
      case 'leave-requests':
        return <LeaveRequests onNavigate={handleDashboardNavigate} />;
      default:
        return (
          <div style={{ padding: '2rem', textAlign: 'center' }}>
            <h1>{activeSection.charAt(0).toUpperCase() + activeSection.slice(1).replace(/-/g, ' ')}</h1>
            <p>This section will be implemented soon.</p>
          </div>
        );
    }
  };

  return (
    <DashboardProvider>
      <Layout onNavigate={handleDashboardNavigate}>
        {renderDashboardContent()}
      </Layout>
    </DashboardProvider>
  );
}

export default VendorDashboard;
