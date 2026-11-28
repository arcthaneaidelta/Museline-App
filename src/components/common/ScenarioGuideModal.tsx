import React from 'react';
import { useStore } from '../../store/useStore';
import { Compass, CheckCircle2, ArrowRight, X, Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ScenarioGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ScenarioGuideModal: React.FC<ScenarioGuideModalProps> = ({ isOpen, onClose }) => {
  const { setPersonaRole, creators } = useStore();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const scenarios = [
    {
      id: 'A',
      title: 'Scenario A: Subscriber Joins a Creator & Unlocks Media',
      role: 'subscriber' as const,
      description: 'Navigate to Discover or Sofia Bennett profile, click locked post, complete $12 Insider checkout, and see the previously locked content unlock instantly across the feed.',
      actionPath: '/creator/sofiabennett',
      badge: 'Core Monetization',
    },
    {
      id: 'B',
      title: 'Scenario B: Creator Publishes Exclusive Post',
      role: 'creator' as const,
      description: 'Switch to Sofia Bennett’s Creator Studio, open Post Composer, upload image, choose "Subscribers Only" or "Insider Tier", publish, and watch it immediately appear in Subscriber Feed.',
      actionPath: '/studio/content/new',
      badge: 'Content Lifecycle',
    },
    {
      id: 'C',
      title: 'Scenario C: Creator Payout Request & Admin Approval',
      role: 'creator' as const,
      description: 'In Creator Studio > Earnings, request a payout of available balance. Then switch to Admin > Payouts to approve the disbursement and watch the ledger balance update.',
      actionPath: '/studio/earnings',
      badge: 'Financial Flow',
    },
    {
      id: 'D',
      title: 'Scenario D: Subscriber Reports Content & Admin Moderates',
      role: 'subscriber' as const,
      description: 'Click "Report" on any post in the feed or profile. Switch to Admin > Moderation to review the incident, inspect the evidence, and choose "Remove Content" or "Issue Warning".',
      actionPath: '/app/home',
      badge: 'Trust & Safety',
    },
    {
      id: 'E',
      title: 'Scenario E: Subscriber Cancels Membership',
      role: 'subscriber' as const,
      description: 'Go to Subscriber Memberships, select Mateo Rossi or Sofia Bennett, trigger cancellation with retention survey, and observe the updated subscriber and MRR stats in Creator Studio.',
      actionPath: '/app/memberships',
      badge: 'Retention Policy',
    },
    {
      id: 'F',
      title: 'Scenario F: Payment Failure & Recovery Simulation',
      role: 'subscriber' as const,
      description: 'Open Membership Checkout on Sofia Bennett, select "Visa •• 9999 (Simulated Failure)", witness payment failure handling and transaction logging, then retry with valid card to succeed.',
      actionPath: '/creator/sofiabennett',
      badge: 'Payment Resilience',
    },
  ];

  const handleLaunchScenario = (sc: typeof scenarios[0]) => {
    setPersonaRole(sc.role);
    onClose();
    navigate(sc.actionPath);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/70 backdrop-blur-sm animate-fade-in">
      <div
        className="w-full max-w-2xl bg-canvas rounded-card border border-surface shadow-modal overflow-hidden animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 border-b border-surface flex items-center justify-between bg-surface/50">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-champagne-dark" />
            <div>
              <h3 className="font-serif text-lg text-forest font-bold leading-tight">
                MUSELINE End-to-End Walkthrough Guide
              </h3>
              <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle">
                6 Verified Product Test Scenarios
              </span>
            </div>
          </div>
          <button onClick={onClose} className="text-charcoal-subtle hover:text-charcoal p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 max-h-[70vh] overflow-y-auto space-y-3">
          <p className="text-xs text-charcoal-muted mb-2">
            Click any scenario to switch to the required persona and jump directly to the starting destination:
          </p>

          {scenarios.map((sc) => (
            <div
              key={sc.id}
              className="p-4 rounded-xl border border-surface bg-surface/30 hover:bg-surface/70 transition-colors flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-serif font-bold text-sm text-forest">{sc.title}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-champagne-subtle text-champagne-dark font-medium border border-champagne/30">
                    {sc.badge}
                  </span>
                </div>
                <p className="text-xs text-charcoal-muted leading-relaxed">{sc.description}</p>
                <div className="mt-2 flex items-center gap-2 text-[10px] text-charcoal-subtle font-editorial uppercase tracking-wider">
                  <span>Persona: <strong className="text-forest capitalize">{sc.role}</strong></span>
                  <span>·</span>
                  <span>Target: {sc.actionPath}</span>
                </div>
              </div>
              <button
                onClick={() => handleLaunchScenario(sc)}
                className="shrink-0 flex items-center gap-2 px-3.5 py-2 rounded-btn bg-forest hover:bg-forest-light text-canvas text-xs font-semibold transition-colors editorial-btn"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Run Demo</span>
              </button>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-surface bg-surface/30 flex items-center justify-between text-xs text-charcoal-subtle">
          <span>All data is simulated and synchronized across local storage.</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-btn bg-surface hover:bg-surface-elevated text-charcoal font-medium border border-forest/10"
          >
            Close Guide
          </button>
        </div>
      </div>
    </div>
  );
};
