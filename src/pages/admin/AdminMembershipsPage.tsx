import React from 'react';
import { useDemo } from '../../context/DemoContext';
import { MembershipStatus } from '../../types';
import { CreditCard, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';

export const AdminMembershipsPage: React.FC = () => {
  const { members, updateMemberStatus, config } = useDemo();

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm">
        <span className="text-xs uppercase tracking-widest font-semibold text-[#747E68]">
          Subscription Ledger
        </span>
        <h1 className="font-serif text-3xl font-light text-[#243B32] mt-1">
          Membership Status Control
        </h1>
        <p className="text-xs text-[#747E68]">
          Directly simulate recurring membership state changes. Status updates immediately reflect on the member portal.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-[#EFECE3] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F7F5EF] text-[#747E68] uppercase text-[10px] tracking-wider font-semibold border-b border-[#EFECE3]">
              <tr>
                <th className="p-4">Member Name</th>
                <th className="p-4">Plan &amp; Rate</th>
                <th className="p-4">Current Status</th>
                <th className="p-4">Payment State</th>
                <th className="p-4">Next Renewal</th>
                <th className="p-4 text-right">Quick Status Simulation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE3]">
              {members.map((m) => (
                <tr key={m.id} className="hover:bg-[#F7F5EF]/60 transition-colors">
                  <td className="p-4">
                    <p className="font-semibold text-xs text-[#243B32]">
                      {m.firstName} {m.lastName}
                    </p>
                    <span className="font-mono text-[10px] text-[#A6B19E]">{m.id}</span>
                  </td>
                  <td className="p-4">
                    <p className="font-medium text-[#30332E]">{m.planName}</p>
                    <p className="text-[10px] text-[#747E68]">{config.currency}{m.monthlyPrice}/mo</p>
                  </td>
                  <td className="p-4">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        m.membershipStatus === 'ACTIVE'
                          ? 'bg-emerald-100 text-emerald-800'
                          : m.membershipStatus === 'PAST_DUE'
                          ? 'bg-amber-100 text-amber-800'
                          : m.membershipStatus === 'CANCELLED'
                          ? 'bg-gray-100 text-gray-700'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {m.membershipStatus}
                    </span>
                  </td>
                  <td className="p-4 font-semibold">
                    <span className={m.paymentStatus === 'PAID' ? 'text-emerald-700' : 'text-rose-700'}>
                      {m.paymentStatus}
                    </span>
                  </td>
                  <td className="p-4 text-[#747E68]">{m.nextBillingDate}</td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end space-x-1">
                      <button
                        onClick={() => updateMemberStatus(m.id, 'ACTIVE')}
                        className="px-2 py-1 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 rounded text-[10px] font-bold uppercase"
                        title="Set to Active"
                      >
                        Active
                      </button>
                      <button
                        onClick={() => updateMemberStatus(m.id, 'PAST_DUE')}
                        className="px-2 py-1 bg-amber-50 text-amber-800 hover:bg-amber-100 rounded text-[10px] font-bold uppercase"
                        title="Set to Past Due"
                      >
                        Past Due
                      </button>
                      <button
                        onClick={() => updateMemberStatus(m.id, 'CANCELLED')}
                        className="px-2 py-1 bg-gray-100 text-gray-800 hover:bg-gray-200 rounded text-[10px] font-bold uppercase"
                        title="Set to Cancelled"
                      >
                        Cancel
                      </button>
                    </div>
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
