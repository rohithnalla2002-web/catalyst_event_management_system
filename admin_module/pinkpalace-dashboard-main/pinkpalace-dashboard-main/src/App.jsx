import React from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { DashboardLayout } from "./components/layout/DashboardLayout";

import Dashboard from "./pages/Dashboard";
import Vendors from "./pages/Vendors";
import VendorsRequest from "./pages/VendorsRequest";
import VendorsDetails from "./pages/VendorsDetails";
import VendorDetails from "./pages/VendorDetails";
import VendorRequestDetails from "./pages/VendorRequestDetails";
import Services from "./pages/Services";
import ServiceDetails from "./pages/ServiceDetails";
import ServiceRegistration from "./pages/ServiceRegistration";
import Users from "./pages/Users";
import UserDetails from "./pages/UserDetails";
import BlockedUserDetails from "./pages/BlockedUserDetails";
import Subscription from "./pages/Subscription";
import VendorRegistration from "./pages/VendorRegistration";
import UserRegistration from "./pages/UserRegistration";
import Tickets from "./pages/Tickets";
import VendorTickets from "./pages/VendorTickets";
import VendorTicketDetails from "./pages/VendorTicketDetails";
import UserTickets from "./pages/UserTickets";
import UserTicketDetails from "./pages/UserTicketDetails";
import VendorMessages from "./pages/VendorMessages";
import UserMessages from "./pages/UserMessages";
import UpcomingEvents from "./pages/UpcomingEvents";
import UpcomingEventDetails from "./pages/UpcomingEventDetails";
import OngoingEvents from "./pages/OngoingEvents";
import OngoingEventDetails from "./pages/OngoingEventDetails";
import CompletedEvents from "./pages/CompletedEvents";
import CompletedEventDetails from "./pages/CompletedEventDetails";
import EventDetails from "./pages/EventDetails";
import Analytics from "./pages/Analytics";
import VendorAcceptedDetails from "./pages/VendorAcceptedDetails";
import VendorRejectedDetails from "./pages/VendorRejectedDetails";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import ForgotPassword from "./pages/ForgotPassword";

const queryClient = new QueryClient();

const isAuthenticated = () => {
  return !!localStorage.getItem("authToken");
};

const ProtectedRoute = ({ children }) => {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          <Route
            path="/"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Dashboard />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/vendor"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Vendors />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/vendor/requests"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <VendorsRequest />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/vendor/:id"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <VendorDetails />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/vendor/accepted/:id"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <VendorAcceptedDetails />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/vendor/rejected/:id"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <VendorRejectedDetails />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/vendor/request/:id"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <VendorRequestDetails />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/vendor/details"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <VendorsDetails />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/vendor/create"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <VendorRegistration />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/services"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Services />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/tickets"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Tickets />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/tickets/vendor"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <VendorTickets />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/tickets/user"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <UserTickets />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/tickets/vendor/:id"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <VendorTicketDetails />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/tickets/user/:id"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <UserTicketDetails />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/messages/vendor"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <VendorMessages />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/messages/user"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <UserMessages />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/events/upcoming"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <UpcomingEvents />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/events/ongoing"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <OngoingEvents />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/events/completed"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <CompletedEvents />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/events/upcoming/:id"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <UpcomingEventDetails />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/events/ongoing/:id"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <OngoingEventDetails />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/events/completed/:id"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <CompletedEventDetails />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/events/:id"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <EventDetails />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/services/create"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <ServiceRegistration />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/services/:id"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <ServiceDetails />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/users"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Users />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/users/create"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <UserRegistration />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/users/:id"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <UserDetails />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/blocked-users/:id"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <BlockedUserDetails />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/subscription"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Subscription />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/analytics"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Analytics />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          {/* Catch-all route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
