import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDemo } from '../../context/DemoContext';
import {
  Calendar,
  Clock,
  MapPin,
  CreditCard,
  ShieldCheck,
  Compass,
  ArrowRight,
  AlertTriangle,
  Sparkles,
  ChevronRight,
  User,
  CheckCircle2,
  XCircle,
} from 'lucide-react';

export const MemberDashboardPage: React.FC = () => {
  const {
    currentMember,
    bookings,
    providers,
    activityLogs,
    cancelBooking,
    retryFailedPayment,
    config,
  } = useDemo();
  const navigate = useNavigate();

  // Cancel modal state
  const [cancelModalBookingId, setCancelModalBookingId] = useState<string | null>(null);
  const [cancelReason, setCancelReason] = useState<string>('');

  // Sarah's bookings
  const memberBookings = bookings.filter((b) => b.memberId === currentMember.id);
  const upcomingBookings = memberBookings.filter((b) => b.status === 'UPCOMING');
  const completedBookings = memberBookings.filter((b) => b.status === 'COMPLETED');

  // Filter 3 recommended providers
  const recommendedProviders = providers.slice(0, 3);

  // Status badge styling
  const statusBadge = (status: string) => {
    switch (status) {
      case 'ACTIVE':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'PAST_DUE':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'CANCELLED':
        return 'bg-gray-100 text-gray-700 border-gray-200';
      case 'EXPIRED':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      default:
        return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };

  const handleConfirmCancel = () => {
    if (cancelModalBookingId) {
      cancelBooking(cancelModalBookingId, cancelReason || 'Cancelled from dashboard');
      setCancelModalBookingId(null);
      setCancelReason('');
    }
  };

  return (
    <div className="space-y-8">
      {/* 10.1 Greeting Banner */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest font-semibold text-[#747E68]">
            Member Sanctuary
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-light text-[#243B32] mt-1">
            Good morning, {currentMember.firstName}.
          </h1>
          <p className="text-xs sm:text-sm text-[#747E68] mt-1">
            Here's a little space to focus on you.
          </p>
        </div>

        <Link
          to="/member/book"
          className="inline-flex items-center space-x-2 px-6 py-3.5 bg-[#243B32] hover:bg-[#30332E] text-white rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-all shadow-sm shrink-0"
        >
          <Compass className="w-4 h-4 text-[#D9C9A9]" />
          <span>Book An Appointment</span>
        </Link>
      </div>

      {/* 10.1 Four Overview Metric Cards (derived from real state) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Status */}
        <div className="bg-white p-5 rounded-2xl border border-[#EFECE3] shadow-sm space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#747E68]">
            Membership Status
          </span>
          <div className="flex items-center space-x-2">
            <span
              className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${statusBadge(
                currentMember.membershipStatus
              )}`}
            >
              {currentMember.membershipStatus}
            </span>
          </div>
          <p className="text-[11px] text-[#A6B19E]">
            {currentMember.membershipStatus === 'ACTIVE'
              ? 'Full booking access'
              : 'Booking access paused'}
          </p>
        </div>

        {/* Upcoming */}
        <div className="bg-white p-5 rounded-2xl border border-[#EFECE3] shadow-sm space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#747E68]">
            Upcoming Sessions
          </span>
          <p className="font-serif text-3xl font-light text-[#243B32]">
            {upcomingBookings.length}
          </p>
          <p className="text-[11px] text-[#A6B19E]">Confirmed on calendar</p>
        </div>

        {/* Total bookings */}
        <div className="bg-white p-5 rounded-2xl border border-[#EFECE3] shadow-sm space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#747E68]">
            Completed Sessions
          </span>
          <p className="font-serif text-3xl font-light text-[#243B32]">
            {completedBookings.length}
          </p>
          <p className="text-[11px] text-[#A6B19E]">Total history</p>
        </div>

        {/* Next Billing Date */}
        <div className="bg-white p-5 rounded-2xl border border-[#EFECE3] shadow-sm space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#747E68]">
            Next Billing Date
          </span>
          <p className="font-serif text-2xl font-light text-[#243B32]">
            {currentMember.nextBillingDate}
          </p>
          <p className="text-[11px] text-[#A6B19E]">
            {config.currency}{config.membershipMonthlyPrice} / month
          </p>
        </div>
      </div>

      {/* 10.2 Membership Status Card & Payment Issue Notice */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#EFECE3] gap-2">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-[#747E68]">
              Active Plan
            </span>
            <h2 className="font-serif text-2xl font-normal text-[#243B32]">
              {currentMember.planName}
            </h2>
          </div>
          <div className="text-right">
            <span className="font-serif text-2xl font-medium text-[#243B32]">
              {config.currency}{config.membershipMonthlyPrice}
            </span>
            <span className="text-xs text-[#747E68]"> / month</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#747E68]">
          <div>
            <span className="block font-semibold text-[#243B32]">Payment Status:</span>
            <span
              className={`font-medium ${
                currentMember.paymentStatus === 'PAID'
                  ? 'text-emerald-700'
                  : currentMember.paymentStatus === 'FAILED'
                  ? 'text-rose-700'
                  : 'text-amber-700'
              }`}
            >
              {currentMember.paymentStatus}
            </span>
          </div>
          <div>
            <span className="block font-semibold text-[#243B32]">Enrolled Since:</span>
            <span>{currentMember.joinDate}</span>
          </div>
          <div>
            <span className="block font-semibold text-[#243B32]">Billing Renewal:</span>
            <span>{currentMember.nextBillingDate}</span>
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <Link
            to="/member/membership"
            className="text-xs font-semibold uppercase tracking-wider text-[#243B32] hover:text-[#747E68] flex items-center space-x-1"
          >
            <span>Manage Membership &amp; Billing</span>
            <ChevronRight className="w-4 h-4 text-[#C8A995]" />
          </Link>
        </div>
      </div>

      {/* 10.3 Upcoming Appointments */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-serif text-2xl font-normal text-[#243B32]">
              Upcoming Appointments
            </h2>
            <p className="text-xs text-[#747E68]">
              Your next confirmed sessions with independent practitioners.
            </p>
          </div>
          <Link
            to="/member/appointments"
            className="text-xs font-semibold text-[#243B32] hover:text-[#747E68]"
          >
            View All ({memberBookings.length})
          </Link>
        </div>

        {upcomingBookings.length === 0 ? (
          <div className="p-8 bg-[#F7F5EF] rounded-2xl text-center space-y-3">
            <Calendar className="w-8 h-8 text-[#C8A995] mx-auto" />
            <p className="font-serif text-xl text-[#243B32]">No upcoming sessions scheduled.</p>
            <p className="text-xs text-[#747E68]">
              Make space for yourself by reserving a restorative session.
            </p>
            <Link
              to="/member/book"
              className="inline-block mt-2 px-6 py-2.5 bg-[#243B32] text-white rounded-full text-xs uppercase tracking-wider font-semibold"
            >
              Schedule A Session
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {upcomingBookings.map((booking) => (
              <div
                key={booking.id}
                className="p-5 bg-[#F7F5EF] rounded-xl border border-[#EFECE3] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-serif text-lg font-medium text-[#243B32]">
                      {booking.serviceName}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-100 text-emerald-800">
                      {booking.status}
                    </span>
                  </div>
                  <p className="text-xs text-[#747E68]">With {booking.providerName}</p>
                  <div className="flex flex-wrap gap-4 text-xs text-[#747E68] pt-1">
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5 text-[#C8A995]" />
                      <span>{booking.date}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-[#C8A995]" />
                      <span>{booking.time} ({booking.duration}m)</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-[#C8A995]" />
                      <span>{booking.location}</span>
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-2 shrink-0">
                  <button
                    onClick={() => setCancelModalBookingId(booking.id)}
                    className="px-4 py-2 border border-[#EFECE3] hover:bg-rose-50 text-rose-700 rounded-lg text-xs font-medium transition-colors"
                  >
                    Cancel Booking
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 10.4 Recommended Providers */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-serif text-2xl font-normal text-[#243B32]">
              Recommended Practitioners
            </h2>
            <p className="text-xs text-[#747E68]">
              Curated independent practitioners based on your restorative interests.
            </p>
          </div>
          <Link
            to="/providers"
            className="text-xs font-semibold text-[#243B32] hover:text-[#747E68]"
          >
            Explore Directory &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {recommendedProviders.map((prov) => (
            <Link
              key={prov.id}
              to={`/providers/${prov.id}`}
              className="group p-4 bg-[#F7F5EF] hover:bg-[#EFECE3] rounded-xl border border-[#EFECE3] transition-all space-y-3"
            >
              <div className="aspect-[4/3] rounded-lg overflow-hidden bg-[#EFECE3]">
                <img
                  src={prov.avatar}
                  alt={prov.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-[#747E68]">{prov.category}</p>
                <h3 className="font-serif text-lg font-medium text-[#243B32] group-hover:text-[#747E68]">
                  {prov.name}
                </h3>
                <p className="text-xs text-[#747E68] line-clamp-1">{prov.title}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* 10.6 Recent Activity Timeline (derived from simulated state) */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm space-y-4">
        <h2 className="font-serif text-xl font-normal text-[#243B32]">
          Recent Account Activity
        </h2>
        <div className="space-y-3">
          {activityLogs.slice(0, 5).map((log) => (
            <div
              key={log.id}
              className="p-3 bg-[#F7F5EF] rounded-xl border border-[#EFECE3] text-xs flex items-start justify-between gap-4"
            >
              <div className="space-y-0.5">
                <p className="font-semibold text-[#243B32]">{log.title}</p>
                <p className="text-[#747E68] leading-relaxed">{log.description}</p>
              </div>
              <span className="text-[10px] text-[#A6B19E] shrink-0">
                {new Date(log.timestamp).toLocaleDateString()}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Cancel Appointment Modal */}
      {cancelModalBookingId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#243B32]/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-[#F7F5EF] p-6 sm:p-8 rounded-2xl max-w-md w-full border border-[#EFECE3] shadow-2xl space-y-4">
            <h3 className="font-serif text-2xl text-[#243B32]">
              Cancel This Appointment?
            </h3>
            <p className="text-xs text-[#747E68] leading-relaxed">
              Cancelling releases this calendar slot back into the practitioner's availability and sends an automated notification.
            </p>

            <div>
              <label className="block text-[11px] font-semibold uppercase text-[#747E68] mb-1">
                Reason for cancellation (optional):
              </label>
              <input
                type="text"
                placeholder="e.g. Schedule conflict, feeling unwell..."
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                className="w-full px-3 py-2 bg-white rounded-lg text-xs border border-[#EFECE3] focus:outline-none focus:border-[#243B32]"
              />
            </div>

            <div className="flex items-center justify-end space-x-3 pt-3">
              <button
                type="button"
                onClick={() => setCancelModalBookingId(null)}
                className="px-4 py-2 text-xs font-semibold text-[#747E68] hover:text-[#30332E]"
              >
                Keep Appointment
              </button>
              <button
                type="button"
                onClick={handleConfirmCancel}
                className="px-5 py-2.5 bg-rose-700 hover:bg-rose-800 text-white rounded-full text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm"
              >
                Confirm Cancellation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
