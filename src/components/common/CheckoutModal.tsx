import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { ShieldCheck, CreditCard, Lock, CheckCircle2, AlertCircle, Sparkles, X, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useNavigate } from 'react-router-dom';

export const CheckoutModal: React.FC = () => {
  const { activeCheckoutTier, closeCheckout, subscribeToCreator } = useStore();
  const [selectedMethod, setSelectedMethod] = useState<'card_valid' | 'apple_pay' | 'card_declined'>('card_valid');
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  if (!activeCheckoutTier) return null;

  const { creator, tier } = activeCheckoutTier;

  const handleConfirm = () => {
    setIsProcessing(true);
    setErrorMsg(null);

    const isDecline = selectedMethod === 'card_declined';

    setTimeout(() => {
      setIsProcessing(false);
      const paymentName =
        selectedMethod === 'card_valid'
          ? 'Mastercard •• 4022'
          : selectedMethod === 'apple_pay'
          ? 'Apple Pay'
          : 'Visa •• 9999 (Simulated Failure)';

      const res = subscribeToCreator(creator.id, tier.id, paymentName, isDecline);

      if (res.success) {
        setIsSuccess(true);
        try {
          confetti({
            particleCount: 50,
            spread: 60,
            origin: { y: 0.6 },
            colors: ['#C9AD84', '#263A35', '#B7C4B4'],
          });
        } catch {
          // graceful fallback
        }
      } else {
        setErrorMsg(res.error || 'Payment failed');
      }
    }, 1100);
  };

  const handleFinish = (target: 'profile' | 'feed' | 'message') => {
    closeCheckout();
    if (target === 'profile') {
      navigate(`/creator/${creator.username}`);
    } else if (target === 'feed') {
      navigate('/app/home');
    } else {
      navigate('/app/messages');
    }
  };

  const nextMonth = new Date();
  nextMonth.setMonth(nextMonth.getMonth() + 1);
  const renewalDate = nextMonth.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/70 backdrop-blur-sm animate-fade-in">
      <div
        className="w-full max-w-lg bg-canvas rounded-card border border-surface shadow-modal overflow-hidden animate-fade-in-up relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-surface flex items-center justify-between bg-surface/50">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-forest" />
            <span className="font-editorial text-xs uppercase tracking-widest text-forest font-semibold">
              Secure Membership Checkout
            </span>
          </div>
          <button
            onClick={closeCheckout}
            className="p-1 rounded-full text-charcoal-subtle hover:text-charcoal hover:bg-surface transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {!isSuccess ? (
            <div className="space-y-6">
              {/* Creator & Tier Overview */}
              <div className="flex items-start gap-4 p-4 rounded-xl bg-surface/40 border border-surface">
                <img
                  src={creator.avatar}
                  alt={creator.name}
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-champagne/50 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-editorial uppercase tracking-wider text-charcoal-subtle block">
                    Creator Membership
                  </span>
                  <h3 className="font-serif text-lg text-forest font-bold leading-tight">
                    {creator.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-forest text-canvas">
                      {tier.name} Tier
                    </span>
                    <span className="text-xs text-charcoal-muted">
                      ${tier.price.toFixed(2)} / month
                    </span>
                  </div>
                </div>
              </div>

              {/* Benefits list */}
              <div>
                <span className="text-[11px] font-semibold text-charcoal-muted block mb-2 font-editorial uppercase tracking-wider">
                  Included In This Membership
                </span>
                <ul className="space-y-1.5 text-xs text-charcoal">
                  {tier.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-sage-dark shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Payment Method Selector */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-semibold text-charcoal-muted font-editorial uppercase tracking-wider">
                    Select Simulated Payment Method
                  </span>
                  <span className="text-[10px] text-charcoal-subtle">No real charge</span>
                </div>

                <div className="space-y-2">
                  {/* Valid Demo Card */}
                  <label
                    className={`flex items-center justify-between p-3 rounded-btn border text-xs cursor-pointer transition-colors ${
                      selectedMethod === 'card_valid'
                        ? 'border-forest bg-surface/80 text-forest font-medium'
                        : 'border-surface hover:bg-surface/40 text-charcoal'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payMethod"
                        checked={selectedMethod === 'card_valid'}
                        onChange={() => {
                          setSelectedMethod('card_valid');
                          setErrorMsg(null);
                        }}
                        className="text-forest focus:ring-forest"
                      />
                      <CreditCard className="w-4 h-4 text-charcoal-muted" />
                      <div>
                        <span>Mastercard ending in 4022</span>
                        <span className="block text-[10px] text-charcoal-subtle">
                          Expires 08/28 · Primary Demo Card
                        </span>
                      </div>
                    </div>
                    <span className="text-[10px] text-emerald-800 font-semibold px-2 py-0.5 rounded bg-emerald-100">
                      Standard Success
                    </span>
                  </label>

                  {/* Apple Pay */}
                  <label
                    className={`flex items-center justify-between p-3 rounded-btn border text-xs cursor-pointer transition-colors ${
                      selectedMethod === 'apple_pay'
                        ? 'border-forest bg-surface/80 text-forest font-medium'
                        : 'border-surface hover:bg-surface/40 text-charcoal'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payMethod"
                        checked={selectedMethod === 'apple_pay'}
                        onChange={() => {
                          setSelectedMethod('apple_pay');
                          setErrorMsg(null);
                        }}
                        className="text-forest focus:ring-forest"
                      />
                      <Sparkles className="w-4 h-4 text-champagne" />
                      <div>
                        <span>Apple Pay (Simulated Biometrics)</span>
                        <span className="block text-[10px] text-charcoal-subtle">
                          Device tokenized
                        </span>
                      </div>
                    </div>
                  </label>

                  {/* Simulated Declined Card (for testing Scenario F) */}
                  <label
                    className={`flex items-center justify-between p-3 rounded-btn border text-xs cursor-pointer transition-colors ${
                      selectedMethod === 'card_declined'
                        ? 'border-clay bg-clay-subtle text-clay-dark font-medium'
                        : 'border-surface hover:bg-surface/40 text-charcoal'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payMethod"
                        checked={selectedMethod === 'card_declined'}
                        onChange={() => setSelectedMethod('card_declined')}
                        className="text-clay focus:ring-clay"
                      />
                      <AlertCircle className="w-4 h-4 text-clay" />
                      <div>
                        <span>Visa ending in 9999 (Scenario F Test)</span>
                        <span className="block text-[10px] text-clay">
                          Simulates card issuer decline / recovery flow
                        </span>
                      </div>
                    </div>
                    <span className="text-[10px] text-clay-dark font-semibold px-2 py-0.5 rounded bg-clay/20">
                      Test Decline
                    </span>
                  </label>
                </div>
              </div>

              {/* Error banner if declined */}
              {errorMsg && (
                <div className="p-3.5 rounded-xl bg-clay-subtle border border-clay/30 flex items-start gap-3 text-xs text-charcoal animate-fade-in">
                  <AlertCircle className="w-4 h-4 text-clay shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <span className="font-semibold text-clay-dark block">Payment Unsuccessful</span>
                    <p className="mt-0.5 text-charcoal-muted leading-relaxed">{errorMsg}</p>
                    <button
                      onClick={() => {
                        setSelectedMethod('card_valid');
                        setErrorMsg(null);
                      }}
                      className="mt-2 text-xs font-semibold text-forest underline hover:text-forest-dark flex items-center gap-1"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>Switch to valid Mastercard •• 4022 and retry</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Order breakdown */}
              <div className="pt-3 border-t border-surface space-y-1.5 text-xs text-charcoal-muted">
                <div className="flex justify-between">
                  <span>Monthly membership</span>
                  <span className="font-medium text-charcoal">${tier.price.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated taxes & fees</span>
                  <span>$0.00 (Demonstration)</span>
                </div>
                <div className="flex justify-between font-semibold text-charcoal text-sm pt-2 border-t border-surface">
                  <span>Due Today</span>
                  <span>${tier.price.toFixed(2)} USD</span>
                </div>
                <p className="text-[10px] text-charcoal-subtle pt-1">
                  Next scheduled renewal on {renewalDate}. Cancel anytime from your account settings.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={closeCheckout}
                  disabled={isProcessing}
                  className="flex-1 py-3 rounded-btn border border-surface hover:bg-surface text-charcoal text-xs font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirm}
                  disabled={isProcessing}
                  className="flex-2 py-3 px-6 rounded-btn bg-forest hover:bg-forest-light text-canvas text-xs font-semibold shadow-subtle flex items-center justify-center gap-2 transition-all editorial-btn disabled:opacity-50"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-canvas/30 border-t-canvas rounded-full animate-spin" />
                      <span>Processing Entitlement...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4 text-champagne" />
                      <span>
                        {selectedMethod === 'card_declined'
                          ? 'Trigger Simulated Decline'
                          : `Confirm Membership ($${tier.price.toFixed(2)})`}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : (
            /* Success confirmation screen */
            <div className="text-center py-6 space-y-5 animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center mx-auto text-emerald-700">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <span className="font-editorial text-[10px] uppercase tracking-widest text-emerald-800 font-bold block mb-1">
                  Membership Active
                </span>
                <h3 className="font-serif text-2xl text-forest font-bold">
                  Welcome to {creator.name}'s Circle
                </h3>
                <p className="text-xs text-charcoal-muted mt-2 max-w-sm mx-auto leading-relaxed">
                  Your <strong className="text-charcoal">{tier.name}</strong> membership is confirmed.
                  All restricted posts, high-res scans, and direct messaging channels have been unlocked across your account.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-surface/50 border border-surface text-left text-xs max-w-sm mx-auto space-y-1">
                <div className="flex justify-between">
                  <span className="text-charcoal-subtle">Creator</span>
                  <span className="font-medium text-charcoal">{creator.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-charcoal-subtle">Plan</span>
                  <span className="font-medium text-charcoal">{tier.name} (${tier.price}/mo)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-charcoal-subtle">Next Renewal</span>
                  <span className="font-medium text-charcoal">{renewalDate}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  onClick={() => handleFinish('profile')}
                  className="w-full sm:w-auto py-2.5 px-5 rounded-btn bg-forest hover:bg-forest-light text-canvas text-xs font-semibold transition-colors"
                >
                  View Creator Profile
                </button>
                <button
                  onClick={() => handleFinish('feed')}
                  className="w-full sm:w-auto py-2.5 px-5 rounded-btn border border-forest/20 hover:bg-surface text-forest text-xs font-semibold transition-colors"
                >
                  Open Subscriber Feed
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
