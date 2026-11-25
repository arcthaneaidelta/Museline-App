import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { DemoProvider } from './context/DemoContext';
import { LoadingScreen } from './components/common/LoadingScreen';
import { DemoControlPanel } from './components/common/DemoControlPanel';
import { ToastContainer } from './components/common/ToastContainer';

// Public Pages
import { HomePage } from './pages/public/HomePage';
import { PhilosophyPage } from './pages/public/PhilosophyPage';
import { MembershipPage } from './pages/public/MembershipPage';
import { HowItWorksPage } from './pages/public/HowItWorksPage';
import { DiscoverProvidersPage } from './pages/public/DiscoverProvidersPage';
import { ProviderProfilePage } from './pages/public/ProviderProfilePage';
import { FAQsPage } from './pages/public/FAQsPage';
import { ContactPage } from './pages/public/ContactPage';
import { JoinPage } from './pages/public/JoinPage';
import { LoginPage } from './pages/public/LoginPage';

// Member Portal
import { MemberLayout } from './layouts/MemberLayout';
import { MemberDashboardPage } from './pages/member/MemberDashboardPage';
import { BookingJourneyPage } from './pages/member/BookingJourneyPage';
import { BookingConfirmationPage } from './pages/member/BookingConfirmationPage';
import { MyAppointmentsPage } from './pages/member/MyAppointmentsPage';
import { MembershipManagementPage } from './pages/member/MembershipManagementPage';
import { NotificationCentrePage } from './pages/member/NotificationCentrePage';
import { AccountSettingsPage } from './pages/member/AccountSettingsPage';

// Provider Portal
import { ProviderLayout } from './layouts/ProviderLayout';
import { ProviderDashboardPage } from './pages/provider/ProviderDashboardPage';
import { AvailabilityManagementPage } from './pages/provider/AvailabilityManagementPage';
import { ProviderAppointmentsPage } from './pages/provider/ProviderAppointmentsPage';
import { ProviderProfileEditorPage } from './pages/provider/ProviderProfileEditorPage';

// Admin Portal
import { AdminLayout } from './layouts/AdminLayout';
import { AdminOverviewPage } from './pages/admin/AdminOverviewPage';
import { AdminMembersPage } from './pages/admin/AdminMembersPage';
import { AdminProvidersPage } from './pages/admin/AdminProvidersPage';
import { AdminBookingsPage } from './pages/admin/AdminBookingsPage';
import { AdminMembershipsPage } from './pages/admin/AdminMembershipsPage';
import { AdminPaymentsPage } from './pages/admin/AdminPaymentsPage';
import { AdminActivityPage } from './pages/admin/AdminActivityPage';

// Scroll to top helper on route navigation
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
};

export const App: React.FC = () => {
  return (
    <DemoProvider>
      <BrowserRouter>
        <ScrollToTop />
        <LoadingScreen />
        <ToastContainer />

        <Routes>
          {/* Public Website */}
          <Route path="/" element={<HomePage />} />
          <Route path="/philosophy" element={<PhilosophyPage />} />
          <Route path="/membership" element={<MembershipPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/providers" element={<DiscoverProvidersPage />} />
          <Route path="/providers/:providerId" element={<ProviderProfilePage />} />
          <Route path="/faqs" element={<FAQsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/join" element={<JoinPage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Member Experience */}
          <Route path="/member" element={<MemberLayout />}>
            <Route index element={<MemberDashboardPage />} />
            <Route path="book" element={<BookingJourneyPage />} />
            <Route path="book/confirmation/:bookingId" element={<BookingConfirmationPage />} />
            <Route path="appointments" element={<MyAppointmentsPage />} />
            <Route path="membership" element={<MembershipManagementPage />} />
            <Route path="notifications" element={<NotificationCentrePage />} />
            <Route path="settings" element={<AccountSettingsPage />} />
          </Route>

          {/* Provider Experience */}
          <Route path="/provider" element={<ProviderLayout />}>
            <Route index element={<ProviderDashboardPage />} />
            <Route path="availability" element={<AvailabilityManagementPage />} />
            <Route path="appointments" element={<ProviderAppointmentsPage />} />
            <Route path="profile" element={<ProviderProfileEditorPage />} />
          </Route>

          {/* Administration Experience */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminOverviewPage />} />
            <Route path="members" element={<AdminMembersPage />} />
            <Route path="providers" element={<AdminProvidersPage />} />
            <Route path="bookings" element={<AdminBookingsPage />} />
            <Route path="memberships" element={<AdminMembershipsPage />} />
            <Route path="payments" element={<AdminPaymentsPage />} />
            <Route path="activity" element={<AdminActivityPage />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<HomePage />} />
        </Routes>

        {/* Floating Demo Control Centre */}
        <DemoControlPanel />
      </BrowserRouter>
    </DemoProvider>
  );
};

export default App;
