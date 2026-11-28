import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Settings, Shield, Bell, Lock, UserX, Trash2 } from 'lucide-react';

export const SubscriberSettingsPage: React.FC = () => {
  const { blockedCreatorIds, toggleBlockCreator, creators, showToast } = useStore();
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [directMessagesFromSubscribersOnly, setDirectMessagesFromSubscribersOnly] = useState(false);

  const blockedList = creators.filter((c) => blockedCreatorIds.includes(c.id));

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-in">
      <div className="space-y-2 border-b border-surface pb-6">
        <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle font-semibold">
          PREFERENCES & PRIVACY
        </span>
        <h1 className="font-serif text-2xl sm:text-4xl font-bold text-forest">
          Account Settings
        </h1>
        <p className="text-xs sm:text-sm text-charcoal-muted">
          Manage your identity privacy, messaging permissions, and safety restrictions.
        </p>
      </div>

      {/* Privacy & Messaging Controls */}
      <div className="p-6 rounded-card bg-canvas border border-surface shadow-subtle space-y-6">
        <h3 className="font-serif text-base font-bold text-forest">Privacy & Messaging Controls</h3>
        
        <div className="space-y-4">
          <label className="flex items-center justify-between cursor-pointer">
            <div>
              <span className="text-xs font-semibold text-charcoal block">Email Activity Summaries</span>
              <span className="text-[11px] text-charcoal-subtle">
                Receive weekly digest of published monographs from followed creators.
              </span>
            </div>
            <input
              type="checkbox"
              checked={emailAlerts}
              onChange={() => setEmailAlerts(!emailAlerts)}
              className="rounded text-forest focus:ring-forest w-4 h-4"
            />
          </label>

          <label className="flex items-center justify-between cursor-pointer pt-3 border-t border-surface">
            <div>
              <span className="text-xs font-semibold text-charcoal block">Restricted Direct Messages</span>
              <span className="text-[11px] text-charcoal-subtle">
                Only creators you actively subscribe to can send you messages.
              </span>
            </div>
            <input
              type="checkbox"
              checked={directMessagesFromSubscribersOnly}
              onChange={() => setDirectMessagesFromSubscribersOnly(!directMessagesFromSubscribersOnly)}
              className="rounded text-forest focus:ring-forest w-4 h-4"
            />
          </label>
        </div>
      </div>

      {/* Blocked Accounts List */}
      <div className="p-6 rounded-card bg-canvas border border-surface shadow-subtle space-y-4">
        <div className="flex items-center gap-2">
          <UserX className="w-4 h-4 text-clay" />
          <h3 className="font-serif text-base font-bold text-forest">Blocked Accounts</h3>
        </div>
        <p className="text-xs text-charcoal-muted">
          Blocked accounts cannot send you direct messages and their monographs are omitted from your home feed.
        </p>

        {blockedList.length > 0 ? (
          <div className="divide-y divide-surface">
            {blockedList.map((creator) => (
              <div key={creator.id} className="py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img src={creator.avatar} alt="" className="w-8 h-8 rounded-full object-cover" />
                  <div>
                    <span className="text-xs font-bold text-charcoal block">{creator.name}</span>
                    <span className="text-[10px] text-charcoal-subtle">@{creator.username}</span>
                  </div>
                </div>
                <button
                  onClick={() => toggleBlockCreator(creator.id)}
                  className="px-3 py-1 rounded-btn border border-surface hover:bg-surface text-xs font-semibold text-charcoal"
                >
                  Unblock
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-charcoal-subtle italic">No accounts currently blocked.</p>
        )}
      </div>

      {/* Account Deletion / Data Access */}
      <div className="p-6 rounded-card bg-surface/40 border border-surface space-y-3">
        <h3 className="font-serif text-base font-bold text-clay-dark">Data Portability & Erasure</h3>
        <p className="text-xs text-charcoal-muted">
          Under GDPR / CCPA privacy frameworks, you may request an archive of your transaction history or schedule account erasure.
        </p>
        <div className="flex gap-3 pt-2">
          <button
            onClick={() => showToast('Simulated data archive export queued', 'info')}
            className="px-4 py-2 rounded-btn bg-surface hover:bg-surface-elevated text-xs font-semibold text-charcoal border border-forest/10"
          >
            Request Data Export
          </button>
        </div>
      </div>
    </div>
  );
};
