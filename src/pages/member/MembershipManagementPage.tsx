import React, { useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import {
  CreditCard,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  XCircle,
  FileText,
  ShieldCheck,
} from 'lucide-react';

export const MembershipManagementPage: React.FC = () => {
  const {
    currentMember,
    payments,
    config,
    cancelMembership,
    reactivateMembership,
    retryFailedPayment,
  } = useDemo();

  const [showCancelModal, setShowCancelModal] = useState(false);

  const memberPayments = payments.filter((p) => p.memberId === currentMember.id);

  const handleConfirmCancel = () => {
    cancelMembership();
    setShowCancelModal(false);
  };

  return (
    <div className="space-y-8">
      {/* Title */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm">
        <span className="text-xs uppercase tracking-widest font-semibold text-[#747E68]">
          Subscription &amp; Billing
        </span>
        <h1 className="font-serif text-3xl font-light text-[#243B32] mt-1">
          Membership Management
        </h1>
        <p className="text-xs text-[#747E68]">
          Review your subscription terms, billing history, and membership status.
        </p>
      </div>

      {/* Plan Details & Status */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#EFECE3] gap-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#747E68]">
              Current Subscription
            </span>
            <h2 className="font-serif text-2xl font-normal text-[#243B32]">
              {currentMember.planName}
            </h2>
          </div>
          <div className="text-left sm:text-right">
            <span className="font-serif text-3xl font-medium text-[#243B32]">
              {config.currency}{config.membershipMonthlyPrice}
            </span>
            <span className="text-xs text-[#747E68]"> / month</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs text-[#747E68]">
          <div>
            <span className="block font-semibold text-[#243B32]">Membership Status:</span>
            <span
              className={`inline-block mt-0.5 px-2.5 py-0.5 rounded text-[11px] font-bold uppercase ${
                currentMember.membershipStatus === 'ACTIVE'
                  ? 'bg-emerald-100 text-emerald-800'
                  : currentMember.membershipStatus === 'PAST_DUE'
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              {currentMember.membershipStatus}
            </span>
          </div>
          <div>
            <span className="block font-semibold text-[#243B32]">Start Date:</span>
            <span className="text-[#30332E]">{currentMember.joinDate}</span>
          </div>
          <div>
            <span className="block font-semibold text-[#243B32]">Next Billing Date:</span>
            <span className="text-[#30332E]">{currentMember.nextBillingDate}</span>
          </div>
          <div>
            <span className="block font-semibold text-[#243B32]">Payment State:</span>
            <span
              className={`font-semibold ${
                currentMember.paymentStatus === 'PAID'
                  ? 'text-emerald-700'
                  : 'text-rose-700'
              }`}
            >
              {currentMember.paymentStatus}
            </span>
          </div>
        </div>

        {/* 12.2 Reactivation or Cancellation Controls */}
        <div className="pt-4 border-t border-[#EFECE3] flex flex-wrap items-center justify-between gap-4">
          {currentMember.membershipStatus === 'CANCELLED' ? (
            <div className="flex items-center justify-between w-full p-4 bg-[#F7F5EF] rounded-xl border border-[#D9C9A9]">
              <div>
                <p className="font-serif text-lg font-medium text-[#243B32]">
                  There's always room to come back.
                </p>
                <p className="text-xs text-[#747E68]">
                  Reactivate your membership anytime with one click to restore instant booking privileges.
                </p>
              </div>
              <button
                onClick={() => reactivateMembership()}
                className="px-6 py-2.5 bg-[#243B32] hover:bg-[#30332E] text-white rounded-full text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm"
              >
                Reactivate Membership
              </button>
            </div>
          ) : currentMember.membershipStatus === 'PAST_DUE' ? (
            <div className="flex items-center justify-between w-full p-4 bg-amber-50 rounded-xl border border-amber-200">
              <div>
                <p className="font-serif text-lg font-medium text-amber-950">
                  Payment Past Due
                </p>
                <p className="text-xs text-amber-800">
                  Retry your subscription charge to return your account to Active.
                </p>
              </div>
              <button
                onClick={() => retryFailedPayment()}
                className="px-6 py-2.5 bg-amber-700 hover:bg-amber-800 text-white rounded-full text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm"
              >
                Retry Payment
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowCancelModal(true)}
              className="text-xs text-rose-700 hover:text-rose-900 font-semibold"
            >
              Cancel Membership
            </button>
          )}
        </div>
      </div>

      {/* 12.3 Payment Billing History */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm space-y-4">
        <div>
          <h2 className="font-serif text-2xl font-normal text-[#243B32]">
            Billing &amp; Payment History
          </h2>
          <p className="text-xs text-[#747E68]">
            Simulated demonstration transactions for recurring membership fees.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F7F5EF] text-[#747E68] uppercase text-[10px] tracking-wider font-semibold border-b border-[#EFECE3]">
              <tr>
                <th className="p-3">Date</th>
                <th className="p-3">Description</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Status</th>
                <th className="p-3">Reference</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE3]">
              {memberPayments.map((p) => (
                <tr key={p.id} className="hover:bg-[#F7F5EF]/50">
                  <td className="p-3 font-medium text-[#30332E]">{p.date}</td>
                  <td className="p-3 text-[#747E68]">{p.type}</td>
                  <td className="p-3 font-semibold text-[#243B32]">
                    {config.currency}{p.amount}
                  </td>
                  <td className="p-3">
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
                  <td className="p-3 font-mono text-[11px] text-[#A6B19E]">
                    {p.reference}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 12.1 Cancellation Confirmation Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#243B32]/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-[#F7F5EF] p-6 sm:p-8 rounded-2xl max-w-md w-full border border-[#EFECE3] shadow-2xl space-y-4">
            <h3 className="font-serif text-2xl text-[#243B32]">
              Cancel Your Membership?
            </h3>
            <p className="text-xs text-[#747E68] leading-relaxed">
              Cancelling stops future monthly renewals. In accordance with platform policy, your appointment booking eligibility will be paused immediately, but all scheduled appointments are preserved.
            </p>

            <div className="flex items-center justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={() => setShowCancelModal(false)}
                className="px-4 py-2 text-xs font-semibold text-[#747E68]"
              >
                Keep My Membership
              </button>
              <button
                type="button"
                onClick={handleConfirmCancel}
                className="px-5 py-2.5 bg-rose-700 hover:bg-rose-800 text-white rounded-full text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm"
              >
                Confirm Cancellation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
