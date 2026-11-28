import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { PersonaRole } from '../../types';
import { UserCheck, ShieldCheck, Sparkles, RefreshCw, Compass, ChevronDown, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const PersonaSwitcher: React.FC<{ onOpenScenarioGuide?: () => void }> = ({ onOpenScenarioGuide }) => {
  const { currentPersonaRole, setPersonaRole, personas, resetDemoData } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleSwitch = (role: PersonaRole) => {
    setPersonaRole(role);
    setIsOpen(false);
    if (role === 'subscriber') {
      navigate('/app/home');
    } else if (role === 'creator') {
      navigate('/studio/overview');
    } else if (role === 'admin') {
      navigate('/admin/overview');
    }
  };

  const current = personas[currentPersonaRole];

  return (
    <>
      {/* Floating Demo Control Bar at the top right / bottom right */}
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-surface border border-forest/15 hover:border-champagne text-xs font-medium text-forest shadow-sm transition-all hover:shadow-subtle"
          title="Switch Demo Persona"
        >
          <div className="relative flex items-center justify-center">
            <img
              src={current.avatar}
              alt={current.name}
              className="w-5 h-5 rounded-full object-cover ring-1 ring-forest/20"
            />
            <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-600 ring-1 ring-canvas" />
          </div>
          <div className="flex flex-col text-left leading-tight hidden sm:block">
            <span className="text-[11px] font-semibold text-charcoal">{current.name}</span>
            <span className="text-[9px] uppercase tracking-wider text-charcoal-subtle font-editorial">
              {currentPersonaRole}
            </span>
          </div>
          <ChevronDown className={`w-3.5 h-3.5 text-charcoal-muted transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        {/* Dropdown Menu */}
        {isOpen && (
          <div className="absolute right-0 mt-2 w-72 bg-canvas rounded-card border border-surface shadow-modal z-50 p-2.5 animate-fade-in-up">
            <div className="px-3 py-2 border-b border-surface/80 mb-2">
              <div className="flex items-center justify-between">
                <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle font-semibold">
                  Demo Environment
                </span>
                <span className="px-1.5 py-0.5 rounded bg-champagne-subtle text-champagne-dark text-[10px] font-medium border border-champagne/30">
                  Interactive v1.0
                </span>
              </div>
              <p className="text-xs text-charcoal-muted mt-1">
                Explore the platform across three connected personas.
              </p>
            </div>

            {/* Persona List */}
            <div className="space-y-1">
              {/* Subscriber: Alex */}
              <button
                onClick={() => handleSwitch('subscriber')}
                className={`w-full flex items-center gap-3 p-2.5 rounded-btn text-left transition-colors ${
                  currentPersonaRole === 'subscriber'
                    ? 'bg-forest text-canvas'
                    : 'hover:bg-surface text-charcoal'
                }`}
              >
                <img
                  src={personas.subscriber.avatar}
                  alt="Alex"
                  className="w-8 h-8 rounded-full object-cover ring-1 ring-champagne/40"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-semibold truncate">{personas.subscriber.name}</span>
                    <UserCheck className="w-3.5 h-3.5 text-sage shrink-0" />
                  </div>
                  <span className={`text-[10px] block truncate ${currentPersonaRole === 'subscriber' ? 'text-sage-light' : 'text-charcoal-subtle'}`}>
                    Subscriber · Explore, subscribe & chat
                  </span>
                </div>
                {currentPersonaRole === 'subscriber' && <Check className="w-4 h-4 text-champagne shrink-0" />}
              </button>

              {/* Creator: Sofia */}
              <button
                onClick={() => handleSwitch('creator')}
                className={`w-full flex items-center gap-3 p-2.5 rounded-btn text-left transition-colors ${
                  currentPersonaRole === 'creator'
                    ? 'bg-forest text-canvas'
                    : 'hover:bg-surface text-charcoal'
                }`}
              >
                <img
                  src={personas.creator.avatar}
                  alt="Sofia"
                  className="w-8 h-8 rounded-full object-cover ring-1 ring-champagne/40"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-semibold truncate">{personas.creator.name}</span>
                    <Sparkles className="w-3.5 h-3.5 text-champagne shrink-0" />
                  </div>
                  <span className={`text-[10px] block truncate ${currentPersonaRole === 'creator' ? 'text-sage-light' : 'text-charcoal-subtle'}`}>
                    Creator Studio · Publish, earn & manage
                  </span>
                </div>
                {currentPersonaRole === 'creator' && <Check className="w-4 h-4 text-champagne shrink-0" />}
              </button>

              {/* Admin: Operator */}
              <button
                onClick={() => handleSwitch('admin')}
                className={`w-full flex items-center gap-3 p-2.5 rounded-btn text-left transition-colors ${
                  currentPersonaRole === 'admin'
                    ? 'bg-forest text-canvas'
                    : 'hover:bg-surface text-charcoal'
                }`}
              >
                <img
                  src={personas.admin.avatar}
                  alt="Admin"
                  className="w-8 h-8 rounded-full object-cover ring-1 ring-champagne/40"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-semibold truncate">{personas.admin.name}</span>
                    <ShieldCheck className="w-3.5 h-3.5 text-clay shrink-0" />
                  </div>
                  <span className={`text-[10px] block truncate ${currentPersonaRole === 'admin' ? 'text-sage-light' : 'text-charcoal-subtle'}`}>
                    Platform Admin · Moderation, payouts & ledger
                  </span>
                </div>
                {currentPersonaRole === 'admin' && <Check className="w-4 h-4 text-champagne shrink-0" />}
              </button>
            </div>

            {/* Quick Actions */}
            <div className="mt-2 pt-2 border-t border-surface/80 flex flex-col gap-1 text-[11px]">
              {onOpenScenarioGuide && (
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onOpenScenarioGuide();
                  }}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded text-forest font-medium hover:bg-surface/80 transition-colors"
                >
                  <Compass className="w-3.5 h-3.5 text-champagne" />
                  <span>Scenario Walkthrough Guide</span>
                </button>
              )}
              <button
                onClick={() => {
                  resetDemoData();
                  setIsOpen(false);
                }}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded text-charcoal-muted hover:text-clay hover:bg-clay-subtle/50 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset Demo State to Seed</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
