import React from 'react';
import { useStore } from '../../store/useStore';
import { ShieldCheck, Calendar, DollarSign, Building } from 'lucide-react';

export const AdminSubscriptions: React.FC = () => {
  const { subscriptions, customers, properties } = useStore();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-stone-light">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
            Property Maintenance Subscriptions
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-secondary mt-0.5">
            Recurring California care agreements, billing cadences, and enrolled property coverage.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-brand-xl border border-stone-light shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-porcelain border-b border-stone-light text-charcoal-secondary font-semibold">
                <th className="py-3 px-4">Sub ID</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Plan Name</th>
                <th className="py-3 px-4">Cycle</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Next Renewal</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-light/60 text-charcoal">
              {subscriptions.map((sub) => {
                const cust = customers.find((c) => c.id === sub.customerId);
                const prop = properties.find((p) => p.id === sub.propertyId);

                return (
                  <tr key={sub.id} className="hover:bg-ivory/40 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-forest">{sub.id}</td>
                    <td className="py-3.5 px-4 font-medium">
                      <div>{cust?.firstName} {cust?.lastName}</div>
                      <div className="text-[11px] text-charcoal-muted">{prop?.nickname}</div>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-charcoal">{sub.planName}</td>
                    <td className="py-3.5 px-4 uppercase text-[11px] text-charcoal-secondary">{sub.billingCycle}</td>
                    <td className="py-3.5 px-4 font-serif font-bold text-sm">${sub.amount}</td>
                    <td className="py-3.5 px-4 text-charcoal-secondary">{sub.nextBillingDate}</td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        sub.status === 'Active'
                          ? 'bg-sage-light text-forest'
                          : sub.status === 'Cancelled'
                          ? 'bg-status-error/15 text-status-error'
                          : 'bg-sand text-charcoal'
                      }`}>
                        {sub.status}
                      </span>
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
