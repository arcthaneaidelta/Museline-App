import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { BrandLogo } from '../components/common/BrandLogo';
import { ToastContainer } from '../components/common/ToastContainer';
import { DemoSwitcher } from '../components/common/DemoSwitcher';
import { 
  LayoutDashboard, 
  Users, 
  Wrench, 
  Calendar, 
  ClipboardList, 
  HardHat, 
  FileText, 
  ShieldCheck, 
  CreditCard, 
  Settings, 
  Search, 
  Bell, 
  LogOut, 
  Menu, 
  X,
  ExternalLink
} from 'lucide-react';

export const AdminLayout: React.FC = () => {
  const { setRole, activities, companySettings } = useStore();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');

  const adminNav = [
    { label: 'Overview', path: '/admin', icon: LayoutDashboard },
    { label: 'Customers', path: '/admin/customers', icon: Users },
    { label: 'Services & Pricing', path: '/admin/services', icon: Wrench, highlight: true },
    { label: 'Bookings', path: '/admin/bookings', icon: Calendar },
    { label: 'Work Orders', path: '/admin/work-orders', icon: ClipboardList },
    { label: 'Technicians', path: '/admin/technicians', icon: HardHat },
    { label: 'Estimates', path: '/admin/estimates', icon: FileText },
    { label: 'Subscriptions', path: '/admin/subscriptions', icon: ShieldCheck },
    { label: 'Payments', path: '/admin/payments', icon: CreditCard },
    { label: 'Settings', path: '/admin/settings', icon: Settings },
  ];

  const handleSignOut = () => {
    setRole('guest');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-stone-light/20 flex flex-col md:flex-row text-charcoal font-sans">
      
      {/* Desktop Left Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-charcoal text-stone-light p-4 justify-between flex-shrink-0 border-r border-charcoal/80">
        <div className="space-y-6">
          <div className="px-2 py-1 flex items-center justify-between border-b border-white/10 pb-4">
            <BrandLogo variant="light" size="sm" showTagline={false} />
            <span className="text-[10px] font-bold uppercase tracking-wider bg-forest px-2 py-0.5 rounded text-sand">
              Operations
            </span>
          </div>

          <nav className="space-y-1">
            {adminNav.map((item) => {
              const Icon = item.icon;
              const isActive = item.path === '/admin' 
                ? location.pathname === '/admin' 
                : location.pathname.startsWith(item.path);

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-3 py-2 rounded-brand text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-forest text-porcelain shadow-sm'
                      : 'text-stone-light/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Admin User Info */}
        <div className="pt-4 border-t border-white/10 space-y-3">
          <div className="flex items-center gap-2.5 px-2">
            <div className="w-8 h-8 rounded-full bg-forest flex items-center justify-center text-sand font-bold text-xs">
              VV
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold text-porcelain truncate">
                Victor Vance
              </div>
              <div className="text-[10px] text-stone-light/60 truncate">
                Operations Director
              </div>
            </div>
          </div>

          <button
            onClick={handleSignOut}
            className="w-full flex items-center justify-center gap-1.5 py-1.5 text-xs text-stone-light/60 hover:text-status-warning transition-colors rounded hover:bg-white/5"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Exit Operations</span>
          </button>
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <div className="md:hidden bg-charcoal text-porcelain p-4 flex items-center justify-between sticky top-0 z-20">
        <BrandLogo variant="light" size="sm" />
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-1.5 text-porcelain hover:bg-white/10 rounded"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[57px] bg-charcoal text-stone-light border-b border-white/10 p-5 z-20 space-y-2 animate-in slide-in-from-top-2">
          {adminNav.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2 rounded text-xs font-semibold hover:bg-white/10"
              >
                <Icon className="w-4 h-4 text-sand" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      )}

      {/* Main Administrative Workplace */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        
        {/* Top Operations Header */}
        <header className="bg-white border-b border-stone-light px-6 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="w-4 h-4 text-charcoal-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search customers, booking #, work orders..."
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs rounded-brand border border-stone-light focus:outline-none focus:border-forest text-charcoal placeholder-charcoal-muted bg-porcelain"
              />
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <span className="hidden sm:inline text-charcoal-secondary font-medium">
              Thursday, November 26, 2026 • CA Hub
            </span>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="p-1.5 rounded hover:bg-porcelain text-charcoal-secondary transition-colors relative"
                aria-label="Alerts"
              >
                <Bell className="w-4 h-4" />
                <span className="w-2 h-2 rounded-full bg-forest absolute top-1 right-1" />
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 top-9 w-80 bg-white rounded-brand-lg shadow-modal border border-stone-light p-4 z-30 space-y-2 animate-in fade-in-50">
                  <div className="flex items-center justify-between pb-2 border-b border-stone-light font-bold text-xs text-charcoal">
                    <span>Operations Notifications</span>
                    <button onClick={() => setNotificationsOpen(false)} className="text-[10px] text-charcoal-muted">
                      Close
                    </button>
                  </div>
                  <div className="space-y-2 max-h-56 overflow-y-auto text-xs">
                    {activities.map((act) => (
                      <div key={act.id} className="p-2 rounded bg-porcelain">
                        <div className="font-semibold text-charcoal">{act.title}</div>
                        <div className="text-[11px] text-charcoal-secondary">{act.description}</div>
                        <div className="text-[10px] text-charcoal-muted mt-0.5">{act.timestamp}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/"
              target="_blank"
              className="hidden lg:flex items-center gap-1 text-xs font-semibold text-forest hover:underline"
            >
              <span>View Public Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full space-y-8">
          <Outlet />
        </main>
      </div>

      <ToastContainer />
      <DemoSwitcher />
    </div>
  );
};
