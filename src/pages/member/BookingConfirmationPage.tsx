import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDemo } from '../../context/DemoContext';
import { Navbar } from '../../components/common/Navbar';
import { Footer } from '../../components/common/Footer';
import {
  CheckCircle2,
  Calendar,
  Clock,
  MapPin,
  ArrowRight,
  ShieldCheck,
  Share2,
} from 'lucide-react';

export const BookingConfirmationPage: React.FC = () => {
  const { bookingId } = useParams<{ bookingId: string }>();
  const { bookings, currentMember } = useDemo();

  const booking =
    bookings.find((b) => b.id === bookingId) ||
    bookings.find((b) => b.memberId === currentMember.id) ||
    bookings[0];

  return (
    <div className="bg-[#F7F5EF] min-h-screen text-[#30332E] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 pb-24 flex items-center justify-center">
        <div className="max-w-2xl w-full mx-auto px-4 sm:px-6">
          <div className="bg-white p-8 sm:p-12 rounded-3xl border border-[#EFECE3] shadow-xl text-center space-y-8 animate-in fade-in zoom-in-95 duration-400">
            {/* Visual Icon */}
            <div className="w-20 h-20 rounded-full bg-[#E8DCD5] text-[#243B32] flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10 text-[#243B32]" />
            </div>

            {/* Editorial Heading */}
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-widest font-semibold text-[#747E68]">
                Appointment Confirmed
              </span>
              <h1 className="font-serif text-3xl sm:text-5xl font-light text-[#243B32]">
                Your time is yours.
              </h1>
              <p className="text-sm text-[#747E68] max-w-md mx-auto leading-relaxed">
                Your reservation with {booking.providerName} has been recorded. A calendar invitation has been prepared for your personal portal.
              </p>
            </div>

            {/* Reference Badge */}
            <div className="inline-block px-4 py-2 bg-[#F7F5EF] rounded-full border border-[#EFECE3] text-xs font-mono font-medium text-[#243B32]">
              Booking Reference: <span className="font-bold">{booking.id}</span>
            </div>

            {/* Booking Details Card */}
            <div className="p-6 bg-[#F7F5EF] rounded-2xl border border-[#D9C9A9] text-left space-y-4">
              <div>
                <p className="text-[10px] uppercase font-bold tracking-wider text-[#747E68]">
                  Therapy Session
                </p>
                <p className="font-serif text-2xl font-normal text-[#243B32]">
                  {booking.serviceName}
                </p>
                <p className="text-xs text-[#747E68]">With {booking.providerName}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#747E68] pt-2 border-t border-[#EFECE3]">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-[#C8A995]" />
                  <span className="text-[#30332E] font-medium">{booking.date}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-[#C8A995]" />
                  <span className="text-[#30332E] font-medium">
                    {booking.time} ({booking.duration} mins)
                  </span>
                </div>
                <div className="flex items-center space-x-2 sm:col-span-2">
                  <MapPin className="w-4 h-4 text-[#C8A995]" />
                  <span className="text-[#30332E]">{booking.location}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-[#EFECE3] flex items-center justify-between text-xs">
                <span className="text-[#747E68]">Session Fee:</span>
                <span className="font-serif text-xl font-medium text-[#243B32]">
                  £{booking.price}
                </span>
              </div>
            </div>

            {/* Cancellation Notice */}
            <div className="p-4 bg-[#EFECE3]/60 rounded-xl text-xs text-[#747E68] leading-relaxed">
              <strong>Need to make changes?</strong> You may reschedule or cancel this booking directly from your Member Portal up to 24 hours prior to your scheduled time without penalty.
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link
                to="/member/appointments"
                className="w-full sm:w-auto px-8 py-4 bg-[#243B32] hover:bg-[#30332E] text-white rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-all shadow-md flex items-center justify-center space-x-2"
              >
                <span>View My Appointments</span>
                <ArrowRight className="w-4 h-4 text-[#D9C9A9]" />
              </Link>
              <Link
                to="/member"
                className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-[#F7F5EF] border border-[#EFECE3] text-[#243B32] rounded-full text-xs uppercase tracking-wider font-semibold transition-all text-center"
              >
                Back to Dashboard
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
