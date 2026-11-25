import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { useDemo } from '../../context/DemoContext';
import { Navbar } from '../../components/common/Navbar';
import { Footer } from '../../components/common/Footer';
import {
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  Check,
  ShieldAlert,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  CreditCard,
  RotateCcw,
} from 'lucide-react';

export const BookingJourneyPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const {
    providers,
    currentMember,
    createBooking,
    retryFailedPayment,
    reactivateMembership,
  } = useDemo();

  // Initial provider and service from query params or defaults
  const paramProviderId = searchParams.get('providerId') || 'PROV-01';
  const paramServiceId = searchParams.get('serviceId') || '';

  const [selectedProviderId, setSelectedProviderId] = useState<string>(paramProviderId);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(paramServiceId);
  const [selectedDate, setSelectedDate] = useState<string>('2027-01-04');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [step, setStep] = useState<number>(1);
  const [bookingError, setBookingError] = useState<string | null>(null);

  // Calendar month state (defaulting to January 2027)
  const [currentYear, setCurrentYear] = useState<number>(2027);
  const [currentMonth, setCurrentMonth] = useState<number>(0); // 0 = Jan

  const provider = providers.find((p) => p.id === selectedProviderId) || providers[0];

  useEffect(() => {
    // If no service selected or provider changed, default to first service
    if (!selectedServiceId || !provider.services.some((s) => s.id === selectedServiceId)) {
      if (provider.services.length > 0) {
        setSelectedServiceId(provider.services[0].id);
      }
    }
  }, [provider, selectedServiceId]);

  const service = provider.services.find((s) => s.id === selectedServiceId) || provider.services[0];

  // Available slots for selected date on THIS specific provider
  const availableSlotsForDate = useMemo(() => {
    const rawSlots = provider.availableSlots[selectedDate] || [];
    const bookedSlots = provider.bookedSlots[selectedDate] || [];
    return rawSlots.map((time) => ({
      time,
      isBooked: bookedSlots.includes(time),
    }));
  }, [provider, selectedDate]);

  // Calendar grid generator
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay(); // 0 = Sunday

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  // 9.2 Booking Eligibility Gate Check
  const isEligible = currentMember.membershipStatus === 'ACTIVE';

  const handleConfirmAppointment = () => {
    if (!isEligible) {
      setBookingError('Membership eligibility verification failed.');
      return;
    }

    if (!selectedTime) {
      setBookingError('Please choose a time slot.');
      return;
    }

    const result = createBooking({
      providerId: provider.id,
      serviceId: service.id,
      date: selectedDate,
      time: selectedTime,
      notes,
    });

    if (result.success && result.bookingId) {
      navigate(`/member/book/confirmation/${result.bookingId}`);
    } else {
      setBookingError(result.error || 'Failed to complete booking');
    }
  };

  return (
    <div className="bg-[#F7F5EF] min-h-screen text-[#30332E] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Title & Step Breadcrumbs */}
          <div className="mb-8 space-y-2">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#747E68]">
              Appointment Booking Journey
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-light text-[#243B32]">
              Reserve Your Time
            </h1>
            <p className="text-xs text-[#747E68]">
              Step {step} of 3 &bull; All appointment bookings synchronize directly with independent practitioner studios.
            </p>
          </div>

          {/* 9.2 ELIGIBILITY GATE BANNER: BLOCKS NEW BOOKINGS IF NOT ACTIVE */}
          {!isEligible && (
            <div className="mb-8 p-6 bg-white rounded-2xl border-2 border-amber-300 shadow-md space-y-4 animate-in fade-in">
              <div className="flex items-start space-x-3 text-amber-900">
                <ShieldAlert className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-serif text-xl font-medium text-amber-950">
                    Booking Access Suspended — Membership Not Active
                  </h3>
                  <p className="text-xs text-amber-800 leading-relaxed mt-1">
                    {currentMember.membershipStatus === 'PAST_DUE' && (
                      <>
                        Your latest monthly renewal payment is <strong>Past Due</strong>. Please update your payment method or retry your billing to restore instant appointment scheduling.
                      </>
                    )}
                    {currentMember.membershipStatus === 'CANCELLED' && (
                      <>
                        Your No Empty Cup membership is currently <strong>Cancelled</strong>. Reactivate your membership to schedule new sessions with independent practitioners.
                      </>
                    )}
                    {currentMember.membershipStatus === 'EXPIRED' && (
                      <>
                        Your membership subscription has <strong>Expired</strong>. Please renew your membership to proceed with booking.
                      </>
                    )}
                    {currentMember.membershipStatus === 'PENDING' && (
                      <>
                        Your membership is <strong>Pending</strong> verification. Once activated, booking will become immediately accessible.
                      </>
                    )}
                  </p>
                </div>
              </div>

              {/* Instant Resolution Button inside Gate */}
              <div className="pt-2 flex flex-wrap gap-3">
                {currentMember.membershipStatus === 'PAST_DUE' && (
                  <button
                    onClick={() => retryFailedPayment()}
                    className="px-5 py-2.5 bg-amber-700 hover:bg-amber-800 text-white rounded-full text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm"
                  >
                    Resolve Payment &amp; Restore Access
                  </button>
                )}

                {currentMember.membershipStatus === 'CANCELLED' && (
                  <button
                    onClick={() => reactivateMembership()}
                    className="px-5 py-2.5 bg-[#243B32] hover:bg-[#30332E] text-white rounded-full text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm"
                  >
                    Reactivate Membership
                  </button>
                )}

                <Link
                  to="/member/membership"
                  className="px-5 py-2.5 bg-[#F7F5EF] hover:bg-[#EFECE3] border border-[#EFECE3] text-[#243B32] rounded-full text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  Manage Membership Details
                </Link>
              </div>
            </div>
          )}

          {bookingError && (
            <div className="mb-6 p-4 bg-rose-50 border border-rose-200 text-rose-900 rounded-xl text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{bookingError}</span>
            </div>
          )}

          {/* Step 1: Select Practitioner & Therapy */}
          {step === 1 && (
            <div className="space-y-8">
              {/* Practitioner Select */}
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-xl font-normal text-[#243B32]">
                    1. Select Independent Practitioner
                  </h2>
                  <span className="text-xs text-[#747E68]">
                    {providers.length} verified practitioners
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {providers.map((p) => {
                    const isSelected = p.id === selectedProviderId;
                    return (
                      <div
                        key={p.id}
                        onClick={() => setSelectedProviderId(p.id)}
                        className={`p-4 rounded-xl border cursor-pointer transition-all flex items-center space-x-3.5 ${
                          isSelected
                            ? 'border-[#243B32] bg-[#F7F5EF] shadow-sm ring-1 ring-[#243B32]'
                            : 'border-[#EFECE3] hover:border-[#D9C9A9] bg-white'
                        }`}
                      >
                        <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 bg-[#EFECE3]">
                          <img
                            src={p.avatar}
                            alt={p.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-serif text-base font-medium text-[#243B32] truncate">
                            {p.name}
                          </p>
                          <p className="text-[11px] text-[#747E68] truncate">{p.category}</p>
                          <p className="text-[10px] text-[#A6B19E] truncate">{p.location}</p>
                        </div>
                        {isSelected && <Check className="w-4 h-4 text-[#243B32] shrink-0" />}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Service Select */}
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm space-y-4">
                <h2 className="font-serif text-xl font-normal text-[#243B32]">
                  2. Select Desired Therapy with {provider.name}
                </h2>

                <div className="space-y-3">
                  {provider.services.map((s) => {
                    const isSelected = s.id === selectedServiceId;
                    return (
                      <div
                        key={s.id}
                        onClick={() => setSelectedServiceId(s.id)}
                        className={`p-4 rounded-xl border cursor-pointer transition-all flex items-start justify-between ${
                          isSelected
                            ? 'border-[#243B32] bg-[#F7F5EF] shadow-sm ring-1 ring-[#243B32]'
                            : 'border-[#EFECE3] hover:border-[#D9C9A9] bg-white'
                        }`}
                      >
                        <div className="space-y-1 pr-4">
                          <p className="font-serif text-lg font-medium text-[#243B32]">
                            {s.name}
                          </p>
                          <p className="text-xs text-[#747E68] leading-relaxed">
                            {s.description}
                          </p>
                          <div className="flex items-center space-x-3 text-[11px] text-[#747E68] pt-1">
                            <span className="flex items-center space-x-1">
                              <Clock className="w-3 h-3 text-[#C8A995]" />
                              <span>{s.duration} minutes</span>
                            </span>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="font-serif text-xl font-medium text-[#243B32]">
                            £{s.price}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Action Button */}
              <div className="flex justify-end">
                <button
                  disabled={!isEligible}
                  onClick={() => {
                    setBookingError(null);
                    setStep(2);
                  }}
                  className={`px-8 py-4 rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-all shadow-md flex items-center space-x-2 ${
                    isEligible
                      ? 'bg-[#243B32] hover:bg-[#30332E] text-white'
                      : 'bg-[#A6B19E] text-white cursor-not-allowed opacity-60'
                  }`}
                >
                  <span>Choose Date &amp; Time</span>
                  <ArrowRight className="w-4 h-4 text-[#D9C9A9]" />
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Interactive Calendar & Slot Picker */}
          {step === 2 && (
            <div className="space-y-8">
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm space-y-6">
                <div>
                  <h2 className="font-serif text-2xl font-normal text-[#243B32]">
                    Select Date &amp; Time with {provider.name}
                  </h2>
                  <p className="text-xs text-[#747E68] mt-0.5">
                    Viewing independent calendar availability for {provider.location} studio.
                  </p>
                </div>

                {/* Calendar Component */}
                <div className="p-4 bg-[#F7F5EF] rounded-xl border border-[#EFECE3]">
                  {/* Calendar Month Header */}
                  <div className="flex items-center justify-between mb-4 px-2">
                    <span className="font-serif text-lg font-medium text-[#243B32]">
                      {monthNames[currentMonth]} {currentYear}
                    </span>
                    <div className="flex items-center space-x-1">
                      <button
                        onClick={handlePrevMonth}
                        className="p-1.5 hover:bg-[#EFECE3] rounded-lg transition-colors text-[#30332E]"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={handleNextMonth}
                        className="p-1.5 hover:bg-[#EFECE3] rounded-lg transition-colors text-[#30332E]"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Day of Week Labels */}
                  <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold uppercase tracking-wider text-[#747E68] mb-2">
                    <span>Sun</span>
                    <span>Mon</span>
                    <span>Tue</span>
                    <span>Wed</span>
                    <span>Thu</span>
                    <span>Fri</span>
                    <span>Sat</span>
                  </div>

                  {/* Calendar Day Cells */}
                  <div className="grid grid-cols-7 gap-1 text-xs">
                    {/* Padding empty cells */}
                    {Array.from({ length: firstDayOfWeek }).map((_, i) => (
                      <div key={`empty-${i}`} className="h-10" />
                    ))}

                    {/* Actual Days */}
                    {Array.from({ length: daysInMonth }).map((_, i) => {
                      const dayNumber = i + 1;
                      const dayString = dayNumber < 10 ? `0${dayNumber}` : `${dayNumber}`;
                      const monthString =
                        currentMonth + 1 < 10 ? `0${currentMonth + 1}` : `${currentMonth + 1}`;
                      const dateKey = `${currentYear}-${monthString}-${dayString}`;

                      const hasSlots = (provider.availableSlots[dateKey] || []).length > 0;
                      const isSelected = selectedDate === dateKey;

                      return (
                        <button
                          key={dayNumber}
                          type="button"
                          disabled={!hasSlots}
                          onClick={() => {
                            setSelectedDate(dateKey);
                            setSelectedTime('');
                          }}
                          className={`h-10 rounded-lg flex flex-col items-center justify-center transition-all ${
                            isSelected
                              ? 'bg-[#243B32] text-white font-bold shadow-sm'
                              : hasSlots
                              ? 'bg-white hover:bg-[#EFECE3] text-[#243B32] font-semibold border border-[#EFECE3]'
                              : 'text-[#A6B19E] opacity-40 cursor-not-allowed'
                          }`}
                        >
                          <span>{dayNumber}</span>
                          {hasSlots && (
                            <span
                              className={`w-1 h-1 rounded-full mt-0.5 ${
                                isSelected ? 'bg-[#D9C9A9]' : 'bg-[#C8A995]'
                              }`}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Time Slots for Selected Date */}
                <div className="space-y-3 pt-2">
                  <h3 className="text-xs uppercase tracking-wider font-semibold text-[#747E68]">
                    Available Slots on {selectedDate}:
                  </h3>

                  {availableSlotsForDate.length === 0 ? (
                    <p className="text-xs text-[#747E68] italic p-4 bg-[#F7F5EF] rounded-xl text-center">
                      No slots available on this date for {provider.name}. Please choose another highlighted date.
                    </p>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {availableSlotsForDate.map(({ time, isBooked }) => {
                        const isSelected = selectedTime === time;
                        return (
                          <button
                            key={time}
                            type="button"
                            disabled={isBooked}
                            onClick={() => setSelectedTime(time)}
                            className={`p-3 rounded-xl text-xs font-semibold flex items-center justify-center space-x-1.5 transition-all ${
                              isBooked
                                ? 'bg-gray-100 text-gray-400 border border-gray-200 cursor-not-allowed line-through'
                                : isSelected
                                ? 'bg-[#243B32] text-white shadow-md'
                                : 'bg-[#F7F5EF] hover:bg-[#EFECE3] text-[#243B32] border border-[#EFECE3]'
                            }`}
                          >
                            <Clock className="w-3.5 h-3.5" />
                            <span>{time}</span>
                            {isBooked && <span className="text-[9px] ml-1">(Booked)</span>}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Additional Practitioner Notes */}
                <div className="pt-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#747E68] mb-1.5">
                    Notes for Practitioner (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Any specific physical areas to focus on or preferences for essential oils..."
                    className="w-full px-4 py-2.5 bg-[#F7F5EF] rounded-xl text-xs text-[#30332E] border border-[#EFECE3] focus:outline-none focus:border-[#243B32]"
                  />
                </div>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-6 py-4 border border-[#EFECE3] hover:bg-white text-[#747E68] rounded-full text-xs uppercase tracking-wider font-semibold transition-all"
                >
                  Back to Therapy
                </button>

                <button
                  type="button"
                  disabled={!selectedTime || !isEligible}
                  onClick={() => setStep(3)}
                  className={`px-8 py-4 rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-all shadow-md flex items-center space-x-2 ${
                    selectedTime && isEligible
                      ? 'bg-[#243B32] hover:bg-[#30332E] text-white'
                      : 'bg-[#A6B19E] text-white cursor-not-allowed opacity-60'
                  }`}
                >
                  <span>Review Booking</span>
                  <ArrowRight className="w-4 h-4 text-[#D9C9A9]" />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Review & Confirm */}
          {step === 3 && (
            <div className="space-y-8">
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-md space-y-6">
                <div>
                  <span className="text-xs uppercase tracking-widest font-semibold text-[#747E68]">
                    Final Review
                  </span>
                  <h2 className="font-serif text-3xl font-light text-[#243B32]">
                    Confirm Your Appointment
                  </h2>
                </div>

                <div className="p-6 bg-[#F7F5EF] rounded-2xl border border-[#D9C9A9] space-y-4">
                  <div className="flex items-start justify-between pb-4 border-b border-[#EFECE3]">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-[#747E68]">
                        Selected Practitioner
                      </span>
                      <p className="font-serif text-2xl font-normal text-[#243B32]">
                        {provider.name}
                      </p>
                      <p className="text-xs text-[#747E68]">{provider.title}</p>
                      <p className="text-xs text-[#747E68] flex items-center space-x-1 mt-1">
                        <MapPin className="w-3.5 h-3.5 text-[#C8A995]" />
                        <span>{provider.location}</span>
                      </p>
                    </div>
                    <div className="w-14 h-14 rounded-full overflow-hidden bg-[#EFECE3] shrink-0">
                      <img
                        src={provider.avatar}
                        alt={provider.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#747E68]">
                    <div>
                      <span className="block font-semibold text-[#243B32]">Therapy Session:</span>
                      <span className="text-sm text-[#30332E]">{service.name}</span>
                    </div>
                    <div>
                      <span className="block font-semibold text-[#243B32]">Duration:</span>
                      <span className="text-sm text-[#30332E]">{service.duration} minutes</span>
                    </div>
                    <div>
                      <span className="block font-semibold text-[#243B32]">Date:</span>
                      <span className="text-sm text-[#30332E] font-medium">{selectedDate}</span>
                    </div>
                    <div>
                      <span className="block font-semibold text-[#243B32]">Time:</span>
                      <span className="text-sm text-[#30332E] font-medium">{selectedTime}</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#EFECE3] flex items-center justify-between text-xs">
                    <span className="text-[#747E68]">Illustrative Service Fee:</span>
                    <span className="font-serif text-2xl font-medium text-[#243B32]">
                      £{service.price}
                    </span>
                  </div>
                </div>

                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-900 flex items-center space-x-2">
                  <Check className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>
                    Membership Verified: <strong>{currentMember.membershipStatus}</strong> status qualifies you for booking.
                  </span>
                </div>

                <div className="flex items-center space-x-4 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-6 py-4 border border-[#EFECE3] hover:bg-[#F7F5EF] text-[#747E68] rounded-full text-xs uppercase tracking-wider font-semibold transition-all"
                  >
                    Back to Calendar
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmAppointment}
                    className="flex-1 py-4 bg-[#243B32] hover:bg-[#30332E] text-white rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-all shadow-md flex items-center justify-center space-x-2"
                  >
                    <span>Confirm My Booking</span>
                    <Check className="w-4 h-4 text-[#D9C9A9]" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};
