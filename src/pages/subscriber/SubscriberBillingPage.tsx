import React from 'react';
import { useStore } from '../../store/useStore';
import { CreditCard, Download, ShieldCheck, CheckCircle2, AlertCircle, Clock } from 'lucide-react';

export const SubscriberBillingPage: React.FC = () => {
  const { transactions, showToast } = useStore();

  const handleDownloadReceipt = (id: string) => {
    showToast(`Simulated PDF receipt ${id} downloaded`, 'info');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-in">
      <div className="space-y-2 border-b border-surface pb-6">
        <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle font-semibold">
          BILLING & PAYMENT HISTORY
        </span>
        <h1 className="font-serif text-2xl sm:text-4xl font-bold text-forest">
          Receipts & Saved Methods
        </h1>
        <p className="text-xs sm:text-sm text-charcoal-muted">
          All financial transactions are strictly simulated demo records.
        </p>
      </div>

      {/* Payment Methods Card */}
      <div className="p-6 rounded-card bg-canvas border border-surface shadow-subtle space-y-4">
        <h3 className="font-serif text-base font-bold text-forest">Saved Demo Payment Methods</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-surface/50 border border-surface flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CreditCard className="w-5 h-5 text-forest" />
              <div>
                <span className="text-xs font-semibold text-charcoal block">Mastercard ending in 4022</span>
                <span className="text-[10px] text-charcoal-subtle">Default · Expires 08/28</span>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-100 text-emerald-800 font-semibold">
              Primary
            </span>
          </div>

          <div className="p-4 rounded-xl bg-surface/50 border border-surface flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CreditCard className="w-5 h-5 text-charcoal-subtle" />
              <div>
                <span className="text-xs font-semibold text-charcoal block">Visa ending in 9999</span>
                <span className="text-[10px] text-clay">Scenario F Testing Card</span>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] bg-clay-subtle text-clay-dark font-semibold">
              Test Decline
            </span>
          </div>
        </div>
      </div>

      {/* Transaction History Ledger */}
      <div className="space-y-4">
        <h3 className="font-serif text-base font-bold text-forest">Transaction History</h3>
        <div className="bg-canvas rounded-card border border-surface overflow-hidden shadow-subtle">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-surface/50 border-b border-surface text-charcoal-subtle font-editorial uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="p-3.5">Transaction ID</th>
                  <th className="p-3.5">Date</th>
                  <th className="p-3.5">Description</th>
                  <th className="p-3.5">Amount</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5 text-right">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface/60">
                {transactions.map((txn) => {
                  const statusColors = {
                    successful: 'bg-emerald-100 text-emerald-900',
                    failed: 'bg-clay-subtle text-clay-dark',
                    refunded: 'bg-amber-100 text-amber-900',
                    disputed: 'bg-purple-100 text-purple-900',
                    pending: 'bg-surface text-charcoal-muted',
                  };

                  return (
                    <tr key={txn.id} className="hover:bg-surface/30 transition-colors">
                      <td className="p-3.5 font-mono text-[11px] font-semibold text-forest">
                        {txn.id}
                      </td>
                      <td className="p-3.5 text-charcoal-subtle">{txn.date}</td>
                      <td className="p-3.5 font-medium text-charcoal">{txn.description}</td>
                      <td className="p-3.5 font-serif font-bold text-forest">
                        ${txn.grossAmount.toFixed(2)}
                      </td>
                      <td className="p-3.5">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
                            statusColors[txn.status] || 'bg-surface'
                          }`}
                        >
                          {txn.status}
                        </span>
                      </td>
                      <td className="p-3.5 text-right">
                        <button
                          onClick={() => handleDownloadReceipt(txn.id)}
                          className="p-1 rounded text-charcoal-muted hover:text-forest transition-colors"
                          title="Download Receipt"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
