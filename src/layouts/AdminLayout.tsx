import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import {
  LayoutDashboard,
  Users,
  Sparkles,
  Calendar,
  CreditCard,
  Activity,
  ShieldCheck,
} from 'lucide-react';

export const AdminLayout: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { label: 'Overview & KPIs', path: '/admin', icon: LayoutDashboard },
    { label: 'Member Management', path: '/admin/members', icon: Users },
    { label: 'Provider Management', path: '/admin/providers', icon: Sparkles },
    { label: 'Booking Management', path: '/admin/bookings', icon: Calendar },
    { label: 'Membership Statuses', path: '/admin/memberships', icon: CreditCard },
    { label: 'Payment Activity', path: '/admin/payments', icon: CreditCard },
    { label: 'System Timeline', path: '/admin/activity', icon: Activity },
  ];

  return (
    <div className="bg-[#F7F5EF] min-h-screen text-[#30332E] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Admin Header Banner */}
          <div className="mb-6 p-4 bg-[#243B32] text-white rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-md">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-[#D9C9A9]">
                <ShieldCheck className="w-5 h-5 text-[#D9C9A9]" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h2 className="font-serif text-lg font-medium text-white">
                    Platform Administration Suite
                  </h2>
                  <span className="text-[10px] bg-[#D9C9A9] text-[#243B32] font-bold px-2 py-0.5 rounded uppercase">
                    Central Management
                  </span>
                </div>
                <p className="text-xs text-[#A6B19E]">
                  Authoritative membership status control, provider scheduling, and booking oversight.
                </p>
              </div>
            </div>

            <div className="text-xs text-[#A6B19E] bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">
              Live Interconnected State
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Sidebar (3 cols) */}
            <aside className="lg:col-span-3 bg-white p-5 rounded-2xl border border-[#EFECE3] shadow-sm space-y-6 sticky top-24">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#747E68]">
                Management Areas
              </span>

              <nav className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive =
                    item.path === '/admin'
                      ? location.pathname === '/admin'
                      : location.pathname.startsWith(item.path);

                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                        isActive
                          ? 'bg-[#243B32] text-white shadow-sm'
                          : 'text-[#30332E] hover:bg-[#F7F5EF] hover:text-[#243B32]'
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 ${
                          isActive ? 'text-[#D9C9A9]' : 'text-[#747E68]'
                        }`}
                      />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>

              <div className="pt-4 border-t border-[#EFECE3] text-xs text-[#747E68] space-y-2">
                <p className="font-semibold text-[#243B32]">State Synchronization</p>
                <p className="text-[11px] leading-relaxed">
                  Status changes made here dynamically alter the Member Portal and enforce/restore calendar booking eligibility in real time.
                </p>
              </div>
            </aside>

            {/* Content (9 cols) */}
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
