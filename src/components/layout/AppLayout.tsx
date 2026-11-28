import React, { useState } from 'react';
import { Outlet, useLocation, Link, useNavigate } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { PersonaSwitcher } from '../common/PersonaSwitcher';
import { CheckoutModal } from '../common/CheckoutModal';
import { ReportModal } from '../common/ReportModal';
import { GlobalSearch } from '../common/GlobalSearch';
import { Toast } from '../common/Toast';
import { ScenarioGuideModal } from '../common/ScenarioGuideModal';
import {
  Compass,
  Home,
  Search,
  MessageSquare,
  Bell,
  CreditCard,
  Settings,
  Sparkles,
  Layers,
  Users,
  DollarSign,
  BarChart3,
  ShieldCheck,
  AlertTriangle,
  FileText,
  Menu,
  X,
  LogOut,
  FolderOpen,
  PlusCircle,
  HelpCircle,
  Shield,
  Activity,
  ArrowUpRight,
} from 'lucide-react';

export const AppLayout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    currentPersonaRole,
    setPersonaRole,
    notifications,
    conversations,
    openGlobalSearch,
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scenarioGuideOpen, setScenarioGuideOpen] = useState(false);

  const pathname = location.pathname;
  const isMarketing =
    pathname === '/' ||
    pathname.startsWith('/how-it-works') ||
    pathname.startsWith('/for-creators') ||
    pathname.startsWith('/trust-and-safety') ||
    pathname.startsWith('/pricing') ||
    pathname.startsWith('/discover');

  const isSubscriberApp = pathname.startsWith('/app') || pathname.startsWith('/creator');
  const isCreatorStudio = pathname.startsWith('/studio');
  const isAdmin = pathname.startsWith('/admin');

  const unreadNotifsCount = notifications.filter((n) => !n.read).length;
  const unreadMessagesCount = conversations.reduce((acc, c) => acc + c.unreadCount, 0);

  return (
    <div className="min-h-screen bg-canvas text-charcoal flex flex-col antialiased">
      {/* Universal Top Notice Strip (Demo Environment Indicator) */}
      <div className="bg-forest text-canvas px-4 py-1.5 text-xs flex items-center justify-between border-b border-forest-light z-30">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-champagne animate-pulse" />
          <span className="font-editorial text-[10px] tracking-widest uppercase text-champagne font-semibold">
            MUSELINE DEMO ENVIRONMENT
          </span>
          <span className="text-canvas/60 hidden md:inline">·</span>
          <span className="text-canvas/80 text-[11px] hidden md:inline">
            Active Persona: <strong className="text-champagne font-medium capitalize">{currentPersonaRole}</strong> ({useStore.getState().personas[currentPersonaRole].name})
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setScenarioGuideOpen(true)}
            className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-champagne/20 text-champagne hover:bg-champagne/30 text-[11px] font-medium transition-colors"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Interactive Scenarios</span>
          </button>
          <PersonaSwitcher onOpenScenarioGuide={() => setScenarioGuideOpen(true)} />
        </div>
      </div>

      {/* Main Top Header */}
      <header className="sticky top-0 z-40 bg-canvas/90 backdrop-blur-md border-b border-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Logo & Category */}
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-lg bg-forest flex items-center justify-center border border-forest-light shadow-subtle group-hover:border-champagne transition-colors">
                <span className="font-serif text-lg text-champagne font-bold">M</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl tracking-tight text-forest font-bold leading-none">
                  MUSELINE
                </span>
                <span className="font-editorial text-[8px] uppercase tracking-[0.2em] text-charcoal-subtle">
                  Creator Economy
                </span>
              </div>
            </Link>

            {/* Public Links (when on public or marketing) */}
            {isMarketing && (
              <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-charcoal-muted">
                <Link to="/discover" className="hover:text-forest transition-colors">
                  Discover
                </Link>
                <Link to="/how-it-works" className="hover:text-forest transition-colors">
                  How It Works
                </Link>
                <Link to="/for-creators" className="hover:text-forest transition-colors">
                  For Creators
                </Link>
                <Link to="/trust-and-safety" className="hover:text-forest transition-colors">
                  Trust & Safety
                </Link>
              </nav>
            )}

            {/* Context Navigation Pills when in App / Studio / Admin */}
            {!isMarketing && (
              <div className="hidden lg:flex items-center gap-1.5 p-1 bg-surface rounded-full text-xs font-medium">
                <button
                  onClick={() => {
                    setPersonaRole('subscriber');
                    navigate('/app/home');
                  }}
                  className={`px-3 py-1 rounded-full transition-all ${
                    isSubscriberApp
                      ? 'bg-forest text-canvas shadow-xs font-semibold'
                      : 'text-charcoal-muted hover:text-charcoal'
                  }`}
                >
                  Subscriber App
                </button>
                <button
                  onClick={() => {
                    setPersonaRole('creator');
                    navigate('/studio/overview');
                  }}
                  className={`px-3 py-1 rounded-full transition-all ${
                    isCreatorStudio
                      ? 'bg-forest text-canvas shadow-xs font-semibold'
                      : 'text-charcoal-muted hover:text-charcoal'
                  }`}
                >
                  Creator Studio
                </button>
                <button
                  onClick={() => {
                    setPersonaRole('admin');
                    navigate('/admin/overview');
                  }}
                  className={`px-3 py-1 rounded-full transition-all ${
                    isAdmin
                      ? 'bg-forest text-canvas shadow-xs font-semibold'
                      : 'text-charcoal-muted hover:text-charcoal'
                  }`}
                >
                  Platform Admin
                </button>
              </div>
            )}
          </div>

          {/* Right Header Utilities */}
          <div className="flex items-center gap-3">
            {/* Global Search Button */}
            <button
              onClick={openGlobalSearch}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface hover:bg-surface/80 border border-forest/10 text-xs text-charcoal-muted transition-colors"
            >
              <Search className="w-3.5 h-3.5 text-charcoal-subtle" />
              <span className="hidden sm:inline">Search creators & stories</span>
              <kbd className="hidden sm:inline-block px-1.5 py-0.2 rounded bg-canvas text-[9px] font-mono text-charcoal-subtle">
                ⌘K
              </kbd>
            </button>

            {/* Notifications Shortcut */}
            <Link
              to="/app/notifications"
              className="relative p-2 rounded-full text-charcoal-muted hover:text-forest hover:bg-surface transition-colors"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadNotifsCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-clay" />
              )}
            </Link>

            {/* Messages Shortcut */}
            <Link
              to="/app/messages"
              className="relative p-2 rounded-full text-charcoal-muted hover:text-forest hover:bg-surface transition-colors"
              title="Messages"
            >
              <MessageSquare className="w-4 h-4" />
              {unreadMessagesCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-champagne-dark" />
              )}
            </Link>

            {/* Primary Action Button */}
            {isMarketing ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setPersonaRole('subscriber');
                    navigate('/app/home');
                  }}
                  className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-btn bg-forest hover:bg-forest-light text-canvas text-xs font-semibold shadow-subtle transition-all editorial-btn"
                >
                  Explore Demo App
                </button>
              </div>
            ) : (
              <Link
                to="/"
                className="hidden sm:inline-flex items-center gap-1 text-xs text-charcoal-muted hover:text-forest"
              >
                <span>Landing</span>
                <ArrowUpRight className="w-3 h-3" />
              </Link>
            )}

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-charcoal hover:bg-surface rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-surface bg-canvas p-4 space-y-3 animate-fade-in-up">
            <div className="grid grid-cols-3 gap-2 pb-3 border-b border-surface">
              <button
                onClick={() => {
                  setPersonaRole('subscriber');
                  setMobileMenuOpen(false);
                  navigate('/app/home');
                }}
                className={`p-2 rounded-btn text-xs font-semibold text-center ${
                  isSubscriberApp ? 'bg-forest text-canvas' : 'bg-surface text-charcoal'
                }`}
              >
                Subscriber
              </button>
              <button
                onClick={() => {
                  setPersonaRole('creator');
                  setMobileMenuOpen(false);
                  navigate('/studio/overview');
                }}
                className={`p-2 rounded-btn text-xs font-semibold text-center ${
                  isCreatorStudio ? 'bg-forest text-canvas' : 'bg-surface text-charcoal'
                }`}
              >
                Creator
              </button>
              <button
                onClick={() => {
                  setPersonaRole('admin');
                  setMobileMenuOpen(false);
                  navigate('/admin/overview');
                }}
                className={`p-2 rounded-btn text-xs font-semibold text-center ${
                  isAdmin ? 'bg-forest text-canvas' : 'bg-surface text-charcoal'
                }`}
              >
                Admin
              </button>
            </div>

            <nav className="space-y-1 text-xs font-medium text-charcoal">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="block p-2 rounded-btn hover:bg-surface"
              >
                Public Home Page
              </Link>
              <Link
                to="/discover"
                onClick={() => setMobileMenuOpen(false)}
                className="block p-2 rounded-btn hover:bg-surface"
              >
                Discover Creators
              </Link>
              <Link
                to="/app/home"
                onClick={() => setMobileMenuOpen(false)}
                className="block p-2 rounded-btn hover:bg-surface"
              >
                Subscriber Home Feed
              </Link>
              <Link
                to="/studio/overview"
                onClick={() => setMobileMenuOpen(false)}
                className="block p-2 rounded-btn hover:bg-surface"
              >
                Creator Studio Dashboard
              </Link>
              <Link
                to="/admin/overview"
                onClick={() => setMobileMenuOpen(false)}
                className="block p-2 rounded-btn hover:bg-surface"
              >
                Platform Administration
              </Link>
              <Link
                to="/trust-and-safety"
                onClick={() => setMobileMenuOpen(false)}
                className="block p-2 rounded-btn hover:bg-surface"
              >
                Trust, Privacy & Compliance Center
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Body Layout: Sidebar + Main Content */}
      <div className="flex-1 flex w-full max-w-7xl mx-auto">
        {/* Left Sidebar for Subscriber App */}
        {isSubscriberApp && (
          <aside className="hidden md:flex flex-col w-64 border-r border-surface p-4 shrink-0 space-y-6">
            <div>
              <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle font-semibold px-3 mb-2 block">
                Subscriber Space
              </span>
              <nav className="space-y-1 text-xs font-medium">
                <Link
                  to="/app/home"
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-btn transition-colors ${
                    pathname === '/app/home'
                      ? 'bg-forest text-canvas'
                      : 'text-charcoal hover:bg-surface'
                  }`}
                >
                  <Home className="w-4 h-4" />
                  <span>Home Feed</span>
                </Link>
                <Link
                  to="/app/discover"
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-btn transition-colors ${
                    pathname === '/app/discover'
                      ? 'bg-forest text-canvas'
                      : 'text-charcoal hover:bg-surface'
                  }`}
                >
                  <Compass className="w-4 h-4" />
                  <span>Discover Creators</span>
                </Link>
                <Link
                  to="/app/messages"
                  className={`flex items-center justify-between px-3 py-2.5 rounded-btn transition-colors ${
                    pathname === '/app/messages'
                      ? 'bg-forest text-canvas'
                      : 'text-charcoal hover:bg-surface'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <MessageSquare className="w-4 h-4" />
                    <span>Direct Messages</span>
                  </div>
                  {unreadMessagesCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-champagne text-forest font-bold">
                      {unreadMessagesCount}
                    </span>
                  )}
                </Link>
                <Link
                  to="/app/memberships"
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-btn transition-colors ${
                    pathname === '/app/memberships'
                      ? 'bg-forest text-canvas'
                      : 'text-charcoal hover:bg-surface'
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  <span>My Memberships</span>
                </Link>
                <Link
                  to="/app/notifications"
                  className={`flex items-center justify-between px-3 py-2.5 rounded-btn transition-colors ${
                    pathname === '/app/notifications'
                      ? 'bg-forest text-canvas'
                      : 'text-charcoal hover:bg-surface'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Bell className="w-4 h-4" />
                    <span>Notifications</span>
                  </div>
                  {unreadNotifsCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-clay text-canvas font-bold">
                      {unreadNotifsCount}
                    </span>
                  )}
                </Link>
                <Link
                  to="/app/billing"
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-btn transition-colors ${
                    pathname === '/app/billing'
                      ? 'bg-forest text-canvas'
                      : 'text-charcoal hover:bg-surface'
                  }`}
                >
                  <DollarSign className="w-4 h-4" />
                  <span>Billing & Payment History</span>
                </Link>
                <Link
                  to="/app/settings"
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-btn transition-colors ${
                    pathname === '/app/settings'
                      ? 'bg-forest text-canvas'
                      : 'text-charcoal hover:bg-surface'
                  }`}
                >
                  <Settings className="w-4 h-4" />
                  <span>Account & Privacy</span>
                </Link>
              </nav>
            </div>

            {/* Quick Profile Box */}
            <div className="mt-auto p-3 rounded-xl bg-surface/60 border border-surface flex items-center justify-between">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={useStore.getState().personas.subscriber.avatar}
                  alt="Alex"
                  className="w-8 h-8 rounded-full object-cover ring-1 ring-forest/20 shrink-0"
                />
                <div className="min-w-0">
                  <span className="text-xs font-semibold text-charcoal block truncate">
                    Alex Morgan
                  </span>
                  <span className="text-[10px] text-charcoal-subtle block">@alexmorgan</span>
                </div>
              </div>
            </div>
          </aside>
        )}

        {/* Left Sidebar for Creator Studio */}
        {isCreatorStudio && (
          <aside className="hidden md:flex flex-col w-64 border-r border-surface p-4 shrink-0 space-y-6">
            <div>
              <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle font-semibold px-3 mb-2 block">
                Creator Studio
              </span>
              <nav className="space-y-1 text-xs font-medium">
                <Link
                  to="/studio/overview"
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-btn transition-colors ${
                    pathname === '/studio/overview'
                      ? 'bg-forest text-canvas'
                      : 'text-charcoal hover:bg-surface'
                  }`}
                >
                  <BarChart3 className="w-4 h-4" />
                  <span>Overview & Metrics</span>
                </Link>
                <Link
                  to="/studio/content"
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-btn transition-colors ${
                    pathname === '/studio/content'
                      ? 'bg-forest text-canvas'
                      : 'text-charcoal hover:bg-surface'
                  }`}
                >
                  <Layers className="w-4 h-4" />
                  <span>Content Management</span>
                </Link>
                <Link
                  to="/studio/content/new"
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-btn transition-colors ${
                    pathname === '/studio/content/new'
                      ? 'bg-forest text-canvas font-semibold'
                      : 'text-forest font-semibold bg-champagne-subtle hover:bg-champagne/20'
                  }`}
                >
                  <PlusCircle className="w-4 h-4 text-champagne-dark" />
                  <span>New Exclusive Post</span>
                </Link>
                <Link
                  to="/studio/media"
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-btn transition-colors ${
                    pathname === '/studio/media'
                      ? 'bg-forest text-canvas'
                      : 'text-charcoal hover:bg-surface'
                  }`}
                >
                  <FolderOpen className="w-4 h-4" />
                  <span>Media Library</span>
                </Link>
                <Link
                  to="/studio/subscribers"
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-btn transition-colors ${
                    pathname === '/studio/subscribers'
                      ? 'bg-forest text-canvas'
                      : 'text-charcoal hover:bg-surface'
                  }`}
                >
                  <Users className="w-4 h-4" />
                  <span>Subscriber Directory</span>
                </Link>
                <Link
                  to="/studio/messages"
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-btn transition-colors ${
                    pathname === '/studio/messages'
                      ? 'bg-forest text-canvas'
                      : 'text-charcoal hover:bg-surface'
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Creator Messages</span>
                </Link>
                <Link
                  to="/studio/memberships"
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-btn transition-colors ${
                    pathname === '/studio/memberships'
                      ? 'bg-forest text-canvas'
                      : 'text-charcoal hover:bg-surface'
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Membership Tiers</span>
                </Link>
                <Link
                  to="/studio/earnings"
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-btn transition-colors ${
                    pathname === '/studio/earnings'
                      ? 'bg-forest text-canvas'
                      : 'text-charcoal hover:bg-surface'
                  }`}
                >
                  <DollarSign className="w-4 h-4" />
                  <span>Earnings & Payouts</span>
                </Link>
                <Link
                  to="/studio/analytics"
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-btn transition-colors ${
                    pathname === '/studio/analytics'
                      ? 'bg-forest text-canvas'
                      : 'text-charcoal hover:bg-surface'
                  }`}
                >
                  <Activity className="w-4 h-4" />
                  <span>Advanced Analytics</span>
                </Link>
              </nav>
            </div>

            {/* Creator Profile Shortcut */}
            <div className="mt-auto p-3 rounded-xl bg-surface/60 border border-surface flex items-center justify-between">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={useStore.getState().creators[0].avatar}
                  alt="Sofia"
                  className="w-8 h-8 rounded-full object-cover ring-1 ring-champagne shrink-0"
                />
                <div className="min-w-0">
                  <span className="text-xs font-semibold text-charcoal block truncate">
                    Sofia Bennett
                  </span>
                  <Link
                    to="/creator/sofiabennett"
                    className="text-[10px] text-forest underline hover:text-forest-dark block"
                  >
                    View Public Profile
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        )}

        {/* Left Sidebar for Admin */}
        {isAdmin && (
          <aside className="hidden md:flex flex-col w-64 border-r border-surface p-4 shrink-0 space-y-6">
            <div>
              <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle font-semibold px-3 mb-2 block">
                Platform Operations
              </span>
              <nav className="space-y-1 text-xs font-medium">
                <Link
                  to="/admin/overview"
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-btn transition-colors ${
                    pathname === '/admin/overview'
                      ? 'bg-forest text-canvas'
                      : 'text-charcoal hover:bg-surface'
                  }`}
                >
                  <BarChart3 className="w-4 h-4" />
                  <span>Platform Overview</span>
                </Link>
                <Link
                  to="/admin/users"
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-btn transition-colors ${
                    pathname === '/admin/users'
                      ? 'bg-forest text-canvas'
                      : 'text-charcoal hover:bg-surface'
                  }`}
                >
                  <Users className="w-4 h-4" />
                  <span>User Management</span>
                </Link>
                <Link
                  to="/admin/creators"
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-btn transition-colors ${
                    pathname === '/admin/creators'
                      ? 'bg-forest text-canvas'
                      : 'text-charcoal hover:bg-surface'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Creator Verification</span>
                </Link>
                <Link
                  to="/admin/moderation"
                  className={`flex items-center justify-between px-3 py-2.5 rounded-btn transition-colors ${
                    pathname === '/admin/moderation'
                      ? 'bg-forest text-canvas'
                      : 'text-charcoal hover:bg-surface'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Shield className="w-4 h-4" />
                    <span>Content Moderation</span>
                  </div>
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-clay text-canvas font-bold">
                    {useStore.getState().moderationReports.filter((r) => r.status === 'pending').length}
                  </span>
                </Link>
                <Link
                  to="/admin/reports"
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-btn transition-colors ${
                    pathname === '/admin/reports'
                      ? 'bg-forest text-canvas'
                      : 'text-charcoal hover:bg-surface'
                  }`}
                >
                  <AlertTriangle className="w-4 h-4" />
                  <span>Reports & Disputes</span>
                </Link>
                <Link
                  to="/admin/transactions"
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-btn transition-colors ${
                    pathname === '/admin/transactions'
                      ? 'bg-forest text-canvas'
                      : 'text-charcoal hover:bg-surface'
                  }`}
                >
                  <DollarSign className="w-4 h-4" />
                  <span>Transactions & Ledger</span>
                </Link>
                <Link
                  to="/admin/payouts"
                  className={`flex items-center justify-between px-3 py-2.5 rounded-btn transition-colors ${
                    pathname === '/admin/payouts'
                      ? 'bg-forest text-canvas'
                      : 'text-charcoal hover:bg-surface'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <CreditCard className="w-4 h-4" />
                    <span>Payout Approvals</span>
                  </div>
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-forest text-champagne font-bold">
                    {useStore.getState().payouts.filter((p) => p.status === 'pending').length}
                  </span>
                </Link>
                <Link
                  to="/admin/audit-logs"
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-btn transition-colors ${
                    pathname === '/admin/audit-logs'
                      ? 'bg-forest text-canvas'
                      : 'text-charcoal hover:bg-surface'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  <span>Audit Logs</span>
                </Link>
              </nav>
            </div>
          </aside>
        )}

        {/* Dynamic Route Content */}
        <main className="flex-1 min-w-0 pb-20 md:pb-12">
          <Outlet />
        </main>
      </div>

      {/* Mobile Bottom Navigation for Subscriber Space */}
      {isSubscriberApp && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-canvas/95 backdrop-blur-md border-t border-surface flex items-center justify-around py-2 px-3 shadow-elevated">
          <Link
            to="/app/home"
            className={`flex flex-col items-center gap-1 py-1 px-3 rounded-lg text-[10px] font-medium ${
              pathname === '/app/home' ? 'text-forest font-bold' : 'text-charcoal-subtle'
            }`}
          >
            <Home className="w-4 h-4" />
            <span>Home</span>
          </Link>
          <Link
            to="/app/discover"
            className={`flex flex-col items-center gap-1 py-1 px-3 rounded-lg text-[10px] font-medium ${
              pathname === '/app/discover' ? 'text-forest font-bold' : 'text-charcoal-subtle'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>Discover</span>
          </Link>
          <Link
            to="/app/messages"
            className={`relative flex flex-col items-center gap-1 py-1 px-3 rounded-lg text-[10px] font-medium ${
              pathname === '/app/messages' ? 'text-forest font-bold' : 'text-charcoal-subtle'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Messages</span>
            {unreadMessagesCount > 0 && (
              <span className="absolute top-0 right-3 w-2 h-2 rounded-full bg-champagne-dark" />
            )}
          </Link>
          <Link
            to="/app/memberships"
            className={`flex flex-col items-center gap-1 py-1 px-3 rounded-lg text-[10px] font-medium ${
              pathname === '/app/memberships' ? 'text-forest font-bold' : 'text-charcoal-subtle'
            }`}
          >
            <CreditCard className="w-4 h-4" />
            <span>Memberships</span>
          </Link>
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="flex flex-col items-center gap-1 py-1 px-3 rounded-lg text-[10px] font-medium text-charcoal-subtle"
          >
            <Menu className="w-4 h-4" />
            <span>More</span>
          </button>
        </div>
      )}

      {/* Global Modals & Overlay Roots */}
      <CheckoutModal />
      <ReportModal />
      <GlobalSearch />
      <ScenarioGuideModal
        isOpen={scenarioGuideOpen}
        onClose={() => setScenarioGuideOpen(false)}
      />
      <Toast />
    </div>
  );
};
