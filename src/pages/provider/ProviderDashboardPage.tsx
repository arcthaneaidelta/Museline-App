import React from 'react';
import { Link } from 'react-router-dom';
import { useDemo } from '../../context/DemoContext';
import {
  Calendar,
  Clock,
  Users,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  MapPin,
} from 'lucide-react';

export const ProviderDashboardPage: React.FC = () => {
  const { currentProvider, bookings, completeBooking, activityLogs } = useDemo();

  const providerBookings = bookings.filter((b) => b.providerId === currentProvider.id);
  const upcomingBookings = providerBookings.filter((b) => b.status === 'UPCOMING');
  const completedBookings = providerBookings.filter((b) => b.status === 'COMPLETED');

  // Count total available slots across all dates
  const totalSlots = Object.values(currentProvider.availableSlots).reduce(
    (acc, slots) => acc + slots.length,
    0
  );

  return (
    <div className="space-y-8">
      {/* Title */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest font-semibold text-[#747E68]">
            Practitioner Dashboard
          </span>
          <h1 className="font-serif text-3xl font-light text-[#243B32] mt-1">
            Welcome, {currentProvider.name}
          </h1>
          <p className="text-xs text-[#747E68]">
            Independent schedule, appointments, and client records.
          </p>
        </div>

        <Link
          to="/provider/availability"
          className="px-6 py-3 bg-[#243B32] hover:bg-[#30332E] text-white rounded-full text-xs uppercase tracking-wider font-semibold transition-all shadow-sm shrink-0"
        >
          Manage Working Hours
        </Link>
      </div>

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-[#EFECE3] shadow-sm space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#747E68]">
            Upcoming Sessions
          </span>
          <p className="font-serif text-3xl font-light text-[#243B32]">
            {upcomingBookings.length}
          </p>
          <p className="text-[11px] text-[#A6B19E]">Confirmed clients</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#EFECE3] shadow-sm space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#747E68]">
            Completed Sessions
          </span>
          <p className="font-serif text-3xl font-light text-[#243B32]">
            {completedBookings.length}
          </p>
          <p className="text-[11px] text-[#A6B19E]">History</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#EFECE3] shadow-sm space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#747E68]">
            Open Calendar Slots
          </span>
          <p className="font-serif text-3xl font-light text-[#243B32]">
            {totalSlots}
          </p>
          <p className="text-[11px] text-[#A6B19E]">Bookable by members</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#EFECE3] shadow-sm space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#747E68]">
            Client Rating
          </span>
          <p className="font-serif text-3xl font-light text-[#243B32]">
            {currentProvider.rating.toFixed(2)}
          </p>
          <p className="text-[11px] text-[#A6B19E]">{currentProvider.reviewCount} member reviews</p>
        </div>
      </div>

      {/* Upcoming Appointments Table */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-serif text-2xl font-normal text-[#243B32]">
              Upcoming Studio Appointments
            </h2>
            <p className="text-xs text-[#747E68]">
              Appointments scheduled at your {currentProvider.location} studio.
            </p>
          </div>
          <Link
            to="/provider/appointments"
            className="text-xs font-semibold text-[#243B32] hover:text-[#747E68]"
          >
            View All &rarr;
          </Link>
        </div>

        {upcomingBookings.length === 0 ? (
          <p className="text-center text-xs text-[#747E68] py-8 bg-[#F7F5EF] rounded-xl">
            No upcoming appointments scheduled at this moment.
          </p>
        ) : (
          <div className="space-y-3">
            {upcomingBookings.map((b) => (
              <div
                key={b.id}
                className="p-5 bg-[#F7F5EF] rounded-xl border border-[#EFECE3] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-serif text-lg font-medium text-[#243B32]">
                      {b.memberName}
                    </span>
                    <span className="text-xs text-[#747E68]">({b.memberEmail})</span>
                  </div>
                  <p className="text-xs font-semibold text-[#243B32]">{b.serviceName}</p>
                  <div className="flex items-center space-x-4 text-xs text-[#747E68] pt-1">
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5 text-[#C8A995]" />
                      <span>{b.date}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-[#C8A995]" />
                      <span>{b.time} ({b.duration}m)</span>
                    </span>
                  </div>
                  {b.notes && (
                    <p className="text-[11px] text-[#747E68] italic pt-1">
                      Client note: &ldquo;{b.notes}&rdquo;
                    </p>
                  )}
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => completeBooking(b.id)}
                    className="px-4 py-2 bg-[#243B32] hover:bg-[#30332E] text-white rounded-lg text-xs font-semibold transition-colors"
                  >
                    Mark Completed
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Practitioner Studio Activity */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm space-y-4">
        <h2 className="font-serif text-xl font-normal text-[#243B32]">
          Studio Activity Log
        </h2>
        <div className="space-y-2.5">
          {activityLogs
            .filter((a) => a.description.includes(currentProvider.name) || a.role === 'PROVIDER')
            .slice(0, 5)
            .map((log) => (
              <div
                key={log.id}
                className="p-3 bg-[#F7F5EF] rounded-xl border border-[#EFECE3] text-xs flex items-center justify-between"
              >
                <div>
                  <p className="font-semibold text-[#243B32]">{log.title}</p>
                  <p className="text-[#747E68]">{log.description}</p>
                </div>
                <span className="text-[10px] text-[#A6B19E]">
                  {new Date(log.timestamp).toLocaleDateString()}
                </span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};
