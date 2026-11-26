import React from 'react';
import { useStore } from '../../store/useStore';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      {toasts.map((toast) => {
        const icons = {
          success: <CheckCircle2 className="w-5 h-5 text-status-success flex-shrink-0" />,
          error: <AlertCircle className="w-5 h-5 text-status-error flex-shrink-0" />,
          warning: <AlertTriangle className="w-5 h-5 text-status-warning flex-shrink-0" />,
          info: <Info className="w-5 h-5 text-status-info flex-shrink-0" />
        };

        const borderColors = {
          success: 'border-status-success/30',
          error: 'border-status-error/30',
          warning: 'border-status-warning/30',
          info: 'border-status-info/30'
        };

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 bg-white p-4 rounded-brand border ${borderColors[toast.type]} shadow-elevated transform transition-all duration-300 animate-in slide-in-from-bottom-3`}
          >
            {icons[toast.type]}
            <div className="flex-1 min-w-0 pr-1">
              <h4 className="text-sm font-semibold text-charcoal tracking-tight">
                {toast.title}
              </h4>
              <p className="text-xs text-charcoal-secondary mt-0.5 leading-relaxed">
                {toast.message}
              </p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-charcoal-muted hover:text-charcoal transition-colors p-1 -mr-1 -mt-1 rounded"
              aria-label="Dismiss"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
