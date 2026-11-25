import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../../components/common/Navbar';
import { Footer } from '../../components/common/Footer';
import { ArrowRight, UserCheck, CalendarCheck, Sparkles, CheckCircle2 } from 'lucide-react';

export const HowItWorksPage: React.FC = () => {
  return (
    <div className="bg-[#F7F5EF] min-h-screen text-[#30332E] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 mb-20">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#747E68]">
            The Journey
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-light text-[#243B32] leading-tight">
            How No Empty Cup Works
          </h1>
          <p className="text-base sm:text-xl font-light text-[#747E68] max-w-2xl mx-auto leading-relaxed">
            From initial membership to your first restorative session, here is how our ecosystem seamlessly coordinates your care.
          </p>
        </div>

        {/* 3 Step Deep Dive */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Step 1 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-white p-8 sm:p-12 rounded-2xl border border-[#EFECE3]">
            <div className="md:col-span-4 aspect-square rounded-xl overflow-hidden bg-[#EFECE3]">
              <img
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80"
                alt="Registering member"
                className="w-full h-full object-cover filter saturate-[0.92]"
              />
            </div>
            <div className="md:col-span-8 space-y-4">
              <span className="text-xs uppercase font-bold tracking-widest text-[#C8A995]">
                Step 01 &bull; Active Membership
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#243B32] font-normal">
                Enrol &amp; Activate Your Membership
              </h2>
              <p className="text-sm text-[#747E68] leading-relaxed">
                Complete a brief personal registration and confirm your monthly membership (£45/mo). Your membership status becomes immediately ACTIVE, granting you instant eligibility to book across our entire practitioner directory.
              </p>
              <div className="flex items-center space-x-2 text-xs text-[#243B32] font-medium pt-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Immediate eligibility enforcement &bull; No waiting periods</span>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-white p-8 sm:p-12 rounded-2xl border border-[#EFECE3]">
            <div className="md:col-span-8 space-y-4 order-2 md:order-1">
              <span className="text-xs uppercase font-bold tracking-widest text-[#C8A995]">
                Step 02 &bull; Independent Selection
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#243B32] font-normal">
                Discover Independent Practitioners
              </h2>
              <p className="text-sm text-[#747E68] leading-relaxed">
                Explore our curated UK directory. Filter by modality (Holistic Wellness, Massage, Somatic Movement, Sound Healing, or Skin Health), read authentic practitioner biographies, view session lengths, and review transparent pricing.
              </p>
              <div className="flex items-center space-x-2 text-xs text-[#243B32] font-medium pt-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Individualized practitioner profiles &bull; Real credentials</span>
              </div>
            </div>
            <div className="md:col-span-4 aspect-square rounded-xl overflow-hidden bg-[#EFECE3] order-1 md:order-2">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80"
                alt="Practitioner profile"
                className="w-full h-full object-cover filter saturate-[0.92]"
              />
            </div>
          </div>

          {/* Step 3 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-white p-8 sm:p-12 rounded-2xl border border-[#EFECE3]">
            <div className="md:col-span-4 aspect-square rounded-xl overflow-hidden bg-[#EFECE3]">
              <img
                src="https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&w=600&q=80"
                alt="Booking appointment"
                className="w-full h-full object-cover filter saturate-[0.92]"
              />
            </div>
            <div className="md:col-span-8 space-y-4">
              <span className="text-xs uppercase font-bold tracking-widest text-[#C8A995]">
                Step 03 &bull; Seamless Appointment
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#243B32] font-normal">
                Reserve With Independent Availability
              </h2>
              <p className="text-sm text-[#747E68] leading-relaxed">
                Choose your date and time directly from the practitioner's independent schedule. When you confirm, the slot is locked immediately in the system, preventing double bookings. You receive instant email confirmation and calendar reminders.
              </p>
              <div className="flex items-center space-x-2 text-xs text-[#243B32] font-medium pt-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Instant reservation &bull; Centralized in your My Appointments view</span>
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="text-center pt-8">
            <Link
              to="/providers"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-[#243B32] hover:bg-[#30332E] text-white rounded-full text-xs uppercase tracking-[0.2em] font-medium transition-all shadow-md"
            >
              <span>Explore The Provider Directory</span>
              <ArrowRight className="w-4 h-4 text-[#C8A995]" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
