import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { MAINTENANCE_PLANS } from '../../data/initialData';
import { Modal } from '../../components/common/Modal';
import { ShieldCheck, CheckCircle2, ArrowRight, AlertTriangle, Calendar } from 'lucide-react';

export const PortalMaintenance: React.FC = () => {
  const { activeCustomerId, subscriptions, cancelSubscription, properties } = useStore();
  const currentSub = subscriptions.find((s) => s.customerId === activeCustomerId && s.status === 'Active');
  const enrolledProperty = properties.find((p) => p.id === currentSub?.propertyId);

  const [cancelModalOpen, setCancelModalOpen] = useState(false);

  const planDetails = MAINTENANCE_PLANS.find((p) => p.id === currentSub?.planId) || MAINTENANCE_PLANS[1];

  const handleCancelSub = () => {
    if (currentSub) {
      cancelSubscription(currentSub.id);
      setCancelModalOpen(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-stone-light">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
            Property Maintenance Subscription
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-secondary mt-0.5">
            Your ongoing preventative care schedule and member benefits.
          </p>
        </div>

        <Link
          to="/maintenance-plans"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-brand text-xs font-bold bg-forest text-porcelain hover:bg-forest-hover shadow-sm"
        >
          <span>Explore All Plans</span>
        </Link>
      </div>

      {currentSub ? (
        <div className="space-y-6">
          {/* Active Plan Card */}
          <div className="bg-white rounded-brand-xl p-6 sm:p-8 border-2 border-forest shadow-card space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-light gap-2">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-forest">
                  Active Enrollment • Ref #{currentSub.id}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal mt-0.5">
                  {currentSub.planName}
                </h2>
              </div>

              <div className="text-right">
                <span className="text-xs font-bold bg-sage-light text-forest px-3 py-1 rounded-full">
                  Status: {currentSub.status}
                </span>
                <div className="text-xs text-charcoal-secondary mt-1 font-medium">
                  ${currentSub.amount} / {currentSub.billingCycle}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-charcoal">
              <div>
                <span className="text-charcoal-secondary font-medium">Enrolled Residence:</span>
                <div className="font-bold text-sm mt-0.5">{enrolledProperty?.nickname || '1248 Willow Creek Drive'}</div>
                <div className="text-charcoal-secondary">{enrolledProperty?.street}, {enrolledProperty?.city}</div>
              </div>

              <div>
                <span className="text-charcoal-secondary font-medium">Next Scheduled Renewal:</span>
                <div className="font-bold text-sm mt-0.5 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-forest" />
                  {currentSub.nextBillingDate}
                </div>
                <div className="text-charcoal-secondary">Auto-renewal enabled</div>
              </div>

              <div>
                <span className="text-charcoal-secondary font-medium">Dispatch Priority:</span>
                <div className="font-bold text-sm mt-0.5 text-forest">
                  Next-Day Guarantee
                </div>
                <div className="text-charcoal-secondary">10% labor discount applied</div>
              </div>
            </div>

            {/* Inclusions */}
            <div className="pt-4 border-t border-stone-light space-y-3">
              <h4 className="text-xs font-bold text-charcoal uppercase tracking-wider">
                Your Member Entitlements:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-charcoal">
                {planDetails.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-stone-light flex items-center justify-between">
              <Link
                to="/maintenance-plans"
                className="text-xs font-bold text-forest hover:underline"
              >
                Switch or Upgrade Plan →
              </Link>

              <button
                onClick={() => setCancelModalOpen(true)}
                className="text-xs text-status-error hover:underline font-semibold"
              >
                Simulate Plan Cancellation
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-brand-xl p-12 border border-stone-light text-center space-y-4">
          <ShieldCheck className="w-12 h-12 text-forest mx-auto" />
          <h3 className="font-serif text-2xl font-bold text-charcoal">
            No Active Maintenance Subscription
          </h3>
          <p className="text-xs sm:text-sm text-charcoal-secondary max-w-md mx-auto">
            Stay ahead of seasonal wear and tear with bi-annual checkups, priority dispatch, and exclusive labor discounts.
          </p>
          <Link
            to="/maintenance-plans"
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-forest text-porcelain text-xs font-bold rounded-brand hover:bg-forest-hover shadow-sm"
          >
            <span>Explore Maintenance Plans</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      {/* Cancel Modal */}
      {cancelModalOpen && (
        <Modal
          isOpen={true}
          onClose={() => setCancelModalOpen(false)}
          title="Cancel Maintenance Subscription?"
          maxWidth="sm"
        >
          <div className="space-y-4">
            <p className="text-xs text-charcoal-secondary leading-relaxed">
              Are you sure you wish to cancel your maintenance membership? You will retain priority booking until the end of your billing cycle on {currentSub?.nextBillingDate}.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setCancelModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-charcoal-secondary"
              >
                Keep Active
              </button>
              <button
                onClick={handleCancelSub}
                className="px-5 py-2 text-xs font-bold bg-status-error text-white rounded-brand"
              >
                Confirm Cancellation
              </button>
            </div>
          </div>
        </Modal>
      )}

    </div>
  );
};
