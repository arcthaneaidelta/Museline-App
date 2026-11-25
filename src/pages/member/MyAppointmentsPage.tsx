import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDemo } from '../../context/DemoContext';
import {
  Calendar,
  Clock,
  MapPin,
  Compass,
  CheckCircle2,
  XCircle,
  AlertCircle,
  FileText,
} from 'lucide-react';

export const MyAppointmentsPage: React.FC = () => {
  const { bookings, currentMember, cancelBooking } = useDemo();
  const [activeTab, setActiveTab] = useState<'UPCOMING' | 'COMPLETED' | 'CANCELLED'>('UPCOMING');

  const [selectedBookingForCancel, setSelectedBookingForCancel] = useState<string | null>(null);
  const [cancelReason, setCancelReason] = useState<string>('');

  const memberBookings = bookings.filter((b) => b.memberId === currentMember.id);
  const displayedBookings = memberBookings.filter((b) => b.status === activeTab);

  const handleConfirmCancel = () => {
    if (selectedBookingForCancel) {
      cancelBooking(selectedBookingForCancel, cancelReason || 'Cancelled by member');
      setSelectedBookingForCancel(null);
      setCancelReason('');
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest font-semibold text-[#747E68]">
            Schedule Management
          </span>
          <h1 className="font-serif text-3xl font-light text-[#243B32] mt-1">
            My Appointments
          </h1>
          <p className="text-xs text-[#747E68]">
            Review all upcoming, past, and cancelled sessions.
          </p>
        </div>

        <Link
          to="/member/book"
          className="inline-flex items-center space-x-2 px-6 py-3 bg-[#243B32] hover:bg-[#30332E] text-white rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-all shadow-sm shrink-0"
        >
          <Compass className="w-4 h-4 text-[#D9C9A9]" />
          <span>Book Session</span>
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 border-b border-[#EFECE3] pb-2 text-xs font-semibold">
        {(['UPCOMING', 'COMPLETED', 'CANCELLED'] as const).map((tab) => {
          const count = memberBookings.filter((b) => b.status === tab).length;
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl transition-all ${
                isActive
                  ? 'bg-[#243B32] text-white shadow-sm'
                  : 'bg-white hover:bg-[#EFECE3] text-[#747E68]'
              }`}
            >
              <span>{tab.charAt(0) + tab.slice(1).toLowerCase()}</span>
              <span
                className={`ml-1.5 px-2 py-0.5 rounded-full text-[10px] ${
                  isActive ? 'bg-white/20 text-white' : 'bg-[#EFECE3] text-[#30332E]'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Bookings List */}
      <div className="space-y-4">
        {displayedBookings.length === 0 ? (
          <div className="bg-white p-12 text-center rounded-2xl border border-[#EFECE3] space-y-4">
            <Calendar className="w-10 h-10 text-[#C8A995] mx-auto" />
            <h3 className="font-serif text-2xl text-[#243B32]">
              No {activeTab.toLowerCase()} appointments found.
            </h3>
            <p className="text-xs text-[#747E68] max-w-sm mx-auto">
              Explore our verified independent practitioner network and schedule a therapy session.
            </p>
            <Link
              to="/providers"
              className="inline-block mt-2 px-6 py-3 bg-[#243B32] text-white rounded-full text-xs uppercase tracking-wider font-semibold"
            >
              Discover Providers
            </Link>
          </div>
        ) : (
          displayedBookings.map((b) => (
            <div
              key={b.id}
              className="bg-white p-6 rounded-2xl border border-[#EFECE3] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-mono text-[#747E68] bg-[#F7F5EF] px-2 py-0.5 rounded border border-[#EFECE3]">
                    {b.id}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      b.status === 'UPCOMING'
                        ? 'bg-emerald-100 text-emerald-800'
                        : b.status === 'COMPLETED'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {b.status}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-normal text-[#243B32]">
                  {b.serviceName}
                </h3>
                <p className="text-xs text-[#747E68]">Practitioner: <strong className="text-[#30332E]">{b.providerName}</strong> ({b.providerTitle})</p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#747E68] pt-2">
                  <span className="flex items-center space-x-1">
                    <Calendar className="w-3.5 h-3.5 text-[#C8A995]" />
                    <span className="text-[#30332E] font-medium">{b.date}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Clock className="w-3.5 h-3.5 text-[#C8A995]" />
                    <span className="text-[#30332E] font-medium">{b.time} ({b.duration}m)</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <MapPin className="w-3.5 h-3.5 text-[#C8A995]" />
                    <span>{b.location}</span>
                  </span>
                </div>

                {b.cancellationReason && (
                  <p className="text-[11px] text-rose-700 italic pt-1">
                    Cancellation note: &ldquo;{b.cancellationReason}&rdquo;
                  </p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row items-end md:items-center gap-3 shrink-0">
                <div className="text-right sm:mr-4">
                  <span className="text-[10px] text-[#747E68] block">Fee:</span>
                  <span className="font-serif text-xl font-medium text-[#243B32]">£{b.price}</span>
                </div>

                {b.status === 'UPCOMING' && (
                  <button
                    onClick={() => setSelectedBookingForCancel(b.id)}
                    className="px-4 py-2 border border-rose-200 hover:bg-rose-50 text-rose-700 rounded-xl text-xs font-semibold transition-colors"
                  >
                    Cancel Booking
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Cancellation Modal */}
      {selectedBookingForCancel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#243B32]/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-[#F7F5EF] p-6 sm:p-8 rounded-2xl max-w-md w-full border border-[#EFECE3] shadow-2xl space-y-4">
            <h3 className="font-serif text-2xl text-[#243B32]">
              Confirm Cancellation
            </h3>
            <p className="text-xs text-[#747E68] leading-relaxed">
              Are you sure you want to cancel this booking? This releases the time slot for other members.
            </p>

            <div>
              <label className="block text-[11px] font-semibold uppercase text-[#747E68] mb-1">
                Reason for cancellation:
              </label>
              <input
                type="text"
                placeholder="e.g. Rescheduling required, work trip..."
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                className="w-full px-3 py-2 bg-white rounded-lg text-xs border border-[#EFECE3] focus:outline-none focus:border-[#243B32]"
              />
            </div>

            <div className="flex items-center justify-end space-x-3 pt-3">
              <button
                type="button"
                onClick={() => setSelectedBookingForCancel(null)}
                className="px-4 py-2 text-xs font-semibold text-[#747E68]"
              >
                Nevermind
              </button>
              <button
                type="button"
                onClick={handleConfirmCancel}
                className="px-5 py-2.5 bg-rose-700 hover:bg-rose-800 text-white rounded-full text-xs font-semibold uppercase tracking-wider transition-colors"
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
