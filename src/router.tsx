import React, { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';

// Loading fallback skeleton
const RouteSkeleton = () => (
  <div className="max-w-6xl mx-auto px-4 py-8 space-y-6 animate-pulse">
    <div className="h-8 bg-surface rounded-md w-1/3" />
    <div className="h-4 bg-surface rounded-md w-1/2" />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
      <div className="h-48 bg-surface rounded-card" />
      <div className="h-48 bg-surface rounded-card" />
      <div className="h-48 bg-surface rounded-card" />
    </div>
  </div>
);

// Code-split route modules
const LandingPage = lazy(() => import('./pages/public/LandingPage').then((m) => ({ default: m.LandingPage })));
const DiscoverPage = lazy(() => import('./pages/public/DiscoverPage').then((m) => ({ default: m.DiscoverPage })));
const HowItWorksPage = lazy(() => import('./pages/public/HowItWorksPage').then((m) => ({ default: m.HowItWorksPage })));
const ForCreatorsPage = lazy(() => import('./pages/public/ForCreatorsPage').then((m) => ({ default: m.ForCreatorsPage })));
const TrustAndSafetyPage = lazy(() => import('./pages/public/TrustAndSafetyPage').then((m) => ({ default: m.TrustAndSafetyPage })));
const NotFoundPage = lazy(() => import('./pages/public/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

const CreatorProfilePage = lazy(() => import('./pages/creator/CreatorProfilePage').then((m) => ({ default: m.CreatorProfilePage })));

// Subscriber
const SubscriberHomePage = lazy(() => import('./pages/subscriber/SubscriberHomePage').then((m) => ({ default: m.SubscriberHomePage })));
const SubscriberMessagesPage = lazy(() => import('./pages/subscriber/SubscriberMessagesPage').then((m) => ({ default: m.SubscriberMessagesPage })));
const SubscriberMembershipsPage = lazy(() => import('./pages/subscriber/SubscriberMembershipsPage').then((m) => ({ default: m.SubscriberMembershipsPage })));
const SubscriberBillingPage = lazy(() => import('./pages/subscriber/SubscriberBillingPage').then((m) => ({ default: m.SubscriberBillingPage })));
const SubscriberNotificationsPage = lazy(() => import('./pages/subscriber/SubscriberNotificationsPage').then((m) => ({ default: m.SubscriberNotificationsPage })));
const SubscriberSettingsPage = lazy(() => import('./pages/subscriber/SubscriberSettingsPage').then((m) => ({ default: m.SubscriberSettingsPage })));

// Creator Studio
const CreatorOverviewPage = lazy(() => import('./pages/creator/CreatorOverviewPage').then((m) => ({ default: m.CreatorOverviewPage })));
const CreatorContentPage = lazy(() => import('./pages/creator/CreatorContentPage').then((m) => ({ default: m.CreatorContentPage })));
const PostComposerPage = lazy(() => import('./pages/creator/PostComposerPage').then((m) => ({ default: m.PostComposerPage })));
const CreatorMediaPage = lazy(() => import('./pages/creator/CreatorMediaPage').then((m) => ({ default: m.CreatorMediaPage })));
const CreatorSubscribersPage = lazy(() => import('./pages/creator/CreatorSubscribersPage').then((m) => ({ default: m.CreatorSubscribersPage })));
const CreatorMessagesPage = lazy(() => import('./pages/creator/CreatorMessagesPage').then((m) => ({ default: m.CreatorMessagesPage })));
const CreatorMembershipsPage = lazy(() => import('./pages/creator/CreatorMembershipsPage').then((m) => ({ default: m.CreatorMembershipsPage })));
const CreatorEarningsPage = lazy(() => import('./pages/creator/CreatorEarningsPage').then((m) => ({ default: m.CreatorEarningsPage })));
const CreatorAnalyticsPage = lazy(() => import('./pages/creator/CreatorAnalyticsPage').then((m) => ({ default: m.CreatorAnalyticsPage })));

// Admin Operations
const AdminOverviewPage = lazy(() => import('./pages/admin/AdminOverviewPage').then((m) => ({ default: m.AdminOverviewPage })));
const AdminUsersPage = lazy(() => import('./pages/admin/AdminUsersPage').then((m) => ({ default: m.AdminUsersPage })));
const AdminCreatorsPage = lazy(() => import('./pages/admin/AdminCreatorsPage').then((m) => ({ default: m.AdminCreatorsPage })));
const AdminModerationPage = lazy(() => import('./pages/admin/AdminModerationPage').then((m) => ({ default: m.AdminModerationPage })));
const AdminReportsPage = lazy(() => import('./pages/admin/AdminReportsPage').then((m) => ({ default: m.AdminReportsPage })));
const AdminTransactionsPage = lazy(() => import('./pages/admin/AdminTransactionsPage').then((m) => ({ default: m.AdminTransactionsPage })));
const AdminPayoutsPage = lazy(() => import('./pages/admin/AdminPayoutsPage').then((m) => ({ default: m.AdminPayoutsPage })));
const AdminAuditLogsPage = lazy(() => import('./pages/admin/AdminAuditLogsPage').then((m) => ({ default: m.AdminAuditLogsPage })));

const withSuspense = (Component: React.ComponentType) => (
  <Suspense fallback={<RouteSkeleton />}>
    <Component />
  </Suspense>
);

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      // Public Website
      { index: true, element: withSuspense(LandingPage) },
      { path: 'discover', element: withSuspense(DiscoverPage) },
      { path: 'how-it-works', element: withSuspense(HowItWorksPage) },
      { path: 'for-creators', element: withSuspense(ForCreatorsPage) },
      { path: 'trust-and-safety', element: withSuspense(TrustAndSafetyPage) },
      { path: 'creator/:username', element: withSuspense(CreatorProfilePage) },

      // Subscriber Space
      { path: 'app', element: <Navigate to="/app/home" replace /> },
      { path: 'app/home', element: withSuspense(SubscriberHomePage) },
      { path: 'app/discover', element: withSuspense(DiscoverPage) },
      { path: 'app/messages', element: withSuspense(SubscriberMessagesPage) },
      { path: 'app/memberships', element: withSuspense(SubscriberMembershipsPage) },
      { path: 'app/billing', element: withSuspense(SubscriberBillingPage) },
      { path: 'app/notifications', element: withSuspense(SubscriberNotificationsPage) },
      { path: 'app/settings', element: withSuspense(SubscriberSettingsPage) },

      // Creator Studio Workspace
      { path: 'studio', element: <Navigate to="/studio/overview" replace /> },
      { path: 'studio/overview', element: withSuspense(CreatorOverviewPage) },
      { path: 'studio/content', element: withSuspense(CreatorContentPage) },
      { path: 'studio/content/new', element: withSuspense(PostComposerPage) },
      { path: 'studio/media', element: withSuspense(CreatorMediaPage) },
      { path: 'studio/subscribers', element: withSuspense(CreatorSubscribersPage) },
      { path: 'studio/messages', element: withSuspense(CreatorMessagesPage) },
      { path: 'studio/memberships', element: withSuspense(CreatorMembershipsPage) },
      { path: 'studio/earnings', element: withSuspense(CreatorEarningsPage) },
      { path: 'studio/analytics', element: withSuspense(CreatorAnalyticsPage) },

      // Platform Administration
      { path: 'admin', element: <Navigate to="/admin/overview" replace /> },
      { path: 'admin/overview', element: withSuspense(AdminOverviewPage) },
      { path: 'admin/users', element: withSuspense(AdminUsersPage) },
      { path: 'admin/creators', element: withSuspense(AdminCreatorsPage) },
      { path: 'admin/moderation', element: withSuspense(AdminModerationPage) },
      { path: 'admin/reports', element: withSuspense(AdminReportsPage) },
      { path: 'admin/transactions', element: withSuspense(AdminTransactionsPage) },
      { path: 'admin/payouts', element: withSuspense(AdminPayoutsPage) },
      { path: 'admin/audit-logs', element: withSuspense(AdminAuditLogsPage) },

      // Catch-all
      { path: '*', element: withSuspense(NotFoundPage) },
    ],
  },
]);
