import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { AlertTriangle, ShieldAlert, CheckCircle2, DollarSign, Scale } from 'lucide-react';

export const AdminReportsPage: React.FC = () => {
  const { transactions, showToast } = useStore();
  const [activeTab, setActiveTab] = useState<'disputes' | 'standards'>('disputes');

  const disputes = transactions.filter((t) => t.status === 'disputed' || t.status === 'refunded');

  const handleResolveDispute = (id: string) => {
    showToast(`Dispute case ${id} resolved and settlement confirmed in ledger`, 'success');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-surface pb-6">
        <div>
          <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle font-semibold">
            CHARGEBACKS & PAYMENT DISPUTES
          </span>
          <h1 className="font-serif text-2xl sm:text-4xl font-bold text-forest">
            Reports & Payment Disputes
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-muted mt-1">
            Manage subscriber card network disputes, duplicate payment inquiries, and refund arbitrations.
          </p>
        </div>
      </div>

      <div className="bg-canvas rounded-card border border-surface overflow-hidden shadow-subtle space-y-4 p-6">
        <h3 className="font-serif text-lg font-bold text-forest">Active Payment Dispute Cases</h3>
        
        <div className="space-y-3">
          {disputes.map((d) => (
            <div
              key={d.id}
              className="p-4 rounded-xl bg-surface/40 border border-surface flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-semibold text-forest">{d.id}</span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase bg-purple-100 text-purple-900">
                    {d.status}
                  </span>
                </div>
                <p className="font-semibold text-charcoal mt-1">{d.description}</p>
                <span className="text-[10px] text-charcoal-subtle block">
                  Customer: {d.subscriberName} · Creator: {d.creatorName} · {d.paymentMethod}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <span className="font-serif font-bold text-base text-forest">
                  ${d.grossAmount.toFixed(2)}
                </span>
                <button
                  onClick={() => handleResolveDispute(d.id)}
                  className="px-3.5 py-1.5 rounded-btn bg-forest hover:bg-forest-light text-canvas text-xs font-semibold"
                >
                  Resolve Case
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
