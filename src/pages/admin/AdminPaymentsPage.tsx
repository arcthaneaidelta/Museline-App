import React, { useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import { CreditCard, Search, Filter } from 'lucide-react';

export const AdminPaymentsPage: React.FC = () => {
  const { payments, config } = useDemo();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const filteredPayments = payments.filter((p) => {
    const matchesSearch =
      searchTerm === '' ||
      p.memberName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.reference.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'ALL' || p.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm">
        <span className="text-xs uppercase tracking-widest font-semibold text-[#747E68]">
          Financial Audit
        </span>
        <h1 className="font-serif text-3xl font-light text-[#243B32] mt-1">
          Payment Activity &amp; Invoices
        </h1>
        <p className="text-xs text-[#747E68]">
          Simulated billing transaction records representing Stripe subscriptions and webhook synchronizations.
        </p>
      </div>

      <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#EFECE3] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-[#747E68] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search member, reference, or txn ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#F7F5EF] rounded-xl text-xs text-[#30332E] border border-[#EFECE3] focus:outline-none focus:border-[#243B32]"
          />
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-[#747E68]" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-[#F7F5EF] rounded-xl text-xs text-[#30332E] border border-[#EFECE3] focus:outline-none focus:border-[#243B32]"
          >
            <option value="ALL">All Payment Statuses</option>
            <option value="PAID">PAID</option>
            <option value="FAILED">FAILED</option>
            <option value="PENDING">PENDING</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#EFECE3] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F7F5EF] text-[#747E68] uppercase text-[10px] tracking-wider font-semibold border-b border-[#EFECE3]">
              <tr>
                <th className="p-4">Txn ID</th>
                <th className="p-4">Subscriber</th>
                <th className="p-4">Date</th>
                <th className="p-4">Type</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Status</th>
                <th className="p-4">Gateway Reference</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE3]">
              {filteredPayments.map((p) => (
                <tr key={p.id} className="hover:bg-[#F7F5EF]/60 transition-colors">
                  <td className="p-4 font-mono font-medium text-[#243B32]">{p.id}</td>
                  <td className="p-4 font-semibold text-[#30332E]">{p.memberName}</td>
                  <td className="p-4 text-[#747E68]">{p.date}</td>
                  <td className="p-4 text-[#30332E]">{p.type}</td>
                  <td className="p-4 font-serif text-base font-medium text-[#243B32]">
                    {config.currency}{p.amount}
                  </td>
                  <td className="p-4">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        p.status === 'PAID'
                          ? 'bg-emerald-100 text-emerald-800'
                          : p.status === 'FAILED'
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td className="p-4 font-mono text-[11px] text-[#A6B19E]">{p.reference}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
