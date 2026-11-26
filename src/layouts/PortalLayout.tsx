import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { BrandLogo } from '../components/common/BrandLogo';
import { ToastContainer } from '../components/common/ToastContainer';
import { DemoSwitcher } from '../components/common/DemoSwitcher';
import { 
  Home, 
  Calendar, 
  Clock, 
  FileText, 
  ShieldCheck, 
  CreditCard, 
  User, 
  PlusCircle, 
  Bell, 
  LogOut, 
  Menu, 
  X, 
  ChevronDown,
  Building
} from 'lucide-react';

export const PortalLayout: React.FC = () => {
  const { 
    activeCustomerId, 
    customers, 
    properties, 
    setRole, 
    activities 
  } = useStore();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const customer = customers.find((c) => c.id === activeCustomerId) || customers[0];
  const customerProperties = properties.filter((p) => p.customerId === activeCustomerId);
  const defaultProperty = customerProperties.find((p) => p.isDefault) || customerProperties[0];

  const navItems = [
    { label: 'Overview', path: '/portal', icon: Home },
    { label: 'Book a Service', path: '/portal/book', icon: PlusCircle, highlight: true },
    { label: 'Service Requests', path: '/portal/requests', icon: Clock },
    { label: 'Custom Estimates', path: '/portal/estimates', icon: FileText },
    { label: 'My Properties', path: '/portal/properties', icon: Building },
    { label: 'Maintenance Plan', path: '/portal/maintenance', icon: ShieldCheck },
    { label: 'Payments & Invoices', path: '/portal/payments', icon: CreditCard },
    { label: 'Profile Settings', path: '/portal/profile', icon: User }
  ];

  const handleSignOut = () => {
    setRole('guest');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-porcelain flex flex-col md:flex-row text-charcoal">
      
      {/* Desktop Left Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-stone-light/80 p-5 justify-between flex-shrink-0">
        <div className="space-y-6">
          <div className="pb-4 border-b border-stone-light">
            <BrandLogo variant="dark" size="sm" showTagline={false} />
            <div className="text-[11px] font-bold uppercase tracking-wider text-sage mt-2">
              Customer Portal
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = item.path === '/portal' 
                ? location.pathname === '/portal' 
                : location.pathname.startsWith(item.path);

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-brand text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-forest text-porcelain shadow-sm'
                      : item.highlight
                      ? 'bg-sage-light text-forest hover:bg-forest hover:text-porcelain'
                      : 'text-charcoal-secondary hover:text-charcoal hover:bg-ivory'
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Customer Profile Bottom Info */}
        <div className="pt-4 border-t border-stone-light space-y-3">
          <div className="flex items-center gap-2.5">
            <img
              src={customer.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}
              alt={customer.firstName}
              className="w-8 h-8 rounded-full object-cover border border-stone-light"
            />
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold text-charcoal truncate">
                {customer.firstName} {customer.lastName}
              </div>
              <div className="text-[11px] text-charcoal-secondary truncate">
                {customer.email}
              </div>
            </div>
          </div>

          <button
            onClick={handleSignOut}
            className="w-full flex items-center justify-center gap-1.5 py-2 text-xs text-charcoal-muted hover:text-status-error transition-colors rounded-brand hover:bg-stone-light/30"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden bg-white border-b border-stone-light p-4 flex items-center justify-between sticky top-0 z-20">
        <BrandLogo variant="dark" size="sm" />
        <div className="flex items-center gap-2">
          <Link
            to="/portal/book"
            className="px-3 py-1.5 rounded-brand bg-forest text-porcelain text-xs font-bold"
          >
            + Book
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 text-charcoal hover:bg-ivory rounded"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[57px] bg-white border-b border-stone-light shadow-modal p-5 z-20 space-y-2 animate-in slide-in-from-top-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2 rounded-brand text-xs font-semibold text-charcoal hover:bg-ivory"
              >
                <Icon className="w-4 h-4 text-forest" />
                <span>{item.label}</span>
              </Link>
            );
          })}
          <div className="pt-2 border-t border-stone-light">
            <button
              onClick={handleSignOut}
              className="w-full py-2 text-xs font-semibold text-status-error flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        
        {/* Top Header Bar */}
        <header className="bg-white border-b border-stone-light/70 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-charcoal">
              Good morning, {customer.firstName}.
            </h2>
            <p className="text-[11px] text-charcoal-secondary">
              Managing: {defaultProperty?.nickname || '1248 Willow Creek Drive'} ({defaultProperty?.city || 'San Jose'})
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Notifications Toggle */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 rounded-brand hover:bg-ivory text-charcoal-secondary transition-colors relative"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                <span className="w-2 h-2 rounded-full bg-forest absolute top-1.5 right-1.5" />
              </button>

              {showNotifications && (
                <div className="absolute right-0 top-10 w-80 bg-white rounded-brand-lg shadow-modal border border-stone-light p-4 z-30 space-y-2 animate-in fade-in-50">
                  <div className="flex items-center justify-between pb-2 border-b border-stone-light">
                    <span className="text-xs font-bold text-charcoal">Activity Feed</span>
                    <button 
                      onClick={() => setShowNotifications(false)}
                      className="text-[10px] text-charcoal-muted hover:text-charcoal"
                    >
                      Close
                    </button>
                  </div>
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {activities.slice(0, 4).map((act) => (
                      <div key={act.id} className="p-2 rounded bg-porcelain text-xs space-y-0.5">
                        <div className="font-semibold text-charcoal">{act.title}</div>
                        <div className="text-[11px] text-charcoal-secondary">{act.description}</div>
                        <div className="text-[10px] text-charcoal-muted">{act.timestamp}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/portal/book"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-brand text-xs font-semibold bg-forest text-porcelain hover:bg-forest-hover shadow-sm"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Book Service</span>
            </Link>
          </div>
        </header>

        {/* Child Page Content */}
        <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full">
          <Outlet />
        </main>
      </div>

      <ToastContainer />
      <DemoSwitcher />
    </div>
  );
};
