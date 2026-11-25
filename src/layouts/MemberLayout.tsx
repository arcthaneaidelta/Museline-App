import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useDemo } from '../context/DemoContext';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import {
  LayoutDashboard,
  Calendar,
  Compass,
  CreditCard,
  Bell,
  Settings,
  ShieldAlert,
} from 'lucide-react';

export const MemberLayout: React.FC = () => {
  const { currentMember, notifications, retryFailedPayment } = useDemo();
  const location = useLocation();

  const unreadNotifs = notifications.filter(
    (n) => !n.read && (!n.memberId || n.memberId === currentMember.id)
  ).length;

  const navItems = [
    { label: 'Overview', path: '/member', icon: LayoutDashboard },
    { label: 'Book Appointment', path: '/member/book', icon: Compass },
    { label: 'My Appointments', path: '/member/appointments', icon: Calendar },
    { label: 'Membership & Billing', path: '/member/membership', icon: CreditCard },
    { label: 'Notifications', path: '/member/notifications', icon: Bell, badge: unreadNotifs },
    { label: 'Account Settings', path: '/member/settings', icon: Settings },
  ];

  const isPastDue = currentMember.membershipStatus === 'PAST_DUE';

  return (
    <div className="bg-[#F7F5EF] min-h-screen text-[#30332E] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Global Past Due Notification Banner across Member Portal */}
          {isPastDue && (
            <div className="mb-6 p-4 bg-amber-50 border border-amber-300 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-amber-900 shadow-sm animate-in fade-in">
              <div className="flex items-center space-x-2.5">
                <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0" />
                <div>
                  <span className="font-bold text-amber-950">
                    Payment Attention Required:
                  </span>{' '}
                  There's a little issue with your latest membership payment. Please update your payment details to restore your booking access.
                </div>
              </div>
              <button
                onClick={() => retryFailedPayment()}
                className="px-4 py-2 bg-amber-700 hover:bg-amber-800 text-white rounded-full font-semibold uppercase tracking-wider text-[11px] shrink-0 transition-colors shadow-sm"
              >
                Resolve Payment
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Sidebar (3 Cols) */}
            <aside className="lg:col-span-3 bg-white p-5 rounded-2xl border border-[#EFECE3] shadow-sm space-y-6 sticky top-24">
              {/* Member Profile Snip */}
              <div className="flex items-center space-x-3 pb-4 border-b border-[#EFECE3]">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-[#EFECE3] shrink-0">
                  <img
                    src={currentMember.avatar}
                    alt={currentMember.firstName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="font-serif text-lg font-medium text-[#243B32] truncate">
                    {currentMember.firstName} {currentMember.lastName}
                  </h3>
                  <div className="flex items-center space-x-1.5 mt-0.5">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        currentMember.membershipStatus === 'ACTIVE'
                          ? 'bg-emerald-600'
                          : currentMember.membershipStatus === 'PAST_DUE'
                          ? 'bg-amber-500'
                          : 'bg-gray-400'
                      }`}
                    />
                    <span className="text-[11px] font-semibold tracking-wider uppercase text-[#747E68]">
                      {currentMember.membershipStatus}
                    </span>
                  </div>
                </div>
              </div>

              {/* Navigation Items */}
              <nav className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive =
                    item.path === '/member'
                      ? location.pathname === '/member'
                      : location.pathname.startsWith(item.path);

                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                        isActive
                          ? 'bg-[#243B32] text-white shadow-sm'
                          : 'text-[#30332E] hover:bg-[#F7F5EF] hover:text-[#243B32]'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <Icon
                          className={`w-4 h-4 ${
                            isActive ? 'text-[#D9C9A9]' : 'text-[#747E68]'
                          }`}
                        />
                        <span>{item.label}</span>
                      </div>
                      {item.badge !== undefined && item.badge > 0 && (
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            isActive ? 'bg-white text-[#243B32]' : 'bg-[#C8A995] text-white'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </nav>

              {/* Status Note */}
              <div className="pt-3 border-t border-[#EFECE3] text-[11px] text-[#A6B19E] space-y-1">
                <p>NEC Member ID: <span className="font-mono text-[#30332E]">{currentMember.id}</span></p>
                <p>Plan: {currentMember.planName}</p>
              </div>
            </aside>

            {/* Portal Main Content (9 Cols) */}
            <div className="lg:col-span-9">
              <Outlet />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
