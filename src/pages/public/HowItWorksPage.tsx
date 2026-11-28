import React from 'react';
import { Compass, CheckCircle2, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../store/useStore';

export const HowItWorksPage: React.FC = () => {
  const navigate = useNavigate();
  const { setPersonaRole } = useStore();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-16 animate-fade-in">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="font-editorial text-[10px] uppercase tracking-[0.2em] text-charcoal-subtle font-semibold">
          THE PLATFORM LIFECYCLE
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-forest">
          How MUSELINE Works
        </h1>
        <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
          From subscriber discovery to recurring creator settlements, explore the verified three-way ecosystem.
        </p>
      </div>

      <div className="space-y-8">
        <div className="p-6 rounded-card bg-canvas border border-surface shadow-subtle flex flex-col md:flex-row gap-6 items-start">
          <span className="font-serif text-4xl font-bold text-champagne-dark shrink-0">01</span>
          <div className="space-y-2 flex-1">
            <h3 className="font-serif text-xl font-bold text-forest">For Subscribers</h3>
            <p className="text-xs text-charcoal-muted leading-relaxed">
              Browse vetted creators in photography, audio, design, and culinary arts. Unlock exclusive monographs with a simple monthly subscription, participate in private critique discussions, and exchange direct messages.
            </p>
            <button
              onClick={() => {
                setPersonaRole('subscriber');
                navigate('/app/home');
              }}
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-forest underline hover:text-forest-dark"
            >
              <span>Explore Subscriber Feed</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="p-6 rounded-card bg-canvas border border-surface shadow-subtle flex flex-col md:flex-row gap-6 items-start">
          <span className="font-serif text-4xl font-bold text-champagne-dark shrink-0">02</span>
          <div className="space-y-2 flex-1">
            <h3 className="font-serif text-xl font-bold text-forest">For Creators</h3>
            <p className="text-xs text-charcoal-muted leading-relaxed">
              Design customized membership tiers with full control over prices, benefits, and media access levels. Publish uncompressed files, communicate directly with subscribers, and request automated payouts.
            </p>
            <button
              onClick={() => {
                setPersonaRole('creator');
                navigate('/studio/overview');
              }}
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-forest underline hover:text-forest-dark"
            >
              <span>Open Creator Studio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="p-6 rounded-card bg-canvas border border-surface shadow-subtle flex flex-col md:flex-row gap-6 items-start">
          <span className="font-serif text-4xl font-bold text-champagne-dark shrink-0">03</span>
          <div className="space-y-2 flex-1">
            <h3 className="font-serif text-xl font-bold text-forest">For Platform Operators</h3>
            <p className="text-xs text-charcoal-muted leading-relaxed">
              Monitor gross transaction volumes, verify creator identity credentials, review subscriber moderation complaints, manage disputes, and approve batch payout disbursements with audit accountability.
            </p>
            <button
              onClick={() => {
                setPersonaRole('admin');
                navigate('/admin/overview');
              }}
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-forest underline hover:text-forest-dark"
            >
              <span>Review Administration Console</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
