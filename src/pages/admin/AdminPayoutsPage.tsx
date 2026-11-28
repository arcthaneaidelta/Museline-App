import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { CreditCard, CheckCircle2, Clock, AlertCircle, X, ShieldCheck, DollarSign } from 'lucide-react';
import { PayoutRecord } from '../../types';

export const AdminPayoutsPage: React.FC = () => {
  const { payouts, updatePayoutStatus } = useStore();
  const [selectedPayout, setSelectedPayout] = useState<PayoutRecord | null>(null);
  const [decisionNotes, setDecisionNotes] = useState('');

  const handleAction = (status: 'approved' | 'completed' | 'on_hold' | 'rejected') => {
    if (!selectedPayout) return;
    updatePayoutStatus(selectedPayout.id, status, decisionNotes || `Payout status updated to ${status}`);
    setSelectedPayout(null);
    setDecisionNotes('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-surface pb-6">
        <div>
          <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle font-semibold">
            TREASURY DISBURSEMENT LEDGER · SCENARIO C
          </span>
          <h1 className="font-serif text-2xl sm:text-4xl font-bold text-forest">
            Creator Payout Approvals
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-muted mt-1">
            Review and clear bi-weekly bank wire settlements and SEPA creator distributions.
          </p>
        </div>
      </div>

      <div className="bg-canvas rounded-card border border-surface overflow-hidden shadow-subtle">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-surface/50 border-b border-surface text-charcoal-subtle font-editorial uppercase text-[10px] tracking-wider">
              <tr>
                <th className="p-3.5">Payout ID</th>
                <th className="p-3.5">Creator</th>
                <th className="p-3.5">Amount</th>
                <th className="p-3.5">Method</th>
                <th className="p-3.5">Requested Date</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface/60">
              {payouts.map((po) => {
                const statusColors = {
                  completed: 'bg-emerald-100 text-emerald-900',
                  approved: 'bg-forest text-champagne font-bold',
                  pending: 'bg-amber-100 text-amber-900 font-bold',
                  on_hold: 'bg-clay-subtle text-clay-dark',
                  rejected: 'bg-clay-subtle text-clay-dark',
                  processing: 'bg-blue-100 text-blue-900',
                };

                return (
                  <tr key={po.id} className="hover:bg-surface/30 transition-colors">
                    <td className="p-3.5 font-mono text-[11px] font-semibold text-forest">
                      {po.id}
                    </td>
                    <td className="p-3.5 font-semibold text-charcoal">{po.creatorName}</td>
                    <td className="p-3.5 font-serif font-bold text-forest">
                      ${po.amount.toFixed(2)}
                    </td>
                    <td className="p-3.5 text-charcoal-muted">{po.payoutMethod}</td>
                    <td className="p-3.5 text-charcoal-subtle">{po.requestedAt}</td>
                    <td className="p-3.5">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
                          statusColors[po.status] || 'bg-surface'
                        }`}
                      >
                        {po.status}
                      </span>
                    </td>
                    <td className="p-3.5 text-right">
                      {po.status === 'pending' || po.status === 'on_hold' ? (
                        <button
                          onClick={() => setSelectedPayout(po)}
                          className="px-3 py-1 rounded-btn bg-forest hover:bg-forest-light text-canvas text-[11px] font-semibold transition-colors"
                        >
                          Review Payout
                        </button>
                      ) : (
                        <span className="text-[10px] text-charcoal-subtle">Completed</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Scenario C Review Payout Modal */}
      {selectedPayout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/70 backdrop-blur-sm animate-fade-in">
          <div
            className="w-full max-w-md bg-canvas rounded-card border border-surface shadow-modal overflow-hidden animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-surface flex items-center justify-between bg-surface/40">
              <span className="font-editorial text-xs uppercase tracking-widest text-forest font-bold flex items-center gap-1.5">
                <DollarSign className="w-4 h-4 text-champagne" />
                <span>Treasury Disbursement Authorization</span>
              </span>
              <button
                onClick={() => setSelectedPayout(null)}
                className="text-charcoal-subtle hover:text-charcoal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div className="p-4 rounded-xl bg-surface/50 border border-surface space-y-2">
                <div className="flex justify-between">
                  <span className="text-charcoal-subtle">Creator</span>
                  <strong className="text-forest">{selectedPayout.creatorName}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-charcoal-subtle">Disbursement Amount</span>
                  <strong className="text-forest text-base font-serif">
                    ${selectedPayout.amount.toFixed(2)} USD
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-charcoal-subtle">Routing Method</span>
                  <span className="text-charcoal">{selectedPayout.payoutMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-charcoal-subtle">Requested Timestamp</span>
                  <span className="text-charcoal">{selectedPayout.requestedAt}</span>
                </div>
              </div>

              <div>
                <label className="font-editorial text-[10px] uppercase tracking-wider text-charcoal-subtle font-semibold block mb-1">
                  Operator Authorization Note (Optional)
                </label>
                <input
                  type="text"
                  value={decisionNotes}
                  onChange={(e) => setDecisionNotes(e.target.value)}
                  placeholder="e.g. Cleared for domestic wire release"
                  className="w-full p-2.5 rounded-input bg-surface border border-surface text-xs text-charcoal focus:outline-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => handleAction('on_hold')}
                  className="px-3 py-2 rounded-btn border border-clay/30 text-clay hover:bg-clay-subtle text-xs font-semibold"
                >
                  Put on Hold
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleAction('rejected')}
                    className="px-3 py-2 rounded-btn border border-surface text-xs font-semibold text-charcoal hover:bg-surface"
                  >
                    Reject
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAction('approved')}
                    className="px-4 py-2 rounded-btn bg-forest hover:bg-forest-light text-canvas text-xs font-semibold flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-champagne" />
                    <span>Approve Disbursement</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
