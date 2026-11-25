import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useDemo } from '../context/DemoContext';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import {
  LayoutDashboard,
  Calendar,
  Clock,
  UserCheck,
  ExternalLink,
} from 'lucide-react';

export const ProviderLayout: React.FC = () => {
  const { currentProvider } = useDemo();
  const location = useLocation();

  const navItems = [
    { label: 'Overview', path: '/provider', icon: LayoutDashboard },
    { label: 'Availability Schedule', path: '/provider/availability', icon: Clock },
    { label: 'Studio Appointments', path: '/provider/appointments', icon: Calendar },
    { label: 'Profile & Services', path: '/provider/profile', icon: UserCheck },
  ];

  return (
    <div className="bg-[#F7F5EF] min-h-screen text-[#30332E] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Banner */}
          <div className="mb-6 p-4 bg-[#243B32] text-white rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-md">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-white/20 shrink-0 border border-[#D9C9A9]">
                <img
                  src={currentProvider.avatar}
                  alt={currentProvider.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h2 className="font-serif text-lg font-medium text-white">
                    {currentProvider.name}
                  </h2>
                  <span className="text-[10px] bg-[#D9C9A9] text-[#243B32] font-bold px-2 py-0.5 rounded uppercase">
                    Provider Suite
                  </span>
                </div>
                <p className="text-xs text-[#A6B19E]">
                  {currentProvider.title} &bull; {currentProvider.location}
                </p>
              </div>
            </div>

            <Link
              to={`/providers/${currentProvider.id}`}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-xs font-semibold text-white flex items-center space-x-1.5 transition-colors"
            >
              <span>View Public Studio Profile</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#D9C9A9]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Sidebar (3 cols) */}
            <aside className="lg:col-span-3 bg-white p-5 rounded-2xl border border-[#EFECE3] shadow-sm space-y-6 sticky top-24">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#747E68]">
                Practitioner Controls
              </span>

              <nav className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive =
                    item.path === '/provider'
                      ? location.pathname === '/provider'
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
                <p className="font-semibold text-[#243B32]">Independent Schedule Notice</p>
                <p className="text-[11px] leading-relaxed">
                  Modifications to your available hours, session duration, and prices update the public No Empty Cup directory in real time.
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
