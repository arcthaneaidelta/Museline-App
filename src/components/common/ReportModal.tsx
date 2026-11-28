import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { AlertTriangle, ShieldAlert, CheckCircle2, X } from 'lucide-react';

export const ReportModal: React.FC = () => {
  const { activeReportTarget, closeReportModal, submitModerationReport } = useStore();
  const [reason, setReason] = useState<'harassment' | 'impersonation' | 'copyright' | 'non_consensual' | 'minor_safety' | 'spam' | 'other'>('copyright');
  const [details, setDetails] = useState('');
  const [priority, setPriority] = useState<'high' | 'medium' | 'low'>('medium');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!activeReportTarget) return null;

  const { targetType, targetId, creatorName } = activeReportTarget;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitModerationReport({
      reporterId: 'user_alex',
      reporterName: 'Alex Morgan',
      targetType,
      targetId,
      creatorId: 'target_' + targetId,
      creatorName,
      reason,
      details: details.trim() || `Report submitted regarding ${targetType} content.`,
      priority,
      evidenceSnippet: `Reported by subscriber from live feed interface.`,
    });
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      closeReportModal();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/70 backdrop-blur-sm animate-fade-in">
      <div
        className="w-full max-w-md bg-canvas rounded-card border border-surface shadow-modal overflow-hidden animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-surface flex items-center justify-between bg-surface/40">
          <div className="flex items-center gap-2 text-clay-dark">
            <ShieldAlert className="w-4 h-4" />
            <span className="font-editorial text-xs uppercase tracking-widest font-semibold">
              Content Trust & Safety Report
            </span>
          </div>
          <button onClick={closeReportModal} className="text-charcoal-subtle hover:text-charcoal">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <span className="text-[11px] font-editorial uppercase tracking-wider text-charcoal-subtle block">
                  Report Target
                </span>
                <p className="text-xs font-semibold text-charcoal mt-0.5">
                  {targetType.toUpperCase()} by {creatorName}
                </p>
                <span className="text-[10px] text-charcoal-subtle">ID: {targetId}</span>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-charcoal-muted font-editorial uppercase tracking-wider block mb-1">
                  Reason for Report
                </label>
                <select
                  value={reason}
                  onChange={(e) => setReason(e.target.value as any)}
                  className="w-full p-2.5 rounded-input bg-surface border border-surface text-xs text-charcoal focus:outline-none focus:border-forest"
                >
                  <option value="copyright">Copyright / Intellectual Property Infringement</option>
                  <option value="impersonation">Impersonation or Identity Fraud</option>
                  <option value="harassment">Harassment or Defamation</option>
                  <option value="non_consensual">Non-consensual Media</option>
                  <option value="minor_safety">Suspected Minor Safety Violation</option>
                  <option value="spam">Commercial Spam / Unsolicited Promotion</option>
                  <option value="other">Other Community Guideline Breach</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-charcoal-muted font-editorial uppercase tracking-wider block mb-1">
                  Priority Flag
                </label>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  {(['low', 'medium', 'high'] as const).map((p) => (
                    <button
                      type="button"
                      key={p}
                      onClick={() => setPriority(p)}
                      className={`py-1.5 rounded-btn capitalize font-medium border transition-colors ${
                        priority === p
                          ? 'border-clay bg-clay-subtle text-clay-dark'
                          : 'border-surface bg-surface/50 text-charcoal-muted hover:bg-surface'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-charcoal-muted font-editorial uppercase tracking-wider block mb-1">
                  Additional Context (Optional)
                </label>
                <textarea
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Provide timestamps, proof links, or explanatory details to assist human moderation review..."
                  rows={3}
                  className="w-full p-2.5 rounded-input bg-surface border border-surface text-xs text-charcoal placeholder:text-charcoal-subtle focus:outline-none focus:border-forest resize-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={closeReportModal}
                  className="px-4 py-2 rounded-btn border border-surface text-xs font-semibold text-charcoal-muted hover:bg-surface"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-btn bg-clay hover:bg-clay-dark text-canvas text-xs font-semibold transition-colors"
                >
                  Submit to Moderation Queue
                </button>
              </div>
            </form>
          ) : (
            <div className="py-6 text-center space-y-3 animate-fade-in">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
              <h4 className="font-serif text-lg font-bold text-forest">Report Dispatched</h4>
              <p className="text-xs text-charcoal-muted max-w-xs mx-auto">
                Thank you for safeguarding the community. This case has been entered into the Platform Administration Moderation Queue for review.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
