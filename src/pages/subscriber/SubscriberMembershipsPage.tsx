import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { CreditCard, Calendar, CheckCircle2, AlertTriangle, ArrowRight, RefreshCw, X } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

export const SubscriberMembershipsPage: React.FC = () => {
  const { subscriptions, creators, cancelSubscription, reactivateSubscription } = useStore();
  const [cancellingSubId, setCancellingSubId] = useState<string | null>(null);
  const [cancelReason, setCancelReason] = useState('budget');
  const navigate = useNavigate();

  const handleConfirmCancel = () => {
    if (cancellingSubId) {
      cancelSubscription(cancellingSubId);
      setCancellingSubId(null);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-in">
      <div className="space-y-2 border-b border-surface pb-6">
        <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle font-semibold">
          SUBSCRIPTION MANAGEMENT
        </span>
        <h1 className="font-serif text-2xl sm:text-4xl font-bold text-forest">
          Your Active Memberships
        </h1>
        <p className="text-xs sm:text-sm text-charcoal-muted">
          Manage your recurring patron tiers, review benefits, and update billing schedules.
        </p>
      </div>

      {subscriptions.length > 0 ? (
        <div className="space-y-4">
          {subscriptions.map((sub) => {
            const creator = creators.find((c) => c.id === sub.creatorId);
            const isCancelled = sub.status === 'cancelled';

            return (
              <div
                key={sub.id}
                className="p-5 rounded-card bg-canvas border border-surface shadow-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  {creator && (
                    <img
                      src={creator.avatar}
                      alt={creator.name}
                      className="w-14 h-14 rounded-full object-cover ring-2 ring-forest/15 shrink-0"
                    />
                  )}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-serif text-base font-bold text-forest">
                        {creator ? creator.name : 'Creator Membership'}
                      </h3>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                          isCancelled
                            ? 'bg-amber-100 text-amber-900 border border-amber-200'
                            : 'bg-emerald-100 text-emerald-900 border border-emerald-200'
                        }`}
                      >
                        {isCancelled ? 'Cancels at Renewal' : 'Active'}
                      </span>
                    </div>

                    <div className="text-xs text-charcoal-muted">
                      <strong>{sub.tierName}</strong> · ${sub.price.toFixed(2)} USD / month
                    </div>

                    <div className="flex items-center gap-3 text-[11px] text-charcoal-subtle pt-1">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-forest" />
                        Next renewal: {sub.nextRenewalDate}
                      </span>
                      <span>·</span>
                      <span>Payment: {sub.paymentMethod}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-surface">
                  {creator && (
                    <Link
                      to={`/creator/${creator.username}`}
                      className="px-3 py-1.5 rounded-btn border border-surface hover:bg-surface text-xs font-semibold text-charcoal"
                    >
                      View Space
                    </Link>
                  )}

                  {isCancelled ? (
                    <button
                      onClick={() => reactivateSubscription(sub.id)}
                      className="px-3 py-1.5 rounded-btn bg-forest hover:bg-forest-light text-canvas text-xs font-semibold flex items-center gap-1.5"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>Reactivate</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => setCancellingSubId(sub.id)}
                      className="px-3 py-1.5 rounded-btn border border-clay/30 text-clay hover:bg-clay-subtle text-xs font-semibold"
                    >
                      Cancel Plan
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 bg-surface/30 rounded-card border border-surface space-y-4">
          <CreditCard className="w-10 h-10 text-charcoal-subtle mx-auto" />
          <h3 className="font-serif text-lg font-bold text-forest">No active memberships</h3>
          <p className="text-xs text-charcoal-muted max-w-sm mx-auto">
            You haven't subscribed to any creator circles yet. Explore vetted creators to unlock exclusive monographs.
          </p>
          <button
            onClick={() => navigate('/app/discover')}
            className="px-5 py-2.5 rounded-btn bg-forest text-canvas text-xs font-semibold"
          >
            Discover Creators
          </button>
        </div>
      )}

      {/* Scenario E Cancellation Modal */}
      {cancellingSubId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/70 backdrop-blur-sm animate-fade-in">
          <div
            className="w-full max-w-md bg-canvas rounded-card border border-surface shadow-modal overflow-hidden animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-surface flex items-center justify-between bg-surface/40">
              <span className="font-editorial text-xs uppercase tracking-widest text-clay font-bold flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" />
                <span>Confirm Subscription Cancellation</span>
              </span>
              <button
                onClick={() => setCancellingSubId(null)}
                className="text-charcoal-subtle hover:text-charcoal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <p className="text-xs text-charcoal-muted leading-relaxed">
                If you cancel, you will maintain access to all unlocked monographs and direct creator messages until the end of your current billing period.
              </p>

              <div>
                <label className="text-[11px] font-semibold text-charcoal font-editorial uppercase tracking-wider block mb-1">
                  Reason for leaving (Optional)
                </label>
                <select
                  value={cancelReason}
                  onChange={(e) => setCancelReason(e.target.value)}
                  className="w-full p-2.5 rounded-input bg-surface border border-surface text-xs text-charcoal focus:outline-none"
                >
                  <option value="budget">Adjusting my monthly creative budget</option>
                  <option value="cadence">Content published too infrequently</option>
                  <option value="temporary">Taking a break, will rejoin soon</option>
                  <option value="other">Other feedback</option>
                </select>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  onClick={() => setCancellingSubId(null)}
                  className="px-4 py-2 rounded-btn border border-surface text-xs font-semibold text-charcoal hover:bg-surface"
                >
                  Keep Membership
                </button>
                <button
                  onClick={handleConfirmCancel}
                  className="px-5 py-2 rounded-btn bg-clay hover:bg-clay-dark text-canvas text-xs font-semibold transition-colors"
                >
                  Confirm Cancellation
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
