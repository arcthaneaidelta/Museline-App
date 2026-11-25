import React, { useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import {
  Calendar,
  Clock,
  User,
  CheckCircle2,
  XCircle,
  AlertCircle,
  FileText,
} from 'lucide-react';

export const ProviderAppointmentsPage: React.FC = () => {
  const { currentProvider, bookings, completeBooking, cancelBooking } = useDemo();
  const [selectedBookingForCancel, setSelectedBookingForCancel] = useState<string | null>(null);
  const [cancelReason, setCancelReason] = useState<string>('');

  const providerBookings = bookings.filter((b) => b.providerId === currentProvider.id);

  const handleConfirmCancel = () => {
    if (selectedBookingForCancel) {
      cancelBooking(
        selectedBookingForCancel,
        cancelReason || 'Cancelled by practitioner due to schedule conflict'
      );
      setSelectedBookingForCancel(null);
      setCancelReason('');
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm">
        <span className="text-xs uppercase tracking-widest font-semibold text-[#747E68]">
          Studio Schedule
        </span>
        <h1 className="font-serif text-3xl font-light text-[#243B32] mt-1">
          Appointments &amp; Member Sessions
        </h1>
        <p className="text-xs text-[#747E68]">
          View upcoming client bookings, mark treatments completed, or manage studio cancellations.
        </p>
      </div>

      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm space-y-4">
        {providerBookings.length === 0 ? (
          <p className="text-center text-xs text-[#747E68] py-8">
            No appointments booked for this studio yet.
          </p>
        ) : (
          <div className="space-y-4">
            {providerBookings.map((b) => (
              <div
                key={b.id}
                className="p-5 bg-[#F7F5EF] rounded-2xl border border-[#EFECE3] flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-[10px] text-[#747E68] bg-white px-2 py-0.5 rounded border border-[#EFECE3]">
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

                  <h3 className="font-serif text-xl font-normal text-[#243B32]">
                    {b.serviceName}
                  </h3>
                  <p className="text-xs text-[#30332E]">
                    Member: <strong>{b.memberName}</strong> &bull; {b.memberEmail}
                  </p>

                  <div className="flex flex-wrap gap-4 text-xs text-[#747E68] pt-1">
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5 text-[#C8A995]" />
                      <span>{b.date}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-[#C8A995]" />
                      <span>{b.time} ({b.duration} mins)</span>
                    </span>
                    <span className="font-semibold text-[#243B32]">Fee: £{b.price}</span>
                  </div>

                  {b.notes && (
                    <p className="text-[11px] text-[#747E68] italic pt-1">
                      Client intake note: &ldquo;{b.notes}&rdquo;
                    </p>
                  )}
                </div>

                <div className="flex items-center space-x-2 shrink-0">
                  {b.status === 'UPCOMING' && (
                    <>
                      <button
                        onClick={() => completeBooking(b.id)}
                        className="px-4 py-2 bg-[#243B32] hover:bg-[#30332E] text-white rounded-lg text-xs font-semibold transition-colors"
                      >
                        Mark Completed
                      </button>
                      <button
                        onClick={() => setSelectedBookingForCancel(b.id)}
                        className="px-4 py-2 border border-rose-200 hover:bg-rose-50 text-rose-700 rounded-lg text-xs font-semibold transition-colors"
                      >
                        Cancel
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Cancellation Modal */}
      {selectedBookingForCancel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#243B32]/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-[#F7F5EF] p-6 sm:p-8 rounded-2xl max-w-md w-full border border-[#EFECE3] shadow-2xl space-y-4">
            <h3 className="font-serif text-2xl text-[#243B32]">
              Practitioner Cancellation
            </h3>
            <p className="text-xs text-[#747E68] leading-relaxed">
              Cancel this appointment? This notifies the member and updates their portal record.
            </p>

            <div>
              <label className="block text-[11px] font-semibold uppercase text-[#747E68] mb-1">
                Reason:
              </label>
              <input
                type="text"
                placeholder="e.g. Studio maintenance or personal leave..."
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
                Keep Booking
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
