import React from 'react';
import { Shield, Lock, AlertTriangle, Scale, Eye, CheckCircle2, FileText, Ban } from 'lucide-react';

export const TrustAndSafetyPage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-12 animate-fade-in">
      {/* Header */}
      <div className="space-y-3 border-b border-surface pb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest text-champagne text-xs font-editorial uppercase tracking-widest">
          <Shield className="w-3.5 h-3.5" />
          <span>Trust, Privacy & Regulatory Compliance</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-forest">
          Platform Governance & Merchant Standards
        </h1>
        <p className="text-xs sm:text-sm text-charcoal-muted max-w-2xl leading-relaxed">
          MUSELINE operates under rigorous trust, copyright, and payment compliance standards designed for legitimate artistic memberships and direct financial settlement.
        </p>
      </div>

      {/* Grid of Core Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-card bg-canvas border border-surface shadow-subtle space-y-3">
          <div className="w-10 h-10 rounded-xl bg-forest text-champagne flex items-center justify-center">
            <Lock className="w-5 h-5" />
          </div>
          <h3 className="font-serif text-lg font-bold text-forest">Verified Creators</h3>
          <p className="text-xs text-charcoal-muted leading-relaxed">
            All creators publishing paid monograph tiers must undergo identity verification, bank account validation, and portfolio review before accepting subscriber funds.
          </p>
        </div>

        <div className="p-6 rounded-card bg-canvas border border-surface shadow-subtle space-y-3">
          <div className="w-10 h-10 rounded-xl bg-forest text-champagne flex items-center justify-center">
            <Scale className="w-5 h-5" />
          </div>
          <h3 className="font-serif text-lg font-bold text-forest">Payment Architecture</h3>
          <p className="text-xs text-charcoal-muted leading-relaxed">
            Payment orchestration is decoupled from single-processor dependencies, maintaining full compliance with card network rules, dispute timelines, and localized AML requirements.
          </p>
        </div>

        <div className="p-6 rounded-card bg-canvas border border-surface shadow-subtle space-y-3">
          <div className="w-10 h-10 rounded-xl bg-forest text-champagne flex items-center justify-center">
            <Eye className="w-5 h-5" />
          </div>
          <h3 className="font-serif text-lg font-bold text-forest">Proactive Moderation</h3>
          <p className="text-xs text-charcoal-muted leading-relaxed">
            Every subscriber report feeds directly into an administrative queue. Content infringing copyright, impersonating individuals, or distributing harmful media is immediately removed.
          </p>
        </div>
      </div>

      {/* Deep Dive Sections */}
      <div className="space-y-8 divide-y divide-surface">
        {/* Community Standards */}
        <div className="pt-8 space-y-4">
          <h2 className="font-serif text-2xl font-bold text-forest">1. Community Standards & Acceptable Media</h2>
          <p className="text-xs text-charcoal-muted leading-relaxed">
            MUSELINE is dedicated to independent crafts: fine art photography, music composition, design, culinary mastery, and educational monographs. To safeguard payment rail access and mobile distribution:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-charcoal">
            <li className="flex items-center gap-2 p-3 rounded-lg bg-surface/40">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Original copyright ownership required on all published works</span>
            </li>
            <li className="flex items-center gap-2 p-3 rounded-lg bg-surface/40">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Explicit adult material strictly prohibited per App Store guidelines</span>
            </li>
            <li className="flex items-center gap-2 p-3 rounded-lg bg-surface/40">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Harassment, non-consensual content, and doxxing result in instant ban</span>
            </li>
            <li className="flex items-center gap-2 p-3 rounded-lg bg-surface/40">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Commercial spam and deceptive financial schemes prohibited</span>
            </li>
          </ul>
        </div>

        {/* Dispute & Refund Policy */}
        <div id="disputes" className="pt-8 space-y-4">
          <h2 className="font-serif text-2xl font-bold text-forest">2. Financial Settlements & Dispute Procedures</h2>
          <p className="text-xs text-charcoal-muted leading-relaxed">
            Disputes and chargebacks damage merchant credibility. We maintain a transparent 14-day resolution workflow for inadvertent charges and duplicate subscriptions:
          </p>
          <div className="p-4 rounded-card bg-surface/40 border border-surface space-y-2 text-xs text-charcoal">
            <p><strong>Direct Mediation:</strong> Subscribers can report billing irregularities directly to the platform operator through their billing dashboard.</p>
            <p><strong>Creator Reserves:</strong> A rolling reserve is maintained for high-volume creators to absorb legitimate refund requests without impacting platform solvency.</p>
            <p><strong>Audit Trail:</strong> Every cancellation, payout authorization, and dispute decision is logged immutably in the Platform Administration Audit Log.</p>
          </div>
        </div>

        {/* Privacy & Data Rights */}
        <div id="privacy" className="pt-8 space-y-4">
          <h2 className="font-serif text-2xl font-bold text-forest">3. Privacy, Encryption & Subscriber Protection</h2>
          <p className="text-xs text-charcoal-muted leading-relaxed">
            Subscriber interactions and payment methods are never sold or shared with external advertising data brokers. Subscribers can block any creator or account, permanently hiding their posts and blocking direct messages.
          </p>
        </div>
      </div>
    </div>
  );
};
