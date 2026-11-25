import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDemo } from '../../context/DemoContext';
import { Navbar } from '../../components/common/Navbar';
import { Footer } from '../../components/common/Footer';
import {
  ArrowRight,
  ArrowDown,
  Sparkles,
  ChevronDown,
  Calendar,
  Compass,
  Clock,
  MapPin,
  Check,
  ShieldCheck,
  Star,
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { providers, config } = useDemo();
  const [videoError, setVideoError] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Take first 4 providers for homepage showcase
  const showcaseProviders = providers.slice(0, 4);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const faqs = [
    {
      q: 'How does No Empty Cup membership work?',
      a: 'No Empty Cup is a curated women\'s wellness membership club. For £45 per month, members gain verified access to our independent practitioner directory and calendar booking system, allowing you to discover and schedule treatments with leading bodyworkers, herbalists, and holistic therapists across the UK.',
    },
    {
      q: 'How do I book an appointment?',
      a: 'Once your membership is active, simply browse our Provider Directory, select your practitioner, view their independent availability in real-time, choose your preferred treatment, and confirm. Your booking is instantly reserved and visible in your personal member portal.',
    },
    {
      q: 'Can I choose different wellness providers?',
      a: 'Yes, absolutely. Your membership gives you unrestricted access to book with any independent provider in our network. Whether you desire somatic herbalism with Olivia in Marylebone or clinical lymphatic drainage with Sophie in Bath, you can schedule treatments according to your personal needs.',
    },
    {
      q: 'What happens if my membership payment fails?',
      a: 'If a monthly subscription renewal fails, your membership status automatically updates to Past Due. Your existing booked appointments remain intact, but new appointment reservations will be temporarily paused until your payment details are updated.',
    },
    {
      q: 'Can I cancel my membership?',
      a: 'Yes, you can cancel your monthly membership renewal anytime through your Membership Management portal with zero lock-in contracts or penalty fees. You can also reactivate your membership whenever you are ready.',
    },
    {
      q: 'How do I manage my bookings?',
      a: 'All upcoming, completed, and historical bookings are centralised within your My Appointments member portal. You can view practitioner notes, studio location guidelines, or cancel appointments in accordance with studio policies.',
    },
  ];

  return (
    <div className="bg-[#F7F5EF] min-h-screen text-[#30332E] flex flex-col">
      <Navbar isTransparentInitially={true} />

      {/* 5.2 Cinematic Hero Section */}
      <section className="relative w-full h-[95vh] min-h-[640px] flex items-center justify-start overflow-hidden">
        {/* Background Video / Fallback Poster */}
        {!videoError ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            onError={() => setVideoError(true)}
            poster="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1920&q=80"
            className="absolute inset-0 w-full h-full object-cover object-center scale-105 transform animate-[subtleZoom_25s_infinite_alternate]"
          >
            {/* High quality calm sunlight / wellness video */}
            <source
              src="https://assets.mixkit.co/videos/preview/mixkit-sunlight-through-window-curtains-42589-large.mp4"
              type="video/mp4"
            />
            {/* Secondary fallback video stream */}
            <source
              src="https://assets.mixkit.co/videos/preview/mixkit-woman-enjoying-a-cup-of-tea-in-bed-42790-large.mp4"
              type="video/mp4"
            />
          </video>
        ) : (
          <img
            src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1920&q=80"
            alt="No Empty Cup Sanctuary"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        )}

        {/* Subtle Darkened Warm Editorial Overlay for Text Contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#243B32]/75 via-[#243B32]/45 to-transparent backdrop-brightness-[0.88]" />

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-16">
          <div className="max-w-2xl text-left text-[#F7F5EF]">
            {/* Small Introductory Label */}
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#E8DCD5] text-xs font-semibold tracking-[0.25em] uppercase mb-6 animate-in fade-in duration-700">
              <Sparkles className="w-3.5 h-3.5 text-[#D9C9A9]" />
              <span>A Little Space to Refill</span>
            </div>

            {/* Main Heading */}
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight leading-[1.08] text-white mb-6">
              Pour a little love <br />
              <span className="italic font-normal text-[#E8DCD5]">back into you.</span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-[#F7F5EF]/90 text-base sm:text-lg font-light leading-relaxed max-w-xl mb-10 text-balance">
              Wellness isn't something you should have to fit around everything else. No Empty Cup brings together independent wellness professionals and thoughtful experiences, making it easier to prioritise yourself.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
              <Link
                to="/membership"
                className="px-8 py-4 bg-[#F7F5EF] text-[#243B32] hover:bg-white hover:shadow-xl rounded-full text-xs uppercase tracking-[0.2em] font-semibold text-center transition-all duration-300 transform hover:-translate-y-0.5"
              >
                Explore Membership
              </Link>
              <button
                onClick={() => scrollToSection('showcase')}
                className="px-8 py-4 bg-transparent border border-white/30 text-white hover:bg-white/10 rounded-full text-xs uppercase tracking-[0.2em] font-medium text-center transition-all duration-300"
              >
                Discover Your Wellbeing
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <button
          onClick={() => scrollToSection('philosophy')}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center space-y-2 text-[#F7F5EF]/70 hover:text-white transition-colors cursor-pointer"
          aria-label="Scroll down"
        >
          <span className="text-[10px] tracking-[0.2em] uppercase font-sans">Scroll</span>
          <ArrowDown className="w-4 h-4 animate-bounce text-[#D9C9A9]" />
        </button>
      </section>

      {/* 5.3 Philosophy Section */}
      <section id="philosophy" className="py-24 sm:py-32 bg-[#F7F5EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Serif Heading */}
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#747E68]">
                Our Philosophy
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#243B32] leading-tight">
                You spend so much time filling everyone else's cup.
              </h2>
            </div>

            {/* Right Body Statement */}
            <div className="lg:col-span-7 space-y-6 lg:pl-8 lg:border-l border-[#EFECE3]">
              <p className="text-lg sm:text-xl font-light text-[#30332E] leading-relaxed">
                Your wellbeing deserves the same attention. No Empty Cup creates space for you to pause, reconnect and invest in the things that make you feel like yourself.
              </p>
              <p className="font-serif italic text-[#747E68] text-base sm:text-lg">
                Because looking after yourself should never feel like an afterthought.
              </p>
              <div className="pt-2">
                <Link
                  to="/philosophy"
                  className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#243B32] hover:text-[#747E68] transition-colors group"
                >
                  <span>Read Our Complete Story</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 text-[#C8A995]" />
                </Link>
              </div>
            </div>
          </div>

          {/* Editorial Lifestyle Photograph */}
          <div className="mt-16 sm:mt-20 relative rounded-2xl overflow-hidden shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1600&q=80"
              alt="Peaceful sanctuary space"
              className="w-full h-80 sm:h-[450px] object-cover object-center filter saturate-[0.92]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#243B32]/60 via-transparent to-transparent flex items-end p-8">
              <p className="text-white font-serif text-lg sm:text-xl italic max-w-lg">
                &ldquo;Stillness is where restorative clarity begins.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5.4 Membership Introduction */}
      <section className="py-24 bg-[#EFECE3]/60 border-y border-[#EFECE3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#747E68]">
              The Ecosystem
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#243B32]">
              A membership that makes room for you.
            </h2>
            <p className="text-[#747E68] text-sm sm:text-base leading-relaxed">
              Members gain privileged access to a curated network of independent wellness providers and a seamless appointment discovery engine.
            </p>
          </div>

          {/* Three Editorial Feature Blocks */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#F7F5EF] p-8 rounded-xl border border-[#EFECE3] shadow-sm space-y-4 hover:border-[#D9C9A9] transition-all">
              <div className="font-serif text-3xl font-light text-[#C8A995]">01</div>
              <h3 className="font-serif text-2xl font-normal text-[#243B32]">Discover</h3>
              <p className="text-sm text-[#747E68] leading-relaxed">
                Find vetted independent wellness professionals and thoughtful restorative experiences that suit your specific personal rhythms.
              </p>
            </div>

            <div className="bg-[#F7F5EF] p-8 rounded-xl border border-[#EFECE3] shadow-sm space-y-4 hover:border-[#D9C9A9] transition-all">
              <div className="font-serif text-3xl font-light text-[#C8A995]">02</div>
              <h3 className="font-serif text-2xl font-normal text-[#243B32]">Connect</h3>
              <p className="text-sm text-[#747E68] leading-relaxed">
                Explore independent practitioner profiles, verified credentials, treatment philosophies, and transparent session offerings.
              </p>
            </div>

            <div className="bg-[#F7F5EF] p-8 rounded-xl border border-[#EFECE3] shadow-sm space-y-4 hover:border-[#D9C9A9] transition-all">
              <div className="font-serif text-3xl font-light text-[#C8A995]">03</div>
              <h3 className="font-serif text-2xl font-normal text-[#243B32]">Make time</h3>
              <p className="text-sm text-[#747E68] leading-relaxed">
                Book appointments directly through one centralized membership experience with instant calendar availability.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              to="/membership"
              className="inline-flex items-center space-x-2 px-8 py-3.5 bg-[#243B32] hover:bg-[#30332E] text-[#F7F5EF] rounded-full text-xs uppercase tracking-[0.2em] font-medium transition-all shadow-sm"
            >
              <span>Explore Membership Details</span>
              <ArrowRight className="w-4 h-4 text-[#D9C9A9]" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5.5 Provider Showcase */}
      <section id="showcase" className="py-24 sm:py-32 bg-[#F7F5EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-4 md:space-y-0">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#747E68]">
                Curated Practitioners
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#243B32] mt-2">
                Independent practitioners, united by care.
              </h2>
            </div>
            <Link
              to="/providers"
              className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#243B32] hover:text-[#747E68] transition-colors group"
            >
              <span>Discover All Providers</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 text-[#C8A995]" />
            </Link>
          </div>

          {/* Asymmetric / Editorial Provider Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {showcaseProviders.map((provider) => (
              <Link
                key={provider.id}
                to={`/providers/${provider.id}`}
                className="group flex flex-col bg-white rounded-xl overflow-hidden border border-[#EFECE3] shadow-sm hover:shadow-md transition-all duration-300"
              >
                {/* Image Container with gentle hover zoom */}
                <div className="relative aspect-[4/5] overflow-hidden bg-[#EFECE3]">
                  <img
                    src={provider.avatar}
                    alt={provider.name}
                    className="w-full h-full object-cover object-center filter saturate-[0.92] transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-[#243B32]/90 backdrop-blur-sm text-white px-2.5 py-1 rounded text-[10px] tracking-wider uppercase font-medium">
                    {provider.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center space-x-1 text-xs text-[#747E68] mb-1">
                      <MapPin className="w-3.5 h-3.5 text-[#C8A995]" />
                      <span>{provider.location}</span>
                    </div>
                    <h3 className="font-serif text-xl font-normal text-[#243B32] group-hover:text-[#747E68] transition-colors">
                      {provider.name}
                    </h3>
                    <p className="text-xs text-[#747E68] mt-1 line-clamp-2">
                      {provider.title}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#EFECE3] flex items-center justify-between text-xs">
                    <span className="text-[#30332E] font-medium">
                      {provider.services.length} signature therapies
                    </span>
                    <span className="text-[#243B32] font-semibold flex items-center space-x-1 group-hover:translate-x-1 transition-transform">
                      <span>View</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C8A995]" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5.6 How It Works */}
      <section className="py-24 bg-[#EFECE3]/40 border-t border-[#EFECE3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#747E68]">
              Seamless Experience
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#243B32]">
              How No Empty Cup Works
            </h2>
            <p className="text-sm text-[#747E68]">
              Three thoughtful steps designed around your pace.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Step 1 */}
            <div className="p-8 bg-[#F7F5EF] rounded-2xl border border-[#EFECE3] space-y-4">
              <div className="w-10 h-10 rounded-full bg-[#243B32] text-white flex items-center justify-center font-serif text-lg">
                1
              </div>
              <h3 className="font-serif text-2xl font-normal text-[#243B32]">
                Become a Member
              </h3>
              <p className="text-sm text-[#747E68] leading-relaxed">
                Join our private UK membership club. Your membership automatically activates appointment eligibility across the entire independent provider directory.
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-8 bg-[#F7F5EF] rounded-2xl border border-[#EFECE3] space-y-4">
              <div className="w-10 h-10 rounded-full bg-[#243B32] text-white flex items-center justify-center font-serif text-lg">
                2
              </div>
              <h3 className="font-serif text-2xl font-normal text-[#243B32]">
                Discover Practitioners
              </h3>
              <p className="text-sm text-[#747E68] leading-relaxed">
                Explore independent professionals by modality, studio location, or treatment type. Review their independent philosophies, prices, and available calendar slots.
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-8 bg-[#F7F5EF] rounded-2xl border border-[#EFECE3] space-y-4">
              <div className="w-10 h-10 rounded-full bg-[#243B32] text-white flex items-center justify-center font-serif text-lg">
                3
              </div>
              <h3 className="font-serif text-2xl font-normal text-[#243B32]">
                Book Your Time
              </h3>
              <p className="text-sm text-[#747E68] leading-relaxed">
                Select your preferred date and time. Once confirmed, appointments sync seamlessly to your member portal with automated reminders.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5.7 Emotional Brand Section */}
      <section className="relative py-32 sm:py-40 bg-[#243B32] text-[#F7F5EF] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&w=1920&q=80"
            alt="Warm glowing tea ritual"
            className="w-full h-full object-cover object-center opacity-25 filter blur-[1px]"
          />
          <div className="absolute inset-0 bg-[#243B32]/85" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="w-12 h-[1px] bg-[#D9C9A9] mx-auto" />
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-[1.2] text-white">
            &ldquo;Taking care of yourself is not taking time away from life. It's making more room for it.&rdquo;
          </h2>
          <p className="font-serif italic text-[#D9C9A9] text-base sm:text-xl">
            — No Empty Cup Philosophy
          </p>
          <div className="w-12 h-[1px] bg-[#D9C9A9] mx-auto pt-4" />
        </div>
      </section>

      {/* 5.8 Testimonials (Clearly labeled illustrative prototype content) */}
      <section className="py-24 bg-[#F7F5EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#747E68] bg-[#EFECE3] px-3 py-1 rounded-full inline-block">
              Illustrative Prototype Testimonials
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#243B32]">
              Words from our demo members
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-white rounded-xl border border-[#EFECE3] space-y-4">
              <p className="font-serif italic text-base sm:text-lg text-[#30332E] leading-relaxed">
                &ldquo;Booking holistic practitioners used to require endless emails and separate apps. No Empty Cup makes prioritising my appointments effortless.&rdquo;
              </p>
              <div className="pt-4 border-t border-[#EFECE3]">
                <p className="font-medium text-xs text-[#243B32]">Clara M.</p>
                <p className="text-[11px] text-[#747E68]">Kensington, London &bull; Member since 2026</p>
              </div>
            </div>

            <div className="p-8 bg-white rounded-xl border border-[#EFECE3] space-y-4">
              <p className="font-serif italic text-base sm:text-lg text-[#30332E] leading-relaxed">
                &ldquo;Having vetted practitioners across different modalities in one membership club gives me complete confidence in my care.&rdquo;
              </p>
              <div className="pt-4 border-t border-[#EFECE3]">
                <p className="font-medium text-xs text-[#243B32]">Fiona B.</p>
                <p className="text-[11px] text-[#747E68]">Bath, Somerset &bull; Member since 2026</p>
              </div>
            </div>

            <div className="p-8 bg-white rounded-xl border border-[#EFECE3] space-y-4">
              <p className="font-serif italic text-base sm:text-lg text-[#30332E] leading-relaxed">
                &ldquo;The sanctuary aesthetic and thoughtful reminders mean I never postpone looking after my nervous system anymore.&rdquo;
              </p>
              <div className="pt-4 border-t border-[#EFECE3]">
                <p className="font-medium text-xs text-[#243B32]">Ananya R.</p>
                <p className="text-[11px] text-[#747E68]">Richmond, Surrey &bull; Member since 2026</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5.9 FAQ Preview Accordion */}
      <section className="py-24 bg-[#EFECE3]/50 border-t border-[#EFECE3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-2">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#747E68]">
              Clear Answers
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#243B32]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl border border-[#EFECE3] overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full p-6 text-left flex items-center justify-between space-x-4 focus:outline-none"
                  >
                    <span className="font-serif text-lg font-normal text-[#243B32]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#747E68] transition-transform duration-300 shrink-0 ${
                        isOpen ? 'rotate-180 text-[#243B32]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-sm text-[#747E68] leading-relaxed border-t border-[#EFECE3]/60 pt-4 animate-in fade-in duration-200">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5.10 Final CTA Section */}
      <section className="py-24 sm:py-32 bg-[#243B32] text-[#F7F5EF] relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light text-white leading-tight">
            Your cup deserves filling, too.
          </h2>
          <p className="text-base sm:text-lg text-[#A6B19E] max-w-xl mx-auto leading-relaxed">
            Take the first step towards making more room for your wellbeing. Join our private membership community today.
          </p>
          <div className="pt-4">
            <Link
              to="/join"
              className="inline-flex items-center space-x-2 px-10 py-4 bg-[#F7F5EF] text-[#243B32] hover:bg-white rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-all shadow-lg hover:shadow-2xl transform hover:-translate-y-0.5"
            >
              <span>Become a Member</span>
              <ArrowRight className="w-4 h-4 text-[#C8A995]" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
