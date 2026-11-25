import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDemo } from '../../context/DemoContext';
import { Navbar } from '../../components/common/Navbar';
import { Footer } from '../../components/common/Footer';
import { Check, ArrowRight, ShieldCheck, Calendar, Sparkles, ChevronDown } from 'lucide-react';

export const MembershipPage: React.FC = () => {
  const { config } = useDemo();
  const [openTerm, setOpenTerm] = useState<number | null>(0);

  const benefits = [
    {
      title: 'Privileged Network Access',
      desc: 'Direct access to verified independent bodyworkers, master herbalists, sound alchemists, and somatic practitioners across the UK.',
    },
    {
      title: 'Convenient Online Discovery',
      desc: 'Browse individual practitioner studio locations, real-time availability calendars, and transparent treatment details in one place.',
    },
    {
      title: 'Centralised Member Portal',
      desc: 'A serene digital dashboard for managing your appointment schedules, viewing practitioner guidelines, and reviewing notes.',
    },
    {
      title: 'Automated Reminders & Sync',
      desc: 'Thoughtful calendar reminders delivered 24 hours prior to your session so you never scramble to remember an appointment.',
    },
    {
      title: 'Membership & Payment Visibility',
      desc: 'Transparent recurring billing with full invoice history, zero hidden charges, and complete freedom to cancel or pause anytime.',
    },
    {
      title: 'Multi-Studio Freedom',
      desc: 'Choose different practitioners whenever you travel between London, Bath, Edinburgh, and other participating regions.',
    },
  ];

  const terms = [
    {
      q: 'Monthly recurring billing',
      a: `Your membership dues of £${config.membershipMonthlyPrice} are billed automatically on a recurring monthly cycle from your initial enrollment date until cancelled.`,
    },
    {
      q: 'Automatic membership renewal',
      a: 'Memberships renew each month seamlessly. You will receive an automated email confirmation and electronic invoice receipt upon successful renewal.',
    },
    {
      q: 'Cancellation policy',
      a: 'You may cancel your monthly membership renewal at any time directly through your Member Portal with no notice periods or cancellation fees. You retain booking eligibility until the end of your current billing month.',
    },
    {
      q: 'Payment failures & dunning grace period',
      a: 'If a payment fails (e.g. expired card or insufficient funds), your membership transitions to Past Due. You will be notified immediately and provided a 7-day grace period to update payment details before access expires.',
    },
    {
      q: 'Booking eligibility requirement',
      a: 'To guarantee quality and calendar fairness for independent providers, appointment booking privileges require an active membership in good standing. Lapsed, past due, or cancelled memberships cannot confirm new calendar slots.',
    },
    {
      q: 'Independent treatment pricing',
      a: 'The £45 monthly membership covers privileged network access, booking infrastructure, and platform curation. Individual treatment fees are set transparently by each independent practitioner and paid directly for their specialized time.',
    },
  ];

  return (
    <div className="bg-[#F7F5EF] min-h-screen text-[#30332E] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 pb-24">
        {/* 6.1 Hero */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 mb-20">
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#747E68]">
            Membership Experience
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-light text-[#243B32] leading-tight">
            Make yourself a priority.
          </h1>
          <p className="text-base sm:text-xl font-light text-[#747E68] max-w-2xl mx-auto leading-relaxed">
            A little more space for your wellbeing. A simpler way to discover and connect with independent wellness professionals.
          </p>

          <div className="pt-4">
            <Link
              to="/join"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-[#243B32] hover:bg-[#30332E] text-white rounded-full text-xs uppercase tracking-[0.2em] font-medium transition-all shadow-md hover:shadow-xl"
            >
              <span>Join No Empty Cup</span>
              <ArrowRight className="w-4 h-4 text-[#C8A995]" />
            </Link>
          </div>
        </section>

        {/* Full-width Lifestyle Image */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="rounded-2xl overflow-hidden shadow-sm aspect-[21/9]">
            <img
              src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1800&q=80"
              alt="Relaxing massage sanctuary"
              className="w-full h-full object-cover filter saturate-[0.92]"
            />
          </div>
        </div>

        {/* 6.2 Membership Benefits */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#747E68]">
              What You Receive
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#243B32]">
              Thoughtfully designed for your peace of mind.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((b, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-xl border border-[#EFECE3] shadow-sm space-y-3 hover:border-[#D9C9A9] transition-all"
              >
                <div className="w-8 h-8 rounded-full bg-[#EFECE3] text-[#243B32] flex items-center justify-center">
                  <Check className="w-4 h-4 text-[#243B32]" />
                </div>
                <h3 className="font-serif text-xl font-normal text-[#243B32]">{b.title}</h3>
                <p className="text-xs text-[#747E68] leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 6.3 Membership Pricing */}
        <section className="py-20 bg-[#EFECE3]/60 border-y border-[#EFECE3] mb-24">
          <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#747E68]">
              Simple &amp; Transparent
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#243B32]">
              Your Monthly Membership
            </h2>

            {/* Pricing Card */}
            <div className="bg-[#F7F5EF] p-8 sm:p-10 rounded-2xl border border-[#D9C9A9] shadow-lg space-y-6">
              <div className="space-y-1">
                <span className="text-xs uppercase tracking-wider text-[#747E68] font-bold">
                  NEC Core Membership
                </span>
                <div className="flex items-baseline justify-center space-x-1">
                  <span className="font-serif text-5xl sm:text-6xl text-[#243B32] font-light">
                    {config.currency}{config.membershipMonthlyPrice}
                  </span>
                  <span className="text-sm text-[#747E68] font-medium">/ month</span>
                </div>
                <p className="text-[11px] text-[#747E68] italic pt-1">
                  *Illustrative prototype subscription price
                </p>
              </div>

              <div className="pt-4 border-t border-[#EFECE3] text-left space-y-3 text-xs text-[#30332E]">
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-[#243B32] shrink-0" />
                  <span>Privileged access to verified independent practitioner network</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-[#243B32] shrink-0" />
                  <span>Real-time appointment scheduling &amp; direct calendar booking</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-[#243B32] shrink-0" />
                  <span>Personal member dashboard with reminder notifications</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-[#243B32] shrink-0" />
                  <span>Monthly recurring renewal; cancel anytime without penalty</span>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  to="/join"
                  className="block w-full py-4 bg-[#243B32] hover:bg-[#30332E] text-[#F7F5EF] rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-all shadow-md"
                >
                  Join Now
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 6.4 Membership Terms & Conditions Accordion */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#747E68]">
              Clarity &amp; Governance
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-light text-[#243B32]">
              Membership Terms &amp; Policies
            </h2>
            <p className="text-xs text-[#747E68]">
              (Illustrative prototype terms demonstrating commercial governance logic)
            </p>
          </div>

          <div className="space-y-3">
            {terms.map((term, index) => {
              const isOpen = openTerm === index;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl border border-[#EFECE3] overflow-hidden"
                >
                  <button
                    onClick={() => setOpenTerm(isOpen ? null : index)}
                    className="w-full p-5 text-left flex items-center justify-between text-[#243B32] focus:outline-none"
                  >
                    <span className="font-medium text-sm capitalize">{term.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#747E68] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs text-[#747E68] leading-relaxed border-t border-[#EFECE3] pt-3">
                      {term.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
