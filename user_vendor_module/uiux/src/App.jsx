import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { DashboardProvider } from './contexts/DashboardContext.jsx'
import Layout from './components/Layout.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Services from './pages/Services.jsx'
import ServiceDetail from './pages/ServiceDetail.jsx'
import Bookings from './pages/Bookings.jsx'
import BookingDetail from './pages/BookingDetail.jsx'
import Calendar from './pages/Calendar.jsx'
import Payments from './pages/Payments.jsx'
import Expenses from './pages/Expenses.jsx'
import Subscription from './pages/Subscription.jsx'
import PayoutSettings from './pages/PayoutSettings.jsx'
import Analytics from './pages/Analytics.jsx'
import ServicePerformance from './pages/ServicePerformance.jsx'
import FeedbackAnalysis from './pages/FeedbackAnalysis.jsx'
import GeneralLedger from './pages/GeneralLedger.jsx'
import Messaging from './pages/Messaging.jsx'
import UpcomingEvents from './pages/UpcomingEvents.jsx'
import OngoingEvents from './pages/OngoingEvents.jsx'
import OngoingEventDetail from './pages/OngoingEventDetail.jsx'
import CompletedEvents from './pages/CompletedEvents.jsx'
import CompletedEventDetail from './pages/CompletedEventDetail.jsx'
import EventLedger from './pages/EventLedger.jsx'
import Contact from './pages/Contact.jsx'
import FAQ from './pages/FAQ.jsx'
import Guide from './pages/Guide.jsx'
import Tickets from './pages/Tickets.jsx'
import UpcomingEventDetail from './pages/UpcomingEventDetail.jsx'
import PaymentsClient from './pages/PaymentsClient.jsx'
import Invoice from './pages/Invoice.jsx'
import Receipt from './pages/Receipt.jsx'

function App() {
  return (
    <DashboardProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:id" element={<ServiceDetail />} />
            <Route path="/bookings" element={<Bookings />} />
            <Route path="/bookings/:id" element={<BookingDetail />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/payments" element={<Payments />} />
            <Route path="/payments-client" element={<PaymentsClient />} />
            <Route path="/expenses" element={<Expenses />} />
            <Route path="/subscription" element={<Subscription />} />
            <Route path="/payout-settings" element={<PayoutSettings />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/service-performance" element={<ServicePerformance />} />
            <Route path="/feedback-analysis" element={<FeedbackAnalysis />} />
            <Route path="/general-ledger" element={<GeneralLedger />} />
            <Route path="/messaging" element={<Messaging />} />
            <Route path="/upcoming-events" element={<UpcomingEvents />} />
            <Route path="/upcoming-events/:id" element={<UpcomingEventDetail />} />
            <Route path="/ongoing-events" element={<OngoingEvents />} />
            <Route path="/ongoing-events/:id" element={<OngoingEventDetail />} />
            <Route path="/completed-events" element={<CompletedEvents />} />
            <Route path="/completed-events/:id" element={<CompletedEventDetail />} />
            <Route path="/event-ledger" element={<EventLedger />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/guide" element={<Guide />} />
            <Route path="/tickets" element={<Tickets />} />
            <Route path="/invoice" element={<Invoice />} />
            <Route path="/receipt" element={<Receipt />} />
          </Routes>
        </Layout>
      </Router>
    </DashboardProvider>
  )
}

export default App
