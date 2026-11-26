import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { 
  Compass, 
  User, 
  ShieldCheck, 
  RotateCcw, 
  ChevronUp, 
  ChevronDown, 
  Layers,
  Sparkles,
  ExternalLink
} from 'lucide-react';

export const DemoSwitcher: React.FC = () => {
  const { role, setRole, resetDemoData, services, updateServicePrice, addToast } = useStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [isExpanded, setIsExpanded] = useState(false);

  const handleRoleSwitch = (newRole: 'guest' | 'customer' | 'admin') => {
    setRole(newRole);
    if (newRole === 'guest') {
      navigate('/');
    } else if (newRole === 'customer') {
      navigate('/portal');
    } else if (newRole === 'admin') {
      navigate('/admin');
    }
  };

  // Quick Scenario triggers mentioned in PRD section 15
  const runScenario1 = () => {
    // Scenario 1: Book plumbing service
    setRole('customer');
    navigate('/portal/book');
    addToast({
      type: 'info',
      title: 'Scenario 1: Customer Booking',
      message: 'Navigated to 5-step booking flow. Follow through to confirm.'
    });
  };

  const runScenario2 = () => {
    // Scenario 2: Admin changes plumbing service price from $89 to $95
    const plumbing = services.find((s) => s.slug === 'plumbing-repairs');
    if (plumbing) {
      const nextPrice = plumbing.startingPrice === 89 ? 95 : 89;
      updateServicePrice(plumbing.id, nextPrice);
    }
  };

  const runScenario3 = () => {
    // Scenario 3: Admin assigns technician
    setRole('admin');
    navigate('/admin/bookings');
    addToast({
      type: 'info',
      title: 'Scenario 3: Assign Technician',
      message: 'Open any booking and assign Marco Silva or David Chen.'
    });
  };

  const runScenario4 = () => {
    // Scenario 4: Custom Estimate
    setRole('customer');
    navigate('/portal/estimates');
    addToast({
      type: 'info',
      title: 'Scenario 4: Custom Estimates',
      message: 'Customer submitted projects appear in Admin > Estimates.'
    });
  };

  const runScenario5 = () => {
    // Scenario 5: Maintenance Plan
    navigate('/maintenance-plans');
    addToast({
      type: 'info',
      title: 'Scenario 5: Care Subscriptions',
      message: 'Choose Essential, Home Plus or Complete Care.'
    });
  };

  return (
    <div className="fixed bottom-5 left-5 z-40">
      {/* Floating Pill Bar */}
      <div className="bg-charcoal text-porcelain rounded-brand-lg shadow-modal border border-charcoal/80 overflow-hidden text-xs">
        {/* Main Bar */}
        <div className="flex items-center gap-1.5 p-1.5">
          <div className="flex items-center gap-1 px-2.5 py-1 text-sand font-medium border-r border-charcoal/60">
            <span className="w-2 h-2 rounded-full bg-status-success animate-pulse" />
            <span className="font-semibold tracking-wide">DEMO MODE</span>
          </div>

          {/* Quick Role Buttons */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => handleRoleSwitch('guest')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-brand font-medium transition-colors ${
                role === 'guest' && !location.pathname.startsWith('/portal') && !location.pathname.startsWith('/admin')
                  ? 'bg-forest text-porcelain shadow-sm'
                  : 'text-stone-light hover:bg-white/10'
              }`}
              title="Public Marketing Website"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Public Site</span>
            </button>

            <button
              onClick={() => handleRoleSwitch('customer')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-brand font-medium transition-colors ${
                role === 'customer' || location.pathname.startsWith('/portal')
                  ? 'bg-forest text-porcelain shadow-sm'
                  : 'text-stone-light hover:bg-white/10'
              }`}
              title="Customer Portal (Alex Mercer)"
            >
              <User className="w-3.5 h-3.5" />
              <span>Customer Portal</span>
            </button>

            <button
              onClick={() => handleRoleSwitch('admin')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-brand font-medium transition-colors ${
                role === 'admin' || location.pathname.startsWith('/admin')
                  ? 'bg-forest text-porcelain shadow-sm'
                  : 'text-stone-light hover:bg-white/10'
              }`}
              title="Admin Dashboard (Victor Vance)"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin Suite</span>
            </button>
          </div>

          {/* Scenarios Drawer Toggle */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-brand bg-white/10 hover:bg-white/20 text-stone-light transition-colors ml-1 font-medium"
            title="Interactive Demo Scenarios"
          >
            <Sparkles className="w-3.5 h-3.5 text-sand" />
            <span className="hidden sm:inline">Scenarios</span>
            {isExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Collapsible Scenarios Panel */}
        {isExpanded && (
          <div className="p-3 bg-charcoal/95 border-t border-white/10 text-xs flex flex-col gap-2 animate-in slide-in-from-bottom-2">
            <div className="flex items-center justify-between text-stone-light pb-1 border-b border-white/10 font-semibold">
              <span className="flex items-center gap-1 text-[11px] uppercase tracking-wider text-sand">
                <Layers className="w-3.5 h-3.5" /> PRD Cross-Module Scenarios
              </span>
              <button 
                onClick={resetDemoData}
                className="text-stone-light hover:text-status-warning flex items-center gap-1 text-[11px] transition-colors"
                title="Reset all mock data"
              >
                <RotateCcw className="w-3 h-3" /> Reset Demo
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
              <button
                onClick={runScenario1}
                className="text-left px-2.5 py-2 rounded bg-white/5 hover:bg-white/15 transition-colors flex items-center justify-between text-stone-light"
              >
                <span><strong>1.</strong> Book Service Flow</span>
                <ExternalLink className="w-3 h-3 text-sand" />
              </button>

              <button
                onClick={runScenario2}
                className="text-left px-2.5 py-2 rounded bg-white/5 hover:bg-white/15 transition-colors flex items-center justify-between text-stone-light"
              >
                <span><strong>2.</strong> Live Price Update ($89 ↔ $95)</span>
                <Sparkles className="w-3 h-3 text-sand" />
              </button>

              <button
                onClick={runScenario3}
                className="text-left px-2.5 py-2 rounded bg-white/5 hover:bg-white/15 transition-colors flex items-center justify-between text-stone-light"
              >
                <span><strong>3.</strong> Assign Technician</span>
                <ExternalLink className="w-3 h-3 text-sand" />
              </button>

              <button
                onClick={runScenario4}
                className="text-left px-2.5 py-2 rounded bg-white/5 hover:bg-white/15 transition-colors flex items-center justify-between text-stone-light"
              >
                <span><strong>4.</strong> Custom Estimate Flow</span>
                <ExternalLink className="w-3 h-3 text-sand" />
              </button>

              <button
                onClick={runScenario5}
                className="text-left px-2.5 py-2 rounded bg-white/5 hover:bg-white/15 transition-colors flex items-center justify-between text-stone-light sm:col-span-2"
              >
                <span><strong>5.</strong> Subscribe to Maintenance Plan</span>
                <ExternalLink className="w-3 h-3 text-sand" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
