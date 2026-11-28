import React from 'react';
import { Layers, DollarSign, ShieldCheck, Heart, Sparkles, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../store/useStore';

export const ForCreatorsPage: React.FC = () => {
  const navigate = useNavigate();
  const { setPersonaRole } = useStore();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-16 animate-fade-in">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="font-editorial text-[10px] uppercase tracking-[0.2em] text-champagne-dark font-bold">
          CREATOR ECONOMICS
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-forest leading-tight">
          Built for creators who value craftsmanship over algorithms.
        </h1>
        <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed max-w-xl mx-auto">
          MUSELINE provides the editorial polish of an international monograph with the dependable infrastructure of recurring patron memberships.
        </p>
        <div className="pt-2">
          <button
            onClick={() => {
              setPersonaRole('creator');
              navigate('/studio/overview');
            }}
            className="px-8 py-3.5 rounded-btn bg-forest hover:bg-forest-light text-canvas text-xs sm:text-sm font-semibold shadow-elevated transition-transform hover:scale-105"
          >
            Open Creator Studio Demonstration
          </button>
        </div>
      </div>

      {/* Economics Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-card bg-surface/50 border border-surface space-y-2 text-center">
          <span className="font-serif text-4xl font-bold text-forest">85%</span>
          <h3 className="font-serif text-base font-bold text-forest">Creator Net Share</h3>
          <p className="text-xs text-charcoal-muted">
            You keep 85% of all gross subscriber volume and pay-per-view media unlocks.
          </p>
        </div>

        <div className="p-6 rounded-card bg-surface/50 border border-surface space-y-2 text-center">
          <span className="font-serif text-4xl font-bold text-forest">15%</span>
          <h3 className="font-serif text-base font-bold text-forest">Transparent Platform Fee</h3>
          <p className="text-xs text-charcoal-muted">
            Covers payment orchestration, private cloud media hosting, and fraud monitoring.
          </p>
        </div>

        <div className="p-6 rounded-card bg-surface/50 border border-surface space-y-2 text-center">
          <span className="font-serif text-4xl font-bold text-forest">Bi-Weekly</span>
          <h3 className="font-serif text-base font-bold text-forest">Domestic Bank Payouts</h3>
          <p className="text-xs text-charcoal-muted">
            Direct SEPA, ACH, and Swift wire disbursements directly into your banking institution.
          </p>
        </div>
      </div>
    </div>
  );
};
