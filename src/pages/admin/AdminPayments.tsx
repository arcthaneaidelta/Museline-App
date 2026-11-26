import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { CreditCard, Search, DollarSign } from 'lucide-react';

export const AdminPayments: React.FC = () => {
  const { payments, customers, updatePaymentStatus } = useStore();
  const [search, setSearch] = useState('');

  const filteredPayments = payments.filter((p) => {
    const cust = customers.find((c) => c.id === p.customerId);
    const text = `${p.id} ${p.invoiceNumber} ${p.description} ${cust?.firstName} ${cust?.lastName}`.toLowerCase();
    return text.includes(search.toLowerCase());
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-stone-light">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
            Payments & Financial Ledger
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-secondary mt-0.5">
            Simulated client transactions, invoice records, and payment status tracking.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-brand-xl border border-stone-light shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-porcelain border-b border-stone-light text-charcoal-secondary font-semibold">
                <th className="py-3 px-4">Transaction ID</th>
                <th className="py-3 px-4">Invoice #</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Description</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Method</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-light/60 text-charcoal">
              {filteredPayments.map((pmt) => {
                const cust = customers.find((c) => c.id === pmt.customerId);

                return (
                  <tr key={pmt.id} className="hover:bg-ivory/40 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-forest">{pmt.id}</td>
                    <td className="py-3.5 px-4 text-charcoal-secondary">{pmt.invoiceNumber}</td>
                    <td className="py-3.5 px-4 font-medium">{cust?.firstName} {cust?.lastName}</td>
                    <td className="py-3.5 px-4 max-w-xs truncate">{pmt.description}</td>
                    <td className="py-3.5 px-4 font-serif font-bold text-sm">${pmt.amount.toFixed(2)}</td>
                    <td className="py-3.5 px-4 text-charcoal-secondary">{pmt.paymentMethod}</td>
                    <td className="py-3.5 px-4 text-charcoal-secondary">{pmt.date}</td>
                    <td className="py-3.5 px-4">
                      <select
                        value={pmt.status}
                        onChange={(e) => updatePaymentStatus(pmt.id, e.target.value as any)}
                        className="p-1 rounded text-[11px] font-bold border border-stone-light bg-porcelain"
                      >
                        <option value="Paid">Paid</option>
                        <option value="Pending">Pending</option>
                        <option value="Refunded">Refunded</option>
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
