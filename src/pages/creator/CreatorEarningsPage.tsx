import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import {
  DollarSign,
  CreditCard,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  Building,
  ShieldCheck,
  X,
} from 'lucide-react';

export const CreatorEarningsPage: React.FC = () => {
  const { creators, payouts, requestPayout } = useStore();
  const [isPayoutModalOpen, setIsPayoutModalOpen] = useState(false);
  const [payoutAmount, setPayoutAmount] = useState('2000.00');
  const [selectedMethod, setSelectedMethod] = useState('wire_bcp');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const sofia = creators.find((c) => c.id === 'creator_sofia') || creators[0];
  const sofiaPayouts = payouts.filter((p) => p.creatorId === 'creator_sofia');

  const handleConfirmPayout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    const amount = parseFloat(payoutAmount);

    setTimeout(() => {
      setIsSubmitting(false);
      const res = requestPayout(amount, 'Direct Wire · Millennium BCP (•• 4910)');
      if (res.success) {
        setIsPayoutModalOpen(false);
      } else {
        setErrorMsg(res.error || 'Payout request failed');
      }
    }, 700);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-surface pb-6">
        <div>
          <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle font-semibold">
            FINANCIAL LEDGER · SCENARIO C
          </span>
          <h1 className="font-serif text-2xl sm:text-4xl font-bold text-forest">
            Earnings & Domestic Payouts
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-muted mt-1">
            Track net creator distributions, pending wire batches, and platform settlements.
          </p>
        </div>

        <button
          onClick={() => {
            setPayoutAmount(Math.min(2000, sofia.stats.availableBalance).toFixed(2));
            setIsPayoutModalOpen(true);
          }}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-btn bg-forest hover:bg-forest-light text-canvas text-xs font-semibold shadow-subtle transition-all editorial-btn"
        >
          <DollarSign className="w-4 h-4 text-champagne" />
          <span>Request Payout Disbursement</span>
        </button>
      </div>

      {/* Balance Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-6 rounded-card bg-canvas border border-surface shadow-subtle space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-editorial text-[10px] uppercase tracking-wider text-charcoal-subtle font-semibold">
              Available For Withdrawal
            </span>
            <DollarSign className="w-4 h-4 text-forest" />
          </div>
          <div className="font-serif text-3xl font-bold text-forest">
            ${sofia.stats.availableBalance.toFixed(2)}
          </div>
          <span className="text-[11px] text-emerald-800 font-medium block">
            Cleared for immediate distribution
          </span>
        </div>

        <div className="p-6 rounded-card bg-canvas border border-surface shadow-subtle space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-editorial text-[10px] uppercase tracking-wider text-charcoal-subtle font-semibold">
              Pending Admin Review
            </span>
            <Clock className="w-4 h-4 text-champagne-dark" />
          </div>
          <div className="font-serif text-3xl font-bold text-forest">
            ${sofia.stats.pendingPayout.toFixed(2)}
          </div>
          <span className="text-[11px] text-charcoal-subtle block">
            Queued in operator compliance ledger
          </span>
        </div>

        <div className="p-6 rounded-card bg-canvas border border-surface shadow-subtle space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-editorial text-[10px] uppercase tracking-wider text-charcoal-subtle font-semibold">
              Total Lifetime Disbursed
            </span>
            <CheckCircle2 className="w-4 h-4 text-forest" />
          </div>
          <div className="font-serif text-3xl font-bold text-forest">
            ${sofia.stats.lifetimeEarnings.toLocaleString()}
          </div>
          <span className="text-[11px] text-charcoal-subtle block">
            Net after 15% platform fee
          </span>
        </div>
      </div>

      {/* Payout Method Account Overview */}
      <div className="p-6 rounded-card bg-canvas border border-surface shadow-subtle space-y-4">
        <h3 className="font-serif text-base font-bold text-forest">Settlement Banking Account</h3>
        <div className="p-4 rounded-xl bg-surface/50 border border-surface flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Building className="w-6 h-6 text-forest shrink-0" />
            <div>
              <span className="text-xs font-semibold text-charcoal block">
                Millennium BCP · Direct SEPA/Swift Wire
              </span>
              <span className="text-[11px] text-charcoal-subtle">
                Account ending in •• 4910 · Verified Entity: Sofia Bennett Studio Lda
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-900 border border-emerald-200">
              Identity Verified
            </span>
          </div>
        </div>
      </div>

      {/* Payout History Ledger */}
      <div className="space-y-4">
        <h3 className="font-serif text-base font-bold text-forest">Payout History & Requests</h3>
        <div className="bg-canvas rounded-card border border-surface overflow-hidden shadow-subtle">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-surface/50 border-b border-surface text-charcoal-subtle font-editorial uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="p-3.5">Payout ID</th>
                  <th className="p-3.5">Requested Date</th>
                  <th className="p-3.5">Amount</th>
                  <th className="p-3.5">Method</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface/60">
                {sofiaPayouts.map((po) => {
                  const statusColors = {
                    completed: 'bg-emerald-100 text-emerald-900',
                    approved: 'bg-forest text-champagne',
                    pending: 'bg-amber-100 text-amber-900',
                    on_hold: 'bg-clay-subtle text-clay-dark',
                    rejected: 'bg-clay-subtle text-clay-dark',
                    processing: 'bg-blue-100 text-blue-900',
                  };

                  return (
                    <tr key={po.id} className="hover:bg-surface/30 transition-colors">
                      <td className="p-3.5 font-mono text-[11px] font-semibold text-forest">
                        {po.id}
                      </td>
                      <td className="p-3.5 text-charcoal-subtle">{po.requestedAt}</td>
                      <td className="p-3.5 font-serif font-bold text-forest">
                        ${po.amount.toFixed(2)}
                      </td>
                      <td className="p-3.5 text-charcoal">{po.payoutMethod}</td>
                      <td className="p-3.5">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
                            statusColors[po.status] || 'bg-surface'
                          }`}
                        >
                          {po.status}
                        </span>
                      </td>
                      <td className="p-3.5 text-[11px] text-charcoal-subtle">{po.notes || '—'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Scenario C Request Payout Modal */}
      {isPayoutModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/70 backdrop-blur-sm animate-fade-in">
          <div
            className="w-full max-w-md bg-canvas rounded-card border border-surface shadow-modal overflow-hidden animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-surface flex items-center justify-between bg-surface/40">
              <span className="font-editorial text-xs uppercase tracking-widest text-forest font-bold flex items-center gap-1.5">
                <DollarSign className="w-4 h-4 text-champagne" />
                <span>Request Payout Disbursement</span>
              </span>
              <button
                onClick={() => setIsPayoutModalOpen(false)}
                className="text-charcoal-subtle hover:text-charcoal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleConfirmPayout} className="p-6 space-y-4">
              <div className="p-3.5 rounded-xl bg-surface/50 border border-surface text-xs space-y-1">
                <span className="text-charcoal-subtle block">Current Available Balance</span>
                <strong className="text-lg font-serif text-forest">
                  ${sofia.stats.availableBalance.toFixed(2)} USD
                </strong>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-charcoal-muted font-editorial uppercase tracking-wider block mb-1">
                  Disbursement Amount (USD)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-subtle font-serif font-bold">
                    $
                  </span>
                  <input
                    type="number"
                    step="0.01"
                    min="10"
                    max={sofia.stats.availableBalance}
                    value={payoutAmount}
                    onChange={(e) => setPayoutAmount(e.target.value)}
                    required
                    className="w-full pl-7 pr-4 py-2.5 rounded-input bg-surface border border-surface text-xs text-charcoal font-semibold focus:outline-none focus:border-forest"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-charcoal-muted font-editorial uppercase tracking-wider block mb-1">
                  Destination Settlement Account
                </label>
                <div className="p-3 rounded-btn border border-surface bg-surface/40 text-xs">
                  <span className="font-semibold block text-charcoal">
                    Millennium BCP Wire (•• 4910)
                  </span>
                  <span className="text-[10px] text-charcoal-subtle">
                    Standard SEPA settlement timeline: 1–2 banking days
                  </span>
                </div>
              </div>

              {errorMsg && (
                <div className="p-3 rounded-xl bg-clay-subtle border border-clay/30 text-xs text-clay-dark flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsPayoutModalOpen(false)}
                  className="px-4 py-2 rounded-btn border border-surface text-xs font-semibold text-charcoal hover:bg-surface"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2 rounded-btn bg-forest hover:bg-forest-light text-canvas text-xs font-semibold transition-all editorial-btn"
                >
                  {isSubmitting ? 'Submitting Request...' : 'Confirm Request'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
