import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { 
  ShieldCheck, 
  MapPin, 
  CheckCircle2, 
  ArrowRight, 
  Award, 
  Users, 
  Clock 
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { companySettings } = useStore();

  return (
    <div className="pt-28 pb-20 bg-porcelain min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-forest">
            Craftsmanship & Care
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-charcoal leading-tight">
            We built Honest Victor on one principle: <br />
            <span className="italic font-normal">doing it right the first time.</span>
          </h1>
          <p className="text-base sm:text-lg text-charcoal-secondary leading-relaxed">
            Founded in California to elevate the standard of residential property maintenance. We combine traditional trade craftsmanship with seamless digital scheduling and transparent pricing.
          </p>
        </div>

        {/* Editorial Story Image & Quote Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-7">
            <div className="rounded-brand-xl overflow-hidden shadow-modal border border-stone-light relative">
              <img
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80"
                alt="Craftsman at work"
                className="w-full h-[420px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent flex items-end p-8 text-porcelain">
                <div>
                  <p className="font-serif italic text-lg text-sand">
                    "Every home has a story. Our job is to make sure that story isn't interrupted by dripping pipes, sticking doors, or neglected roofs."
                  </p>
                  <span className="text-xs text-stone-light/80 mt-1 block">
                    — Victor Vance, Operations Director & Founder
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-serif text-2xl font-bold text-charcoal">
              A Modern Approach to Home Services
            </h3>
            <p className="text-sm text-charcoal-secondary leading-relaxed">
              For too long, homeowners in California had to choose between unreliable solo handymen without insurance, or massive commercial contractors who treat residential repairs as an afterthought.
            </p>
            <p className="text-sm text-charcoal-secondary leading-relaxed">
              Honest Victor bridges this gap: responsive, background-checked craftsmen equipped with modern digital scheduling, upfront pricing, and ongoing seasonal care plans.
            </p>

            <div className="pt-2 grid grid-cols-2 gap-4 text-xs font-semibold text-charcoal">
              <div className="p-3 bg-white rounded-brand border border-stone-light">
                <span className="text-forest font-bold text-lg block font-serif">100%</span>
                Licensed & Insured
              </div>
              <div className="p-3 bg-white rounded-brand border border-stone-light">
                <span className="text-forest font-bold text-lg block font-serif">30-Day</span>
                Craftsmanship Warranty
              </div>
            </div>
          </div>
        </div>

        {/* California Service Coverage Areas */}
        <div className="bg-white rounded-brand-xl p-8 sm:p-10 border border-stone-light shadow-card mb-20">
          <div className="max-w-2xl mb-8 space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-forest">
              Service Area
            </span>
            <h2 className="font-serif text-3xl font-bold text-charcoal">
              Serving the Greater San Francisco Bay Area & Northern California
            </h2>
            <p className="text-sm text-charcoal-secondary">
              Our regional dispatch hubs ensure reliable arrival times across key California communities.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {companySettings.serviceAreas.map((area, i) => (
              <div key={i} className="p-4 rounded-brand bg-porcelain border border-stone-light/70 text-center space-y-1">
                <MapPin className="w-5 h-5 text-forest mx-auto" />
                <div className="text-xs font-bold text-charcoal">{area}</div>
                <div className="text-[10px] text-charcoal-muted">Active Dispatch</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
