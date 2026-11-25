import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDemo } from '../../context/DemoContext';
import { Navbar } from '../../components/common/Navbar';
import { Footer } from '../../components/common/Footer';
import {
  MapPin,
  Star,
  Clock,
  Calendar,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  ChevronRight,
  AlertCircle,
} from 'lucide-react';

export const ProviderProfilePage: React.FC = () => {
  const { providerId } = useParams<{ providerId: string }>();
  const { providers, currentMember } = useDemo();
  const navigate = useNavigate();

  // Find provider or fallback to first
  const provider = providers.find((p) => p.id === providerId) || providers[0];

  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    provider.services[0]?.id || ''
  );

  const selectedService = provider.services.find((s) => s.id === selectedServiceId) || provider.services[0];

  // Get available dates for this specific provider
  const availableDates = Object.keys(provider.availableSlots).filter(
    (d) => (provider.availableSlots[d] || []).length > 0
  );

  const handleStartBooking = () => {
    // Navigate to member booking journey with pre-selected provider and service
    navigate(`/member/book?providerId=${provider.id}&serviceId=${selectedService?.id || ''}`);
  };

  return (
    <div className="bg-[#F7F5EF] min-h-screen text-[#30332E] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-24 pb-24">
        {/* Cover Photo Banner */}
        <div className="relative w-full h-72 sm:h-96 bg-[#243B32] overflow-hidden">
          <img
            src={provider.coverImage}
            alt={provider.name}
            className="w-full h-full object-cover filter saturate-[0.88] brightness-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#243B32]/80 via-transparent to-transparent" />
        </div>

        {/* Profile Content Container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Portrait & Details (8 Cols) */}
            <div className="lg:col-span-8 space-y-8">
              {/* Header Box */}
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-4 border-white shadow-md bg-[#EFECE3] shrink-0">
                  <img
                    src={provider.avatar}
                    alt={provider.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="bg-[#EFECE3] text-[#243B32] text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded">
                      {provider.category}
                    </span>
                    <span className="text-xs text-[#747E68] flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-[#C8A995]" />
                      <span>{provider.location}</span>
                    </span>
                  </div>
                  <h1 className="font-serif text-3xl sm:text-4xl font-normal text-[#243B32]">
                    {provider.name}
                  </h1>
                  <p className="text-sm text-[#747E68]">{provider.title}</p>
                  <div className="flex items-center space-x-2 pt-1 text-xs">
                    <div className="flex items-center text-amber-600">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span className="ml-1 font-bold text-[#30332E]">{provider.rating.toFixed(2)}</span>
                    </div>
                    <span className="text-[#A6B19E]">&bull;</span>
                    <span className="text-[#747E68]">{provider.reviewCount} verified member sessions</span>
                  </div>
                </div>
              </div>

              {/* Biography & Philosophy Quote */}
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm space-y-6">
                <div>
                  <h2 className="font-serif text-2xl font-normal text-[#243B32] mb-3">
                    About &amp; Clinical Background
                  </h2>
                  <p className="text-sm sm:text-base text-[#747E68] leading-relaxed">
                    {provider.bio}
                  </p>
                </div>

                {provider.quote && (
                  <div className="p-5 bg-[#F7F5EF] border-l-4 border-[#C8A995] rounded-r-xl italic font-serif text-base sm:text-lg text-[#243B32]">
                    &ldquo;{provider.quote}&rdquo;
                  </div>
                )}

                <div>
                  <h3 className="text-xs uppercase tracking-widest font-semibold text-[#747E68] mb-3">
                    Studio Working Days
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(
                      (day) => {
                        const isWorking = provider.workingDays.includes(day);
                        return (
                          <span
                            key={day}
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              isWorking
                                ? 'bg-[#243B32] text-white'
                                : 'bg-[#F7F5EF] text-[#A6B19E] border border-[#EFECE3]'
                            }`}
                          >
                            {day}
                          </span>
                        );
                      }
                    )}
                  </div>
                </div>
              </div>

              {/* Signature Services Offered */}
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm space-y-6">
                <div>
                  <h2 className="font-serif text-2xl font-normal text-[#243B32]">
                    Signature Therapies &amp; Consultations
                  </h2>
                  <p className="text-xs text-[#747E68] mt-1">
                    Select a therapy to view available booking appointments.
                  </p>
                </div>

                <div className="space-y-4">
                  {provider.services.map((service) => {
                    const isSelected = selectedServiceId === service.id;
                    return (
                      <div
                        key={service.id}
                        onClick={() => setSelectedServiceId(service.id)}
                        className={`p-5 rounded-xl border cursor-pointer transition-all ${
                          isSelected
                            ? 'border-[#243B32] bg-[#F7F5EF] shadow-sm'
                            : 'border-[#EFECE3] hover:border-[#D9C9A9] bg-white'
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="space-y-1">
                            <h3 className="font-serif text-lg font-medium text-[#243B32]">
                              {service.name}
                            </h3>
                            <p className="text-xs text-[#747E68] leading-relaxed">
                              {service.description}
                            </p>
                          </div>
                          <div className="text-right shrink-0 ml-4">
                            <span className="font-serif text-xl font-medium text-[#243B32]">
                              £{service.price}
                            </span>
                            <div className="flex items-center space-x-1 text-[11px] text-[#747E68]">
                              <Clock className="w-3 h-3 text-[#C8A995]" />
                              <span>{service.duration} mins</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Independent Booking Panel (4 Cols) */}
            <div className="lg:col-span-4 sticky top-28 space-y-6">
              <div className="bg-white p-6 rounded-2xl border border-[#EFECE3] shadow-lg space-y-6">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#747E68]">
                    Reserve With {provider.name.split(' ')[0]}
                  </span>
                  <h3 className="font-serif text-2xl text-[#243B32] font-normal">
                    Schedule Your Session
                  </h3>
                </div>

                {/* Selected Service Card */}
                {selectedService && (
                  <div className="p-3.5 bg-[#F7F5EF] rounded-xl border border-[#EFECE3] text-xs space-y-1">
                    <p className="font-semibold text-[#243B32]">{selectedService.name}</p>
                    <div className="flex justify-between text-[#747E68]">
                      <span>Duration: {selectedService.duration} mins</span>
                      <span className="font-medium text-[#243B32]">Session Fee: £{selectedService.price}</span>
                    </div>
                  </div>
                )}

                {/* Independent Calendar Preview */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#747E68]">
                    Available Dates This Month
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {availableDates.slice(0, 4).map((date) => {
                      const slots = provider.availableSlots[date] || [];
                      const booked = provider.bookedSlots[date] || [];
                      const openSlotsCount = slots.filter((s) => !booked.includes(s)).length;

                      return (
                        <div
                          key={date}
                          className="p-2.5 rounded-lg border border-[#EFECE3] bg-[#F7F5EF]"
                        >
                          <p className="font-medium text-[#243B32]">{date}</p>
                          <p className="text-[10px] text-[#747E68] mt-0.5">
                            {openSlotsCount} slots available
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Membership Gate Reminder */}
                <div className="p-3 bg-[#E8DCD5]/40 rounded-xl text-xs space-y-1 text-[#30332E]">
                  <div className="flex items-center space-x-1 font-semibold text-[#243B32]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#243B32]" />
                    <span>Active Membership Required</span>
                  </div>
                  <p className="text-[11px] text-[#747E68] leading-relaxed">
                    Appointment scheduling is reserved for members. If you're not a member yet, you can join during checkout.
                  </p>
                </div>

                {/* Primary Booking CTA */}
                <button
                  onClick={handleStartBooking}
                  className="w-full py-4 bg-[#243B32] hover:bg-[#30332E] text-white rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-all shadow-md flex items-center justify-center space-x-2"
                >
                  <span>Begin Booking Flow</span>
                  <ArrowRight className="w-4 h-4 text-[#D9C9A9]" />
                </button>

                <p className="text-center text-[10px] text-[#747E68]">
                  Zero lock-in &bull; Cancel up to 24h prior
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
