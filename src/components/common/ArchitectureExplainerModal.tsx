import React from 'react';
import { X, Layers, CreditCard, ShieldAlert, Calendar, ArrowRight, RefreshCw, Bell, Database } from 'lucide-react';

interface ArchitectureExplainerModalProps {
  onClose: () => void;
}

export const ArchitectureExplainerModal: React.FC<ArchitectureExplainerModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#243B32]/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#F7F5EF] max-w-4xl w-full rounded-2xl shadow-2xl border border-[#EFECE3] overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 bg-[#243B32] text-[#F7F5EF] flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-2 text-[#D9C9A9] text-xs font-semibold uppercase tracking-[0.2em]">
              <Layers className="w-4 h-4" />
              <span>Section 22 Specification</span>
            </div>
            <h3 className="font-serif text-2xl font-light text-white mt-1">
              Production Architecture &amp; Ecosystem Explainer
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#A6B19E] hover:text-white rounded-full hover:bg-white/10 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 text-[#30332E]">
          {/* Executive Overview */}
          <div className="bg-white p-5 rounded-xl border border-[#EFECE3] space-y-2">
            <h4 className="font-serif text-lg font-medium text-[#243B32]">
              How the Live Ecosystem Operates in Production
            </h4>
            <p className="text-sm text-[#747E68] leading-relaxed">
              While this prototype demonstrates the complete end-to-end user and administrative experience with interconnected simulated frontend state, the live commercial deployment integrates established industry platforms into a unified membership club.
            </p>
          </div>

          {/* Architecture Blocks Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* 1. Website */}
            <div className="p-4 bg-white rounded-xl border border-[#EFECE3] space-y-2">
              <div className="flex items-center space-x-2 text-[#243B32]">
                <Layers className="w-5 h-5 text-[#C8A995]" />
                <h5 className="font-semibold text-sm">1. Membership Experience &amp; Portal</h5>
              </div>
              <p className="text-xs text-[#747E68] leading-relaxed">
                The public website provides editorial brand storytelling, membership registration, transparent provider showcase, and a dedicated member portal for managing appointments and billing.
              </p>
            </div>

            {/* 2. Stripe */}
            <div className="p-4 bg-white rounded-xl border border-[#EFECE3] space-y-2">
              <div className="flex items-center space-x-2 text-[#243B32]">
                <CreditCard className="w-5 h-5 text-[#C8A995]" />
                <h5 className="font-semibold text-sm">2. Recurring Payments (Stripe Billing)</h5>
              </div>
              <p className="text-xs text-[#747E68] leading-relaxed">
                A subscription platform such as Stripe manages recurring £45/month billing, automated dunning, customer payment methods, invoices, and webhook event streaming for payment success/failure.
              </p>
            </div>

            {/* 3. Membership Eligibility */}
            <div className="p-4 bg-white rounded-xl border border-[#EFECE3] space-y-2">
              <div className="flex items-center space-x-2 text-[#243B32]">
                <Database className="w-5 h-5 text-[#C8A995]" />
                <h5 className="font-semibold text-sm">3. Central Membership Authoritative Record</h5>
              </div>
              <p className="text-xs text-[#747E68] leading-relaxed">
                Maintains the authoritative subscription state (<span className="font-mono text-emerald-700">ACTIVE</span>, <span className="font-mono text-amber-700">PAST_DUE</span>, <span className="font-mono text-gray-700">CANCELLED</span>). Enforces business eligibility server-side before any booking slot can be reserved.
              </p>
            </div>

            {/* 4. Booking Platform */}
            <div className="p-4 bg-white rounded-xl border border-[#EFECE3] space-y-2">
              <div className="flex items-center space-x-2 text-[#243B32]">
                <Calendar className="w-5 h-5 text-[#C8A995]" />
                <h5 className="font-semibold text-sm">4. Independent Provider Booking System</h5>
              </div>
              <p className="text-xs text-[#747E68] leading-relaxed">
                A multi-provider scheduling platform (such as Setmore or tailored calendar APIs) maintains independent calendars, working hours, and physical studio slots for each practitioner.
              </p>
            </div>

            {/* 5. Integration Layer */}
            <div className="p-4 bg-white rounded-xl border border-[#EFECE3] space-y-2">
              <div className="flex items-center space-x-2 text-[#243B32]">
                <RefreshCw className="w-5 h-5 text-[#C8A995]" />
                <h5 className="font-semibold text-sm">5. Synchronisation &amp; Webhook Engine</h5>
              </div>
              <p className="text-xs text-[#747E68] leading-relaxed">
                Listens to webhook events (e.g. <span className="font-mono text-[11px]">invoice.payment_failed</span>), instantly flips booking eligibility, and updates availability slots without manual admin overhead.
              </p>
            </div>

            {/* 6. Notifications */}
            <div className="p-4 bg-white rounded-xl border border-[#EFECE3] space-y-2">
              <div className="flex items-center space-x-2 text-[#243B32]">
                <Bell className="w-5 h-5 text-[#C8A995]" />
                <h5 className="font-semibold text-sm">6. Automated Notifications Engine</h5>
              </div>
              <p className="text-xs text-[#747E68] leading-relaxed">
                Transactional email and SMS (via SendGrid/Twilio) triggered automatically for appointment confirmations, 24-hour reminders, payment receipts, and payment recovery resolution prompts.
              </p>
            </div>
          </div>

          {/* Critical Client Advisory / Production Logic */}
          <div className="p-5 bg-[#E8DCD5]/50 border-l-4 border-[#C8A995] rounded-r-xl space-y-2">
            <div className="flex items-center space-x-2 text-[#243B32] font-semibold text-sm">
              <ShieldAlert className="w-4 h-4 text-[#C8A995]" />
              <span>Production Verification Note (PRD Section 22 Requirement)</span>
            </div>
            <p className="text-xs text-[#30332E] leading-relaxed italic">
              "A successful production implementation must verify the booking platform's API capabilities, provider account model, webhook support, and ability to enforce member eligibility before confirming an appointment."
            </p>
            <p className="text-xs text-[#747E68] leading-relaxed">
              In production, client-side checks alone are insufficient for security. All appointment scheduling queries validate cryptographic session tokens against the database membership ledger to guarantee that non-paying or lapsed users cannot bypass the booking gate.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-5 bg-[#EFECE3] border-t border-[#EFECE3] flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-[#243B32] hover:bg-[#30332E] text-white rounded-full text-xs uppercase tracking-wider font-medium transition-colors"
          >
            Close Explainer
          </button>
        </div>
      </div>
    </div>
  );
};
