import React, { useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import { ArchitectureExplainerModal } from './ArchitectureExplainerModal';
import {
  Sliders,
  X,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Clock,
  CreditCard,
  Calendar,
  Users,
  Shield,
  HelpCircle,
  BellRing,
  Trash2,
} from 'lucide-react';

export const DemoControlPanel: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showArchModal, setShowArchModal] = useState(false);
  const {
    role,
    setRole,
    currentMember,
    setMembershipStatus,
    simulateFailedPayment,
    simulateSuccessfulPayment,
    retryFailedPayment,
    createSampleAppointment,
    simulateAppointmentReminder,
    cancelSampleAppointment,
    resetBookingSlots,
    resetEntireDemo,
  } = useDemo();

  return (
    <>
      {/* Floating Toggle Button */}
      <div className="fixed bottom-5 right-5 z-40">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center space-x-2 bg-[#243B32] hover:bg-[#30332E] text-[#F7F5EF] px-4 py-2.5 rounded-full shadow-xl border border-[#D9C9A9]/40 text-xs font-medium tracking-wide transition-all transform hover:scale-105 active:scale-95"
          title="Open Demo Control Centre"
        >
          <Sliders className="w-3.5 h-3.5 text-[#D9C9A9]" />
          <span>Demo Controls</span>
          <span className="w-2 h-2 rounded-full bg-[#A6B19E] animate-pulse" />
        </button>
      </div>

      {/* Control Drawer / Modal */}
      {isOpen && (
        <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-96 bg-[#F7F5EF] shadow-2xl border-l border-[#EFECE3] flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-200 text-[#30332E]">
          {/* Header */}
          <div className="p-5 border-b border-[#EFECE3] bg-[#EFECE3]/50 flex items-center justify-between">
            <div>
              <div className="flex items-center space-x-2">
                <Sliders className="w-4 h-4 text-[#243B32]" />
                <h3 className="font-serif text-lg font-medium text-[#243B32]">
                  Interactive Demo Control Centre
                </h3>
              </div>
              <p className="text-[11px] text-[#747E68] mt-0.5">
                Simulate real business scenarios & state transitions
              </p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 text-[#747E68] hover:text-[#243B32] rounded-md transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Controls Body */}
          <div className="p-5 space-y-6 overflow-y-auto text-xs">
            {/* Active Persona Pill */}
            <div className="p-3 bg-white rounded-lg border border-[#EFECE3] shadow-sm space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#747E68]">
                Current Demo Persona
              </span>
              <div className="flex items-center justify-between">
                <span className="font-medium text-[#243B32]">
                  {currentMember.firstName} {currentMember.lastName}
                </span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase ${
                    currentMember.membershipStatus === 'ACTIVE'
                      ? 'bg-emerald-100 text-emerald-800'
                      : currentMember.membershipStatus === 'PAST_DUE'
                      ? 'bg-amber-100 text-amber-800'
                      : currentMember.membershipStatus === 'CANCELLED'
                      ? 'bg-gray-200 text-gray-700'
                      : 'bg-rose-100 text-rose-800'
                  }`}
                >
                  {currentMember.membershipStatus}
                </span>
              </div>
            </div>

            {/* 1. Membership Scenarios */}
            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#747E68] mb-2 flex items-center space-x-1.5">
                <Users className="w-3.5 h-3.5" />
                <span>1. Membership Scenarios</span>
              </h4>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setMembershipStatus('ACTIVE')}
                  className={`p-2 rounded text-left border transition-all ${
                    currentMember.membershipStatus === 'ACTIVE'
                      ? 'bg-[#243B32] text-white border-[#243B32]'
                      : 'bg-white hover:bg-[#EFECE3] border-[#EFECE3]'
                  }`}
                >
                  <div className="font-semibold flex items-center space-x-1 text-emerald-700">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Set ACTIVE</span>
                  </div>
                  <p className="text-[10px] opacity-80 mt-0.5">Allows all bookings</p>
                </button>

                <button
                  onClick={() => setMembershipStatus('PAST_DUE')}
                  className={`p-2 rounded text-left border transition-all ${
                    currentMember.membershipStatus === 'PAST_DUE'
                      ? 'bg-[#243B32] text-white border-[#243B32]'
                      : 'bg-white hover:bg-[#EFECE3] border-[#EFECE3]'
                  }`}
                >
                  <div className="font-semibold flex items-center space-x-1 text-amber-700">
                    <AlertTriangle className="w-3 h-3" />
                    <span>Set PAST_DUE</span>
                  </div>
                  <p className="text-[10px] opacity-80 mt-0.5">Blocks bookings</p>
                </button>

                <button
                  onClick={() => setMembershipStatus('CANCELLED')}
                  className={`p-2 rounded text-left border transition-all ${
                    currentMember.membershipStatus === 'CANCELLED'
                      ? 'bg-[#243B32] text-white border-[#243B32]'
                      : 'bg-white hover:bg-[#EFECE3] border-[#EFECE3]'
                  }`}
                >
                  <div className="font-semibold flex items-center space-x-1 text-gray-700">
                    <XCircle className="w-3 h-3" />
                    <span>Set CANCELLED</span>
                  </div>
                  <p className="text-[10px] opacity-80 mt-0.5">Stops renewal</p>
                </button>

                <button
                  onClick={() => setMembershipStatus('EXPIRED')}
                  className={`p-2 rounded text-left border transition-all ${
                    currentMember.membershipStatus === 'EXPIRED'
                      ? 'bg-[#243B32] text-white border-[#243B32]'
                      : 'bg-white hover:bg-[#EFECE3] border-[#EFECE3]'
                  }`}
                >
                  <div className="font-semibold flex items-center space-x-1 text-rose-700">
                    <Clock className="w-3 h-3" />
                    <span>Set EXPIRED</span>
                  </div>
                  <p className="text-[10px] opacity-80 mt-0.5">Ended access</p>
                </button>
              </div>
            </div>

            {/* 2. Payment Scenarios */}
            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#747E68] mb-2 flex items-center space-x-1.5">
                <CreditCard className="w-3.5 h-3.5" />
                <span>2. Payment Simulations</span>
              </h4>
              <div className="space-y-1.5">
                <button
                  onClick={simulateFailedPayment}
                  className="w-full p-2 bg-white hover:bg-rose-50 border border-rose-200 rounded text-left flex items-center justify-between text-rose-900 transition-colors"
                >
                  <span>Simulate Failed Payment</span>
                  <span className="text-[10px] text-rose-600 bg-rose-100 px-1.5 py-0.5 rounded">
                    Sets PAST_DUE
                  </span>
                </button>
                <button
                  onClick={() => simulateSuccessfulPayment(45)}
                  className="w-full p-2 bg-white hover:bg-emerald-50 border border-emerald-200 rounded text-left flex items-center justify-between text-emerald-900 transition-colors"
                >
                  <span>Simulate Successful Payment</span>
                  <span className="text-[10px] text-emerald-600 bg-emerald-100 px-1.5 py-0.5 rounded">
                    Sets ACTIVE
                  </span>
                </button>
                <button
                  onClick={retryFailedPayment}
                  className="w-full p-2 bg-white hover:bg-amber-50 border border-amber-200 rounded text-left flex items-center justify-between text-amber-900 transition-colors"
                >
                  <span>Retry / Recover Payment</span>
                  <span className="text-[10px] text-amber-600 bg-amber-100 px-1.5 py-0.5 rounded">
                    Restores Access
                  </span>
                </button>
              </div>
            </div>

            {/* 3. Booking Scenarios */}
            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#747E68] mb-2 flex items-center space-x-1.5">
                <Calendar className="w-3.5 h-3.5" />
                <span>3. Booking & Reminder Scenarios</span>
              </h4>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={createSampleAppointment}
                  className="p-2 bg-white hover:bg-[#EFECE3] border border-[#EFECE3] rounded text-left transition-colors"
                >
                  <p className="font-semibold text-[#243B32]">+ Sample Booking</p>
                  <p className="text-[10px] text-[#747E68]">Sarah + Olivia</p>
                </button>
                <button
                  onClick={simulateAppointmentReminder}
                  className="p-2 bg-white hover:bg-[#EFECE3] border border-[#EFECE3] rounded text-left transition-colors flex flex-col justify-between"
                >
                  <p className="font-semibold text-[#243B32] flex items-center space-x-1">
                    <BellRing className="w-3 h-3 text-[#C8A995]" />
                    <span>Send Reminder</span>
                  </p>
                  <p className="text-[10px] text-[#747E68]">Trigger notif</p>
                </button>
                <button
                  onClick={cancelSampleAppointment}
                  className="p-2 bg-white hover:bg-[#EFECE3] border border-[#EFECE3] rounded text-left transition-colors"
                >
                  <p className="font-semibold text-rose-700">Cancel Next</p>
                  <p className="text-[10px] text-[#747E68]">Release slot</p>
                </button>
                <button
                  onClick={resetBookingSlots}
                  className="p-2 bg-white hover:bg-[#EFECE3] border border-[#EFECE3] rounded text-left transition-colors"
                >
                  <p className="font-semibold text-[#243B32]">Reset All Slots</p>
                  <p className="text-[10px] text-[#747E68]">Clear bookings</p>
                </button>
              </div>
            </div>

            {/* 4. Experience View Switcher */}
            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#747E68] mb-2 flex items-center space-x-1.5">
                <Shield className="w-3.5 h-3.5" />
                <span>4. Switch Demonstration Persona</span>
              </h4>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setRole('PUBLIC')}
                  className={`p-2 rounded text-center border font-medium ${
                    role === 'PUBLIC'
                      ? 'bg-[#243B32] text-white border-[#243B32]'
                      : 'bg-white hover:bg-[#EFECE3] border-[#EFECE3]'
                  }`}
                >
                  Public Website
                </button>
                <button
                  onClick={() => setRole('MEMBER')}
                  className={`p-2 rounded text-center border font-medium ${
                    role === 'MEMBER'
                      ? 'bg-[#243B32] text-white border-[#243B32]'
                      : 'bg-white hover:bg-[#EFECE3] border-[#EFECE3]'
                  }`}
                >
                  Member (Sarah)
                </button>
                <button
                  onClick={() => setRole('PROVIDER')}
                  className={`p-2 rounded text-center border font-medium ${
                    role === 'PROVIDER'
                      ? 'bg-[#243B32] text-white border-[#243B32]'
                      : 'bg-white hover:bg-[#EFECE3] border-[#EFECE3]'
                  }`}
                >
                  Provider (Olivia)
                </button>
                <button
                  onClick={() => setRole('ADMIN')}
                  className={`p-2 rounded text-center border font-medium ${
                    role === 'ADMIN'
                      ? 'bg-[#243B32] text-white border-[#243B32]'
                      : 'bg-white hover:bg-[#EFECE3] border-[#EFECE3]'
                  }`}
                >
                  Admin Portal
                </button>
              </div>
            </div>

            {/* Architecture Explainer Link */}
            <div className="pt-2">
              <button
                onClick={() => setShowArchModal(true)}
                className="w-full py-2.5 px-3 bg-[#EFECE3] hover:bg-[#E8DCD5] rounded-lg text-[#243B32] font-medium flex items-center justify-center space-x-2 transition-colors border border-[#D9C9A9]/50"
              >
                <HelpCircle className="w-4 h-4 text-[#747E68]" />
                <span>How the System Works (Arch Explainer)</span>
              </button>
            </div>
          </div>

          {/* Footer Reset Action */}
          <div className="p-4 bg-[#EFECE3]/60 border-t border-[#EFECE3]">
            <button
              onClick={() => {
                if (window.confirm('Reset all demo state back to factory seed?')) {
                  resetEntireDemo();
                }
              }}
              className="w-full py-2 px-3 bg-white hover:bg-rose-50 text-rose-700 hover:text-rose-800 border border-rose-200 rounded-lg text-xs font-medium flex items-center justify-center space-x-2 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Entire Demonstration State</span>
            </button>
          </div>
        </div>
      )}

      {/* Architecture Explainer Modal */}
      {showArchModal && (
        <ArchitectureExplainerModal onClose={() => setShowArchModal(false)} />
      )}
    </>
  );
};
