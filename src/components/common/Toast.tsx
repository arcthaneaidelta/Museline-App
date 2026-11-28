import React from 'react';
import { useStore } from '../../store/useStore';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';

export const Toast: React.FC = () => {
  const { activeToast, dismissToast } = useStore();

  if (!activeToast) return null;

  const icons = {
    success: <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />,
    error: <AlertCircle className="w-4 h-4 text-clay-dark shrink-0" />,
    warning: <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />,
    info: <Info className="w-4 h-4 text-forest shrink-0" />,
  };

  const borders = {
    success: 'border-emerald-600/30 bg-emerald-50/95 text-emerald-950',
    error: 'border-clay/40 bg-clay-subtle/95 text-charcoal',
    warning: 'border-amber-300 bg-amber-50/95 text-amber-950',
    info: 'border-forest/20 bg-canvas/95 text-charcoal',
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-sm w-full animate-fade-in-up">
      <div
        className={`flex items-start gap-3 p-3.5 rounded-card border shadow-modal backdrop-blur-md ${borders[activeToast.type]}`}
      >
        <div className="mt-0.5">{icons[activeToast.type]}</div>
        <p className="flex-1 text-xs font-medium leading-relaxed">{activeToast.message}</p>
        <button
          onClick={dismissToast}
          className="text-charcoal-subtle hover:text-charcoal transition-colors ml-1"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
