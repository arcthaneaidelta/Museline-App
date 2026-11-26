import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { 
  Clock, 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2, 
  HelpCircle, 
  ArrowLeft,
  Calendar,
  AlertCircle
} from 'lucide-react';

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { services } = useStore();
  const navigate = useNavigate();

  const service = services.find((s) => s.slug === slug) || services[0];
  const relatedServices = services.filter((s) => s.id !== service.id && s.category === service.category).slice(0, 2);

  return (
    <div className="pt-28 pb-20 bg-porcelain min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <Link 
          to="/services" 
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-charcoal-secondary hover:text-forest transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Services</span>
        </Link>

        {/* Hero Banner Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Main Info */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sage-light text-forest text-xs font-bold">
              <span>{service.category}</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-charcoal leading-tight">
              {service.name}
            </h1>

            <p className="text-base sm:text-lg text-charcoal-secondary leading-relaxed">
              {service.longDescription}
            </p>

            {/* Inclusions Highlights */}
            <div className="bg-white p-6 rounded-brand-lg border border-stone-light shadow-subtle space-y-3">
              <h3 className="font-serif text-lg font-bold text-charcoal">
                What's Included in This Service
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-charcoal">
                {service.includes.map((inc, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0 mt-0.5" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Typical Service Expectations */}
            <div className="bg-ivory/60 p-6 rounded-brand-lg border border-stone-light space-y-3">
              <h3 className="font-serif text-lg font-bold text-charcoal">
                Service Expectations
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-charcoal-secondary">
                {service.expectations.map((exp, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-forest flex-shrink-0 mt-2" />
                    <span>{exp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sticky Booking CTA Card */}
          <div className="lg:col-span-5 sticky top-28 space-y-6">
            <div className="bg-white rounded-brand-xl p-6 sm:p-7 border border-stone-light shadow-modal space-y-6">
              
              <div className="h-56 rounded-brand-lg overflow-hidden bg-stone-light">
                <img
                  src={service.image}
                  alt={service.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="pb-4 border-b border-stone-light flex items-center justify-between">
                <div>
                  <div className="text-xs text-charcoal-secondary font-medium">Estimated Starting Price</div>
                  <div className="font-serif text-3xl font-bold text-forest">
                    ${service.startingPrice}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-charcoal-secondary font-medium">Typical Time</div>
                  <div className="text-sm font-bold text-charcoal flex items-center gap-1 justify-end">
                    <Clock className="w-3.5 h-3.5 text-sage" />
                    {service.estimatedDuration}
                  </div>
                </div>
              </div>

              {/* Price Transparency Note */}
              <div className="p-3 bg-porcelain rounded-brand border border-stone-light text-xs text-charcoal-secondary flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-forest flex-shrink-0 mt-0.5" />
                <span>
                  Displayed prices are starting rates. Final cost depends on specific parts and scope, confirmed prior to beginning work.
                </span>
              </div>

              <Link
                to={`/portal/book?service=${service.slug}`}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-brand font-semibold text-sm bg-forest text-porcelain hover:bg-forest-hover transition-colors shadow-subtle"
              >
                <span>Book This Service Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="space-y-1.5 text-center text-xs text-charcoal-muted">
                <p>✓ No payment required today. Pay after service.</p>
                <p>✓ 30-day craftsmanship warranty included.</p>
              </div>
            </div>

            {/* Need something custom? */}
            <div className="p-5 rounded-brand-lg bg-ivory border border-stone-light text-xs space-y-2">
              <h4 className="font-bold text-charcoal">Have a larger or custom project?</h4>
              <p className="text-charcoal-secondary">
                We prepare comprehensive, itemized estimates for specialized carpentry, remodels, and unique requests.
              </p>
              <Link to="/portal/estimates" className="font-bold text-forest underline block pt-1">
                Request a Custom Estimate →
              </Link>
            </div>
          </div>

        </div>

        {/* FAQs */}
        {service.faqs && service.faqs.length > 0 && (
          <div className="max-w-3xl pt-10 border-t border-stone-light space-y-6">
            <h2 className="font-serif text-2xl font-bold text-charcoal">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {service.faqs.map((faq, idx) => (
                <div key={idx} className="bg-white p-5 rounded-brand border border-stone-light">
                  <h4 className="font-bold text-sm text-charcoal mb-1.5 flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-forest" />
                    {faq.question}
                  </h4>
                  <p className="text-xs text-charcoal-secondary pl-6 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
