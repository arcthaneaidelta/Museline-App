import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { ShieldCheck, CheckCircle2, XCircle, AlertCircle, FileText, Globe } from 'lucide-react';

export const AdminCreatorsPage: React.FC = () => {
  const { creators, showToast } = useStore();

  const verificationQueue = [
    {
      id: 'ver_1',
      name: 'Leo Tanaka',
      username: 'leotanaka',
      category: 'Culinary & Terroir',
      submittedDate: '2024-11-26',
      status: 'pending',
      portfolio: 'https://kyoto.coffee.lab',
      idType: 'Japanese Passport (Simulated Verified)',
      notes: 'Applying for Q-grader green coffee masterclass tier publishing.',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=85',
    },
    {
      id: 'ver_2',
      name: 'Julian Vance',
      username: 'julianvance',
      category: 'Design & Tailoring',
      submittedDate: '2024-11-25',
      status: 'verified',
      portfolio: 'https://vancebespoke.co.uk',
      idType: 'UK Driving Licence (Simulated Verified)',
      notes: 'Savile Row pattern cutting archives verified.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=85',
    },
    {
      id: 'ver_3',
      name: 'Lisbon Portrait Lab',
      username: 'lisbonportraitlab',
      category: 'Photography',
      submittedDate: '2024-11-24',
      status: 'rejected',
      portfolio: 'https://lisbonfake.demo',
      idType: 'Incomplete Credentials',
      notes: 'Impersonating Sofia Bennett studio works; failed KYC checks.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    },
  ];

  const handleApprove = (name: string) => {
    showToast(`Creator verification approved for ${name}`, 'success');
  };

  const handleReject = (name: string) => {
    showToast(`Creator verification rejected for ${name}`, 'warning');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-surface pb-6">
        <div>
          <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle font-semibold">
            CREATOR ONBOARDING & UNDERWRITING
          </span>
          <h1 className="font-serif text-2xl sm:text-4xl font-bold text-forest">
            Creator Identity Verification Queue
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-muted mt-1">
            Mandatory KYC identity vetting, copyright verification, and merchant approval before publishing paid tiers.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {verificationQueue.map((item) => (
          <div
            key={item.id}
            className="p-5 rounded-card bg-canvas border border-surface shadow-subtle flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <img src={item.avatar} alt="" className="w-12 h-12 rounded-full object-cover ring-1 ring-forest/20 shrink-0" />
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-base font-bold text-forest">{item.name}</h3>
                  <span className="text-[10px] text-charcoal-subtle">@{item.username}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase ${
                      item.status === 'verified'
                        ? 'bg-emerald-100 text-emerald-900'
                        : item.status === 'rejected'
                        ? 'bg-clay-subtle text-clay-dark'
                        : 'bg-amber-100 text-amber-900'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <div className="text-xs text-charcoal-muted">
                  <strong>{item.category}</strong> · ID Doc: {item.idType}
                </div>
                <p className="text-[11px] text-charcoal-subtle italic">{item.notes}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full md:w-auto pt-2 md:pt-0 border-t md:border-t-0 border-surface justify-end">
              {item.status === 'pending' ? (
                <>
                  <button
                    onClick={() => handleReject(item.name)}
                    className="px-3 py-1.5 rounded-btn border border-clay/30 text-clay hover:bg-clay-subtle text-xs font-semibold"
                  >
                    Reject
                  </button>
                  <button
                    onClick={() => handleApprove(item.name)}
                    className="px-4 py-1.5 rounded-btn bg-forest hover:bg-forest-light text-canvas text-xs font-semibold flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-champagne" />
                    <span>Approve Verified Badge</span>
                  </button>
                </>
              ) : (
                <span className="text-[10px] text-charcoal-subtle font-editorial uppercase tracking-wider">
                  Case Settled
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
