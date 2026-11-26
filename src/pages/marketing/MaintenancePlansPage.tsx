import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { MAINTENANCE_PLANS } from '../../data/initialData';
import { PlanTier } from '../../types';
import { Modal } from '../../components/common/Modal';
import { 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight, 
  Sparkles, 
  HelpCircle, 
  RotateCcw,
  Clock,
  Home
} from 'lucide-react';

export const MaintenancePlansPage: React.FC = () => {
  const { 
    role, 
    activeCustomerId, 
    customers, 
    properties, 
    activateSubscription, 
    subscriptions, 
    addToast 
  } = useStore();
  const navigate = useNavigate();

  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [selectedPlanModal, setSelectedPlanModal] = useState<PlanTier | null>(null);
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>('');

  const currentCustomer = customers.find((c) => c.id === activeCustomerId);
  const customerProperties = properties.filter((p) => p.customerId === activeCustomerId);
  const activeSub = subscriptions.find((s) => s.customerId === activeCustomerId && s.status === 'Active');

  const handleOpenSubscribe = (planId: PlanTier) => {
    setSelectedPlanModal(planId);
    if (customerProperties.length > 0) {
      setSelectedPropertyId(customerProperties[0].id);
    }
  };

  const handleConfirmSubscription = () => {
    if (!selectedPlanModal) return;
    const propertyId = selectedPropertyId || customerProperties[0]?.id || 'PROP-001';

    activateSubscription(activeCustomerId, propertyId, selectedPlanModal, billingCycle);
    setSelectedPlanModal(null);

    // Navigate to customer portal maintenance page
    setTimeout(() => {
      navigate('/portal/maintenance');
    }, 400);
  };

  return (
    <div className="pt-28 pb-20 bg-porcelain min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sage-light text-forest text-xs font-bold">
            <ShieldCheck className="w-4 h-4" />
            <span>Preventative Property Protection</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-charcoal">
            Care for your home year-round, <br />
            <span className="italic font-normal">without the guesswork.</span>
          </h1>

          <p className="text-base text-charcoal-secondary max-w-2xl mx-auto leading-relaxed">
            Prevent leaks, structural water wear, and neglected fixtures. Our ongoing maintenance subscriptions give California homeowners peace of mind and VIP scheduling.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="pt-4 flex items-center justify-center gap-3">
            <span className={`text-xs font-bold ${billingCycle === 'monthly' ? 'text-forest' : 'text-charcoal-muted'}`}>
              Billed Monthly
            </span>

            <button
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
              className="relative w-14 h-7 rounded-full bg-forest p-1 transition-colors focus:outline-none"
              aria-label="Toggle Billing Cycle"
            >
              <div 
                className={`w-5 h-5 rounded-full bg-porcelain shadow-sm transition-transform duration-200 ${
                  billingCycle === 'annual' ? 'translate-x-7' : 'translate-x-0'
                }`}
              />
            </button>

            <div className="flex items-center gap-1.5">
              <span className={`text-xs font-bold ${billingCycle === 'annual' ? 'text-forest' : 'text-charcoal-muted'}`}>
                Billed Annually
              </span>
              <span className="text-[10px] font-extrabold uppercase tracking-wide bg-sand text-forest px-2 py-0.5 rounded-full">
                Save ~15%
              </span>
            </div>
          </div>
        </div>

        {/* 3 Plans Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {MAINTENANCE_PLANS.map((plan) => {
            const price = billingCycle === 'annual' ? plan.annualPrice : plan.monthlyPrice;
            const isCurrentActive = activeSub?.planId === plan.id;

            return (
              <div
                key={plan.id}
                className={`rounded-brand-xl p-8 bg-white border flex flex-col justify-between transition-all duration-300 relative ${
                  plan.popular
                    ? 'border-2 border-forest shadow-elevated -translate-y-1'
                    : 'border-stone-light shadow-card hover:shadow-elevated'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-forest text-sand text-xs font-bold tracking-wider uppercase shadow-sm">
                    Most Popular Choice
                  </div>
                )}

                <div>
                  <div className="pb-4 border-b border-stone-light">
                    <h3 className="font-serif text-2xl font-bold text-charcoal">
                      {plan.name}
                    </h3>
                    <p className="text-xs text-charcoal-secondary mt-1">
                      {plan.tagline}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="py-6 flex items-baseline gap-1.5">
                    <span className="font-serif text-4xl font-bold text-charcoal">
                      ${price}
                    </span>
                    <span className="text-xs text-charcoal-secondary font-medium">
                      / {billingCycle === 'annual' ? 'year' : 'month'}
                    </span>
                  </div>

                  {/* Features */}
                  <div className="space-y-3 pb-6 border-b border-stone-light/60">
                    <div className="text-xs font-bold text-charcoal uppercase tracking-wider">
                      Included Benefits:
                    </div>
                    <ul className="space-y-2.5 text-xs text-charcoal">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* CTA Button */}
                <div className="pt-6">
                  {isCurrentActive ? (
                    <div className="w-full py-3 rounded-brand text-xs font-bold text-center bg-sage-light text-forest border border-forest/30">
                      ✓ Current Active Plan
                    </div>
                  ) : (
                    <button
                      onClick={() => handleOpenSubscribe(plan.id)}
                      className={`w-full py-3 rounded-brand text-xs font-bold transition-all shadow-sm ${
                        plan.popular
                          ? 'bg-forest text-porcelain hover:bg-forest-hover shadow-subtle'
                          : 'bg-sage-light text-forest hover:bg-forest hover:text-porcelain'
                      }`}
                    >
                      {role === 'customer' ? `Subscribe to ${plan.name}` : `Choose ${plan.name}`}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Feature Comparison Matrix */}
        <div className="bg-white rounded-brand-xl p-8 border border-stone-light shadow-card max-w-5xl mx-auto mb-16">
          <h3 className="font-serif text-2xl font-bold text-charcoal mb-6 text-center">
            Detailed Plan Comparison
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-stone-light text-charcoal-secondary font-semibold">
                  <th className="py-3 px-4">Core Feature</th>
                  <th className="py-3 px-4 text-center">Essential Care</th>
                  <th className="py-3 px-4 text-center font-bold text-forest">Home Plus</th>
                  <th className="py-3 px-4 text-center">Complete Care</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-light/60 text-charcoal">
                <tr>
                  <td className="py-3.5 px-4 font-medium">In-Person Property Checkups</td>
                  <td className="py-3.5 px-4 text-center text-charcoal-secondary">Annual (1x/yr)</td>
                  <td className="py-3.5 px-4 text-center font-semibold text-forest">Bi-Annual (2x/yr)</td>
                  <td className="py-3.5 px-4 text-center font-semibold">Quarterly (4x/yr)</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-medium">Booking Priority</td>
                  <td className="py-3.5 px-4 text-center text-charcoal-secondary">48-hour guarantee</td>
                  <td className="py-3.5 px-4 text-center font-semibold text-forest">Next-day priority</td>
                  <td className="py-3.5 px-4 text-center font-semibold">Same-day dispatch</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-medium">Discount on Handyman Labor</td>
                  <td className="py-3.5 px-4 text-center text-charcoal-secondary">5% off</td>
                  <td className="py-3.5 px-4 text-center font-semibold text-forest">10% off</td>
                  <td className="py-3.5 px-4 text-center font-semibold">15% off</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-medium">Gutter Clearing & Roof Inspection</td>
                  <td className="py-3.5 px-4 text-center text-charcoal-muted">—</td>
                  <td className="py-3.5 px-4 text-center font-semibold text-forest">Included</td>
                  <td className="py-3.5 px-4 text-center font-semibold">Included</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-medium">HVAC Filter Replacements</td>
                  <td className="py-3.5 px-4 text-center text-charcoal-muted">—</td>
                  <td className="py-3.5 px-4 text-center text-charcoal-secondary">Customer supplies</td>
                  <td className="py-3.5 px-4 text-center font-semibold">Supplied by Honest Victor</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-medium">Dedicated Lead Craftsman / Manager</td>
                  <td className="py-3.5 px-4 text-center text-charcoal-muted">—</td>
                  <td className="py-3.5 px-4 text-center font-semibold text-forest">Lead Technician</td>
                  <td className="py-3.5 px-4 text-center font-semibold">Dedicated Property Mgr</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Simulated Subscription Modal */}
      {selectedPlanModal && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedPlanModal(null)}
          title={`Activate ${MAINTENANCE_PLANS.find(p => p.id === selectedPlanModal)?.name}`}
          subtitle="Simulated Checkout & Property Enrollment"
          maxWidth="md"
        >
          <div className="space-y-4">
            <div className="p-4 rounded-brand bg-ivory border border-stone-light text-xs space-y-1.5">
              <div className="flex items-center justify-between font-bold text-charcoal text-sm">
                <span>Selected Package:</span>
                <span>{MAINTENANCE_PLANS.find(p => p.id === selectedPlanModal)?.name}</span>
              </div>
              <div className="flex items-center justify-between text-charcoal-secondary">
                <span>Billing Frequency:</span>
                <span className="capitalize">{billingCycle} (${billingCycle === 'annual' ? MAINTENANCE_PLANS.find(p => p.id === selectedPlanModal)?.annualPrice : MAINTENANCE_PLANS.find(p => p.id === selectedPlanModal)?.monthlyPrice})</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                Select Enrolled California Property:
              </label>
              <select
                value={selectedPropertyId}
                onChange={(e) => setSelectedPropertyId(e.target.value)}
                className="w-full text-xs p-2.5 rounded-brand border border-stone-light bg-white focus:outline-none focus:border-forest"
              >
                {customerProperties.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.nickname} ({p.street}, {p.city})
                  </option>
                ))}
              </select>
            </div>

            <div className="p-3 bg-porcelain rounded-brand border border-stone-light text-[11px] text-charcoal-secondary">
              🔒 <strong>Demo Mode:</strong> No actual credit card charge will occur. Subscribing will immediately link the active maintenance plan to your customer dashboard and administrative subscriptions list.
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedPlanModal(null)}
                className="px-4 py-2 text-xs font-semibold text-charcoal-secondary hover:text-charcoal"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmSubscription}
                className="px-5 py-2.5 rounded-brand text-xs font-bold bg-forest text-porcelain hover:bg-forest-hover shadow-sm"
              >
                Confirm Subscription
              </button>
            </div>
          </div>
        </Modal>
      )}

    </div>
  );
};
