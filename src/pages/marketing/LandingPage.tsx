import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { 
  ArrowRight, 
  ShieldCheck, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  Sparkles, 
  Wrench, 
  Droplet, 
  Zap, 
  Paintbrush, 
  Hammer, 
  Home, 
  HelpCircle,
  FileText,
  ChevronRight,
  MapPin,
  Star
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { services, companySettings } = useStore();
  const navigate = useNavigate();

  // Subtle pointer responsive movement for the hero card
  const heroCardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!heroCardRef.current) return;
    const rect = heroCardRef.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) / 25;
    const y = (e.clientY - (rect.top + rect.height / 2)) / 25;
    setTilt({ x: Math.max(-8, Math.min(8, x)), y: Math.max(-8, Math.min(8, y)) });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  // Dynamic pricing for plumbing from store so PRD Scenario 2 live updates here!
  const plumbingService = services.find((s) => s.slug === 'plumbing-repairs') || services[1];

  // Interactive Service Discovery State (PRD Section 5.5)
  const [selectedDiscovery, setSelectedDiscovery] = useState<'broken' | 'installing' | 'repairs' | 'maintenance' | 'estimate'>('broken');

  const discoveryDetails = {
    broken: {
      title: 'Quick resolution for leaking fixtures & broken components',
      description: 'Dripping faucets, humming garbage disposals, running toilets, or loose cabinet hinges. Our technician arrives with common replacement parts ready to resolve on arrival.',
      recommendedService: plumbingService?.name || 'Plumbing Repairs',
      price: plumbingService?.startingPrice || 89,
      ctaText: 'Book Plumbing Repair',
      targetUrl: `/portal/book?service=${plumbingService?.slug || 'plumbing-repairs'}`
    },
    installing: {
      title: 'Precision mounting & fixture installation',
      description: 'Mount large OLED televisions to wall studs, assemble Scandinavian furniture, install floating architectural shelving, or hang art with laser-level accuracy.',
      recommendedService: 'Carpentry & Installation',
      price: services.find((s) => s.slug === 'carpentry-installation')?.startingPrice || 119,
      ctaText: 'Book Installation',
      targetUrl: '/portal/book?service=carpentry-installation'
    },
    repairs: {
      title: 'Clean electrical and drywall repairs',
      description: 'Upgrade to smart dimmers, install quiet ceiling fans, convert outdated outlets to modern USB/GFCI receptacles, or seamlessly patch holes in sheetrock.',
      recommendedService: 'Electrical Repairs',
      price: services.find((s) => s.slug === 'electrical-repairs')?.startingPrice || 99,
      ctaText: 'Book Electrical Repair',
      targetUrl: '/portal/book?service=electrical-repairs'
    },
    maintenance: {
      title: 'Proactive preventative care for California homes',
      description: 'Eliminate home surprises. Seasonal gutter clearing, smoke alarm battery updates, water heater pressure valve tests, and thorough 42-point safety audits.',
      recommendedService: 'Property Maintenance',
      price: services.find((s) => s.slug === 'property-maintenance')?.startingPrice || 129,
      ctaText: 'Explore Maintenance Plans',
      targetUrl: '/maintenance-plans'
    },
    estimate: {
      title: 'Custom estimate for specialized projects',
      description: 'Have a redwood pergola, full kitchen cabinet refacing, or custom woodworking in mind? Upload a few photos and receive a comprehensive, transparent proposal.',
      recommendedService: 'Custom Project Estimate',
      price: null,
      ctaText: 'Request Custom Estimate',
      targetUrl: '/portal/estimates'
    }
  };

  const currentRecommendation = discoveryDetails[selectedDiscovery];

  return (
    <div className="w-full">
      
      {/* 5.2 CINEMATIC HERO SECTION */}
      <section 
        className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden bg-forest-dark"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Background Video with Graceful Fallback Poster */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80"
            className="w-full h-full object-cover opacity-35 scale-105"
          >
            <source 
              src="https://assets.mixkit.co/videos/preview/mixkit-carpenter-measuring-a-wooden-plank-41584-large.mp4" 
              type="video/mp4" 
            />
          </video>
          {/* Subtle Warm Tone Gradient Overlay for Text Readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-forest-dark/95 via-forest-dark/85 to-forest-dark/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-dark via-transparent to-black/30" />
        </div>

        {/* Hero Content: Asymmetrical Editorial Composition */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column: Editorial Headline & Messaging */}
            <div className="lg:col-span-7 space-y-6 text-left">
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-light/30 border border-sand/30 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-sand animate-pulse" />
                <span className="text-xs uppercase font-bold tracking-widest text-sand">
                  CALIFORNIA HOME SERVICES
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-porcelain leading-[1.12] tracking-tight">
                Good homes deserve <br className="hidden sm:inline" />
                <span className="italic font-normal text-sand">honest care.</span>
              </h1>

              {/* Supporting Text */}
              <p className="text-base sm:text-lg text-sand/90 max-w-xl font-normal leading-relaxed">
                From the little fixes to the bigger projects, we're here to keep your home running beautifully. Licensed craftsmen, upfront pricing, and ongoing property care.
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Link
                  to="/portal/book"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-brand font-semibold text-base bg-forest text-porcelain hover:bg-forest-light transition-all duration-200 shadow-card transform hover:-translate-y-0.5 border border-forest-light/40"
                >
                  <span>Book a Service</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>

                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-brand font-semibold text-base text-porcelain hover:text-white bg-white/10 hover:bg-white/15 transition-all duration-200 backdrop-blur-sm border border-white/15"
                >
                  <span>Explore Our Services</span>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-sand/85">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-sand flex-shrink-0" />
                  <span>Reliable local professionals</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sand flex-shrink-0" />
                  <span>Transparent pricing</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-sand flex-shrink-0" />
                  <span>Home maintenance made simple</span>
                </div>
              </div>
            </div>

            {/* Right Column: Floating Booking Preview Panel */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div 
                ref={heroCardRef}
                style={{
                  transform: `perspective(1000px) rotateX(${-tilt.y}deg) rotateY(${tilt.x}deg)`,
                  transition: 'transform 0.15s ease-out'
                }}
                className="w-full max-w-md bg-porcelain/95 backdrop-blur-md rounded-brand-xl shadow-modal border border-white/40 p-6 sm:p-7 text-charcoal space-y-5"
              >
                <div className="flex items-center justify-between pb-3 border-b border-stone-light">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-sage">
                      Instant Booking Preview
                    </span>
                    <h3 className="font-serif text-xl font-bold text-charcoal">
                      Your next home project
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-sage-light text-forest">
                    <span className="w-1.5 h-1.5 rounded-full bg-forest animate-pulse" />
                    Available this week
                  </span>
                </div>

                {/* Simulated Project Details */}
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between p-3 rounded-brand bg-white border border-stone-light/70 shadow-sm">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-brand bg-sage-light flex items-center justify-center text-forest">
                        <Droplet className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs text-charcoal-secondary font-medium">Selected Service</div>
                        <div className="font-bold text-charcoal">{plumbingService?.name || 'Faucet Repair'}</div>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-forest underline cursor-pointer hover:opacity-80" onClick={() => navigate('/services')}>
                      Change
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-brand bg-white border border-stone-light/70 shadow-sm">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-brand bg-sand/60 flex items-center justify-center text-charcoal">
                        <Home className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs text-charcoal-secondary font-medium">Property</div>
                        <div className="font-bold text-charcoal">1248 Willow Creek Drive (San Jose)</div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="p-3 rounded-brand bg-white border border-stone-light/70 shadow-sm">
                      <div className="flex items-center gap-1.5 text-xs text-charcoal-secondary font-medium mb-1">
                        <Calendar className="w-3.5 h-3.5 text-forest" /> Preferred Date
                      </div>
                      <div className="font-bold text-charcoal text-sm">December 04, 2026</div>
                    </div>

                    <div className="p-3 rounded-brand bg-white border border-stone-light/70 shadow-sm">
                      <div className="flex items-center gap-1.5 text-xs text-charcoal-secondary font-medium mb-1">
                        <Clock className="w-3.5 h-3.5 text-forest" /> Time Window
                      </div>
                      <div className="font-bold text-charcoal text-sm">10:00 AM – 12:00 PM</div>
                    </div>
                  </div>

                  {/* Price Preview */}
                  <div className="p-3.5 rounded-brand bg-forest-light/10 border border-forest/20 flex items-center justify-between">
                    <div>
                      <div className="text-xs text-charcoal-secondary font-medium">Estimated Starting Price</div>
                      <div className="text-xl font-bold font-serif text-forest">
                        ${plumbingService?.startingPrice || 89}
                      </div>
                    </div>
                    <span className="text-[11px] text-charcoal-secondary max-w-[130px] text-right">
                      No payment required today. Pay after service.
                    </span>
                  </div>
                </div>

                {/* Continue Booking CTA */}
                <Link
                  to={`/portal/book?service=${plumbingService?.slug || 'plumbing-repairs'}`}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-brand font-semibold text-sm bg-forest text-porcelain hover:bg-forest-hover transition-colors shadow-sm"
                >
                  <span>Continue Booking</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <p className="text-[11px] text-center text-charcoal-muted">
                  30-day craftsmanship guarantee on all repairs.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5.3 TRUST STRIP */}
      <section className="bg-porcelain border-b border-stone-light py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-sage-light flex items-center justify-center text-forest flex-shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-charcoal">Licensed & Professional</h4>
                <p className="text-xs text-charcoal-secondary">Trained local craftsmen</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-sand/60 flex items-center justify-center text-charcoal flex-shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-charcoal">Transparent Pricing</h4>
                <p className="text-xs text-charcoal-secondary">Upfront quotes without surprises</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-sage-light flex items-center justify-center text-forest flex-shrink-0">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-charcoal">Easy Online Booking</h4>
                <p className="text-xs text-charcoal-secondary">Select your date & time slot</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-sand/60 flex items-center justify-center text-charcoal flex-shrink-0">
                <Home className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-charcoal">Ongoing Property Care</h4>
                <p className="text-xs text-charcoal-secondary">Proactive seasonal upkeep</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5.4 SERVICES SECTION: 6 VISUALLY DISTINCTIVE SERVICE CARDS */}
      <section className="py-20 bg-ivory/60 border-b border-stone-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="text-xs font-bold uppercase tracking-widest text-forest">
                Comprehensive Home Care
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal tracking-tight">
                Small fixes. Big improvements. <br />
                <span className="italic font-normal">One trusted team.</span>
              </h2>
              <p className="text-sm sm:text-base text-charcoal-secondary leading-relaxed">
                Whatever your property needs, find the right service without the hassle. Transparent starting rates with our signature attention to detail.
              </p>
            </div>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-bold text-forest hover:text-forest-dark transition-colors group"
            >
              <span>View Full Service Catalog</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* 6 Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.slice(0, 6).map((service) => (
              <div
                key={service.id}
                onClick={() => navigate(`/services/${service.slug}`)}
                className="group cursor-pointer bg-white rounded-brand-lg border border-stone-light overflow-hidden shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-forest/40 hover:shadow-elevated flex flex-col"
              >
                {/* Service Image */}
                <div className="relative h-52 overflow-hidden bg-stone-light">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-brand bg-white/95 backdrop-blur-sm text-xs font-bold text-forest shadow-sm">
                    Starting at ${service.startingPrice}
                  </div>
                  <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded text-[11px] font-semibold bg-charcoal/70 text-porcelain backdrop-blur-sm">
                    {service.category}
                  </div>
                </div>

                {/* Service Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="font-serif text-xl font-bold text-charcoal group-hover:text-forest transition-colors">
                      {service.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal-secondary line-clamp-2 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-5 mt-4 border-t border-stone-light/60 flex items-center justify-between text-xs">
                    <span className="text-charcoal-muted flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {service.estimatedDuration}
                    </span>
                    <span className="font-bold text-forest flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      Explore Service →
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5.5 INTERACTIVE SERVICE DISCOVERY */}
      <section className="py-20 bg-porcelain border-b border-stone-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-forest">
              Smart Recommendations
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
              What needs attention around your home?
            </h2>
            <p className="text-sm text-charcoal-secondary">
              Select what best describes your project to see our tailored recommendations and next steps.
            </p>
          </div>

          {/* Selectable Categories */}
          <div className="flex flex-wrap justify-center gap-2.5 max-w-4xl mx-auto mb-10">
            {[
              { id: 'broken', label: 'Something is broken', icon: Droplet },
              { id: 'installing', label: 'Something needs installing', icon: Hammer },
              { id: 'repairs', label: 'I need repairs', icon: Zap },
              { id: 'maintenance', label: 'I want regular maintenance', icon: Home },
              { id: 'estimate', label: 'I need a custom estimate', icon: FileText }
            ].map((cat) => {
              const Icon = cat.icon;
              const isSelected = selectedDiscovery === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedDiscovery(cat.id as any)}
                  className={`flex items-center gap-2 px-5 py-3 rounded-brand text-xs sm:text-sm font-semibold transition-all duration-200 border ${
                    isSelected
                      ? 'bg-forest text-porcelain border-forest shadow-sm'
                      : 'bg-white text-charcoal border-stone-light hover:border-forest/40 hover:bg-ivory'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isSelected ? 'text-sand' : 'text-sage'}`} />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Contextual Recommendation Card */}
          <div className="max-w-3xl mx-auto bg-white rounded-brand-xl p-8 border border-stone-light shadow-card animate-in fade-in-50 duration-300">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-stone-light gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-sage">
                  Recommended Approach
                </span>
                <h3 className="font-serif text-2xl font-bold text-charcoal">
                  {currentRecommendation.recommendedService}
                </h3>
              </div>
              {currentRecommendation.price && (
                <div className="text-left sm:text-right">
                  <div className="text-xs text-charcoal-secondary">Starting at</div>
                  <div className="text-2xl font-serif font-bold text-forest">
                    ${currentRecommendation.price}
                  </div>
                </div>
              )}
            </div>

            <div className="py-6 space-y-3">
              <h4 className="text-base font-bold text-charcoal">
                {currentRecommendation.title}
              </h4>
              <p className="text-sm text-charcoal-secondary leading-relaxed">
                {currentRecommendation.description}
              </p>
            </div>

            <div className="pt-4 border-t border-stone-light flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <span className="text-xs text-charcoal-muted flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-status-success" />
                Seeded technician availability in California
              </span>
              <Link
                to={currentRecommendation.targetUrl}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-brand font-semibold text-sm bg-forest text-porcelain hover:bg-forest-hover transition-colors shadow-sm"
              >
                <span>{currentRecommendation.ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 5.6 HOW IT WORKS: THREE-STEP EDITORIAL SECTION */}
      <section className="py-20 bg-ivory/60 border-b border-stone-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mb-14 space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-forest">
              Simplicity First
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
              How Honest Victor Works
            </h2>
            <p className="text-sm text-charcoal-secondary leading-relaxed">
              We took the headaches out of finding, coordinating, and managing reputable home repair professionals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 01 */}
            <div className="p-8 rounded-brand-lg bg-white border border-stone-light shadow-card relative flex flex-col justify-between">
              <div>
                <span className="font-serif text-4xl font-bold text-sand block mb-4">
                  01
                </span>
                <h3 className="font-serif text-xl font-bold text-charcoal mb-2">
                  Tell us what you need
                </h3>
                <p className="text-sm text-charcoal-secondary leading-relaxed">
                  Choose a service from our curated catalog or describe a custom project with uploaded photos. We provide clear, transparent upfront pricing.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-stone-light/60 text-xs font-semibold text-forest flex items-center gap-1">
                Transparent starting rates
              </div>
            </div>

            {/* Step 02 */}
            <div className="p-8 rounded-brand-lg bg-white border border-stone-light shadow-card relative flex flex-col justify-between">
              <div>
                <span className="font-serif text-4xl font-bold text-sand block mb-4">
                  02
                </span>
                <h3 className="font-serif text-xl font-bold text-charcoal mb-2">
                  Choose your preferred time
                </h3>
                <p className="text-sm text-charcoal-secondary leading-relaxed">
                  Select a convenient 2-hour arrival window and provide property access notes. Our dispatch coordinates an experienced technician.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-stone-light/60 text-xs font-semibold text-forest flex items-center gap-1">
                Guaranteed arrival windows
              </div>
            </div>

            {/* Step 03 */}
            <div className="p-8 rounded-brand-lg bg-white border border-stone-light shadow-card relative flex flex-col justify-between">
              <div>
                <span className="font-serif text-4xl font-bold text-sand block mb-4">
                  03
                </span>
                <h3 className="font-serif text-xl font-bold text-charcoal mb-2">
                  We take care of it
                </h3>
                <p className="text-sm text-charcoal-secondary leading-relaxed">
                  Track your request in the customer portal, review the digital work order, and inspect completed craftsmanship with zero pressure.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-stone-light/60 text-xs font-semibold text-forest flex items-center gap-1">
                30-day craftsmanship guarantee
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5.7 MAINTENANCE PLANS PROMOTIONAL SECTION */}
      <section className="py-20 bg-porcelain border-b border-stone-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="text-xs font-bold uppercase tracking-widest text-forest">
                Recurring Care
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
                Take the guesswork out <br />
                <span className="italic font-normal">of home maintenance.</span>
              </h2>
              <p className="text-sm sm:text-base text-charcoal-secondary leading-relaxed">
                Your home needs a little attention throughout the year. Let our licensed team keep you ahead of costly water damage and wear.
              </p>
            </div>

            <Link
              to="/maintenance-plans"
              className="inline-flex items-center gap-2 text-sm font-bold text-forest hover:text-forest-dark transition-colors group"
            >
              <span>Explore All Maintenance Plans</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Essential Care */}
            <div className="p-7 rounded-brand-xl bg-white border border-stone-light shadow-card flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-stone-light">
                  <h3 className="font-serif text-xl font-bold text-charcoal">Essential Care</h3>
                  <span className="text-xs font-bold text-forest bg-sage-light px-2.5 py-1 rounded">
                    $29 / mo
                  </span>
                </div>
                <p className="text-xs text-charcoal-secondary mt-3 mb-5">
                  Routine seasonal guidance and prioritized scheduling for low-maintenance homes.
                </p>
                <ul className="space-y-2.5 text-xs text-charcoal">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                    Seasonal maintenance reminder notifications
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                    Basic 42-point property care checkups
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                    Priority booking access with 48h guarantee
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                    Monthly or annual billing options
                  </li>
                </ul>
              </div>
              <Link
                to="/maintenance-plans"
                className="mt-7 w-full py-2.5 rounded-brand text-xs font-bold text-forest bg-sage-light hover:bg-forest hover:text-porcelain transition-colors text-center"
              >
                View Essential Details
              </Link>
            </div>

            {/* Home Plus (Popular) */}
            <div className="p-7 rounded-brand-xl bg-white border-2 border-forest shadow-elevated relative flex flex-col justify-between">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-forest text-sand text-[11px] font-bold uppercase tracking-wider">
                Most Popular
              </div>
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-stone-light">
                  <h3 className="font-serif text-xl font-bold text-charcoal">Home Plus</h3>
                  <span className="text-xs font-bold text-forest bg-sand/60 px-2.5 py-1 rounded">
                    $59 / mo
                  </span>
                </div>
                <p className="text-xs text-charcoal-secondary mt-3 mb-5">
                  Our core bi-annual in-person inspection and gutter care plan for California families.
                </p>
                <ul className="space-y-2.5 text-xs text-charcoal">
                  <li className="flex items-center gap-2 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                    Everything in Essential Care
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                    Bi-annual in-person maintenance visits
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                    Gutter inspection & minor debris clearance
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                    Next-day priority appointment booking
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                    10% discount on all general repairs
                  </li>
                </ul>
              </div>
              <Link
                to="/maintenance-plans"
                className="mt-7 w-full py-2.5 rounded-brand text-xs font-bold text-porcelain bg-forest hover:bg-forest-hover transition-colors text-center shadow-sm"
              >
                Select Home Plus
              </Link>
            </div>

            {/* Complete Care */}
            <div className="p-7 rounded-brand-xl bg-white border border-stone-light shadow-card flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-stone-light">
                  <h3 className="font-serif text-xl font-bold text-charcoal">Complete Care</h3>
                  <span className="text-xs font-bold text-forest bg-sage-light px-2.5 py-1 rounded">
                    $99 / mo
                  </span>
                </div>
                <p className="text-xs text-charcoal-secondary mt-3 mb-5">
                  White-glove quarterly concierge upkeep for fine residences and busy executives.
                </p>
                <ul className="space-y-2.5 text-xs text-charcoal">
                  <li className="flex items-center gap-2 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                    Everything in Home Plus
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                    Quarterly seasonal home visits (4 visits/yr)
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                    HVAC filters provided and swapped
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                    Same-day priority dispatch
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                    Dedicated property manager contact
                  </li>
                </ul>
              </div>
              <Link
                to="/maintenance-plans"
                className="mt-7 w-full py-2.5 rounded-brand text-xs font-bold text-forest bg-sage-light hover:bg-forest hover:text-porcelain transition-colors text-center"
              >
                View Complete Details
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5.8 CUSTOM ESTIMATES SECTION */}
      <section className="py-20 bg-ivory/60 border-b border-stone-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Visual Photo Preview Tiles */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-3 relative">
                <div className="space-y-3">
                  <div className="h-44 rounded-brand overflow-hidden shadow-card border border-stone-light">
                    <img
                      src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80"
                      alt="Pergola project"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="h-32 rounded-brand overflow-hidden shadow-card border border-stone-light">
                    <img
                      src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80"
                      alt="Interior finishing"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="space-y-3 pt-6">
                  <div className="h-32 rounded-brand overflow-hidden shadow-card border border-stone-light">
                    <img
                      src="https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=600&q=80"
                      alt="Custom carpentry"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="h-44 rounded-brand overflow-hidden shadow-card border border-stone-light">
                    <img
                      src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=600&q=80"
                      alt="Architectural drywall"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Floating badge */}
                <div className="absolute -bottom-4 right-6 bg-white px-3.5 py-2 rounded-brand shadow-elevated border border-stone-light text-xs font-semibold text-charcoal flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-status-success" />
                  <span>Itemized estimates within 24h</span>
                </div>
              </div>
            </div>

            {/* Description & Action */}
            <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-forest">
                Custom Craftsmanship
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal">
                Something a little more specific?
              </h2>
              <p className="text-base text-charcoal-secondary leading-relaxed">
                Tell us what you're planning, share a few photos, and let our team put together a transparent, itemized estimate. Whether it's custom redwood shelving, kitchen refacing, or soundproofing, we bring the same honesty and precision.
              </p>

              <div className="space-y-2.5 text-sm text-charcoal">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-forest" />
                  <span>Transparent labor and materials breakdown</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-forest" />
                  <span>In-person site consultations for complex projects</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-forest" />
                  <span>Simulated review & acceptance in customer portal</span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/portal/estimates"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-brand font-semibold text-sm bg-forest text-porcelain hover:bg-forest-hover transition-colors shadow-subtle"
                >
                  <span>Request a Custom Estimate</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5.9 PROPERTY CARE EDITORIAL SECTION */}
      <section className="py-20 bg-porcelain border-b border-stone-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-forest">
                The Philosophy
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-charcoal leading-tight">
                Good maintenance today. <br />
                <span className="italic font-normal">Fewer surprises tomorrow.</span>
              </h2>
              <p className="text-sm sm:text-base text-charcoal-secondary leading-relaxed">
                Most serious home issues — water damage, roof leaks, jammed doors, or electrical failures — start as small, overlooked details. Honest Victor was founded on a simple premise: proactive care, honest assessments, and skilled craft save California homeowners time and stress.
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-bold text-forest hover:text-forest-dark transition-colors group"
                >
                  <span>Read About Our Craft & Mission</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-brand-xl overflow-hidden shadow-modal border border-stone-light">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
                  alt="Modern California architecture"
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent flex items-end p-8">
                  <div className="text-porcelain">
                    <p className="font-serif italic text-lg text-sand mb-1">
                      "Craftsmanship is doing it right when nobody is looking."
                    </p>
                    <span className="text-xs text-porcelain/80">
                      Honest Victor Principle #1
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5.10 FINAL CTA SECTION */}
      <section className="relative py-24 bg-forest-dark text-porcelain overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1800&q=80"
            alt="Warm residence"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-dark via-forest-dark/90 to-forest-dark" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-sand">
            Ready to Begin?
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-porcelain tracking-tight">
            Let's make your home feel taken care of.
          </h2>
          <p className="text-base sm:text-lg text-sand/90 max-w-2xl mx-auto leading-relaxed">
            Book your next service with Honest Victor, or explore ongoing maintenance plans designed for California homeowners.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/portal/book"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-brand font-semibold text-base bg-sand text-forest hover:bg-white transition-colors shadow-elevated"
            >
              <span>Book a Service</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-brand font-semibold text-base text-porcelain bg-white/10 hover:bg-white/20 transition-colors border border-white/20"
            >
              <span>Contact Our Team</span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
