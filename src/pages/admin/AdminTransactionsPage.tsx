import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { DollarSign, Search, Download } from 'lucide-react';

export const AdminTransactionsPage: React.FC = () => {
  const { transactions, showToast } = useStore();
  const [filterStatus, setFilterStatus] = useState('all');

  const filtered = transactions.filter((t) => {
    if (filterStatus === 'all') return true;
    return t.status === filterStatus;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-surface pb-6">
        <div>
          <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle font-semibold">
            GLOBAL TRANSACTION LEDGER
          </span>
          <h1 className="font-serif text-2xl sm:text-4xl font-bold text-forest">
            Financial Transaction Oversight
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-muted mt-1">
            Double-entry settlement ledger tracking subscriber purchases, 15% platform take, and 85% creator shares.
          </p>
        </div>

        <button
          onClick={() => showToast('Simulated CSV export ready', 'info')}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-btn bg-surface hover:bg-surface/80 text-xs font-semibold text-charcoal border border-surface"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Ledger CSV</span>
        </button>
      </div>

      <div className="bg-canvas rounded-card border border-surface overflow-hidden shadow-subtle">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-surface/50 border-b border-surface text-charcoal-subtle font-editorial uppercase text-[10px] tracking-wider">
              <tr>
                <th className="p-3.5">Txn ID</th>
                <th className="p-3.5">Date</th>
                <th className="p-3.5">Customer / Subscriber</th>
                <th className="p-3.5">Creator</th>
                <th className="p-3.5">Gross</th>
                <th className="p-3.5">Fee (15%)</th>
                <th className="p-3.5">Net Share (85%)</th>
                <th className="p-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface/60">
              {filtered.map((t) => (
                <tr key={t.id} className="hover:bg-surface/30 transition-colors">
                  <td className="p-3.5 font-mono text-[11px] font-semibold text-forest">{t.id}</td>
                  <td className="p-3.5 text-charcoal-subtle">{t.date}</td>
                  <td className="p-3.5 font-semibold text-charcoal">{t.subscriberName}</td>
                  <td className="p-3.5 text-charcoal">{t.creatorName}</td>
                  <td className="p-3.5 font-serif font-bold text-forest">${t.grossAmount.toFixed(2)}</td>
                  <td className="p-3.5 text-charcoal-muted">${t.platformFee.toFixed(2)}</td>
                  <td className="p-3.5 font-semibold text-emerald-800">${t.creatorShare.toFixed(2)}</td>
                  <td className="p-3.5">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-surface text-charcoal">
                      {t.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
