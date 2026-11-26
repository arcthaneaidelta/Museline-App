import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useStore } from './store/useStore';
import { LoadingScreen } from './components/common/LoadingScreen';

// Layouts
import { PublicLayout } from './layouts/PublicLayout';
import { PortalLayout } from './layouts/PortalLayout';
import { AdminLayout } from './layouts/AdminLayout';

// Public Pages
import { LandingPage } from './pages/marketing/LandingPage';
import { ServicesPage } from './pages/marketing/ServicesPage';
import { ServiceDetailPage } from './pages/marketing/ServiceDetailPage';
import { MaintenancePlansPage } from './pages/marketing/MaintenancePlansPage';
import { AboutPage } from './pages/marketing/AboutPage';
import { ContactPage } from './pages/marketing/ContactPage';

// Auth Pages
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';

// Customer Portal Pages
import { PortalDashboard } from './pages/customer/PortalDashboard';
import { PortalBookingFlow } from './pages/customer/PortalBookingFlow';
import { PortalRequests } from './pages/customer/PortalRequests';
import { PortalRequestDetail } from './pages/customer/PortalRequestDetail';
import { PortalEstimates } from './pages/customer/PortalEstimates';
import { PortalProperties } from './pages/customer/PortalProperties';
import { PortalMaintenance } from './pages/customer/PortalMaintenance';
import { PortalPayments } from './pages/customer/PortalPayments';
import { PortalProfile } from './pages/customer/PortalProfile';

// Admin Pages
import { AdminOverview } from './pages/admin/AdminOverview';
import { AdminCustomers } from './pages/admin/AdminCustomers';
import { AdminServices } from './pages/admin/AdminServices';
import { AdminBookings } from './pages/admin/AdminBookings';
import { AdminWorkOrders } from './pages/admin/AdminWorkOrders';
import { AdminTechnicians } from './pages/admin/AdminTechnicians';
import { AdminEstimates } from './pages/admin/AdminEstimates';
import { AdminSubscriptions } from './pages/admin/AdminSubscriptions';
import { AdminPayments } from './pages/admin/AdminPayments';
import { AdminSettings } from './pages/admin/AdminSettings';

export const App: React.FC = () => {
  const { initialLoadingShown } = useStore();
  const [showLoading, setShowLoading] = useState(!initialLoadingShown);

  return (
    <>
      {showLoading && (
        <LoadingScreen onComplete={() => setShowLoading(false)} />
      )}

      <BrowserRouter>
        <Routes>
          {/* Public Website */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/maintenance-plans" element={<MaintenancePlansPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Route>

          {/* Auth */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Customer Portal */}
          <Route path="/portal" element={<PortalLayout />}>
            <Route index element={<PortalDashboard />} />
            <Route path="book" element={<PortalBookingFlow />} />
            <Route path="requests" element={<PortalRequests />} />
            <Route path="requests/:id" element={<PortalRequestDetail />} />
            <Route path="estimates" element={<PortalEstimates />} />
            <Route path="properties" element={<PortalProperties />} />
            <Route path="maintenance" element={<PortalMaintenance />} />
            <Route path="payments" element={<PortalPayments />} />
            <Route path="profile" element={<PortalProfile />} />
          </Route>

          {/* Administrative Operations Suite */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminOverview />} />
            <Route path="customers" element={<AdminCustomers />} />
            <Route path="services" element={<AdminServices />} />
            <Route path="bookings" element={<AdminBookings />} />
            <Route path="work-orders" element={<AdminWorkOrders />} />
            <Route path="technicians" element={<AdminTechnicians />} />
            <Route path="estimates" element={<AdminEstimates />} />
            <Route path="subscriptions" element={<AdminSubscriptions />} />
            <Route path="payments" element={<AdminPayments />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>

          {/* Catch-all redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
