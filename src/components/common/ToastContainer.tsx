import React from 'react';
import { useDemo } from '../../context/DemoContext';
import { CheckCircle2, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toastMessage, clearToast } = useDemo();

  if (!toastMessage) return null;

  return (
    <div className="fixed top-20 right-5 z-50 max-w-sm w-full bg-[#243B32] text-[#F7F5EF] p-4 rounded-xl shadow-2xl border border-[#D9C9A9]/30 flex items-start space-x-3 animate-in slide-in-from-top-3 duration-300">
      <CheckCircle2 className="w-5 h-5 text-[#D9C9A9] shrink-0 mt-0.5" />
      <div className="flex-1 text-xs">
        <p className="font-semibold text-[#F7F5EF] tracking-wide mb-0.5">System Notification</p>
        <p className="text-[#A6B19E] leading-relaxed">{toastMessage}</p>
      </div>
      <button
        onClick={clearToast}
        className="text-[#A6B19E] hover:text-[#F7F5EF] transition-colors p-1"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
