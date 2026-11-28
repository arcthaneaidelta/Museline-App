import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Users, Search, ShieldCheck, ShieldAlert, Ban, CheckCircle2 } from 'lucide-react';

export const AdminUsersPage: React.FC = () => {
  const { personas, toggleUserSuspension, showToast } = useStore();
  const [search, setSearch] = useState('');

  const userList = [
    {
      id: personas.subscriber.id,
      name: personas.subscriber.name,
      email: personas.subscriber.email,
      role: 'Subscriber',
      status: personas.subscriber.status,
      joined: 'January 2024',
      avatar: personas.subscriber.avatar,
    },
    {
      id: personas.creator.id,
      name: personas.creator.name,
      email: personas.creator.email,
      role: 'Creator (Verified)',
      status: personas.creator.status,
      joined: 'March 2023',
      avatar: personas.creator.avatar,
    },
    {
      id: personas.admin.id,
      name: personas.admin.name,
      email: personas.admin.email,
      role: 'Platform Administrator',
      status: personas.admin.status,
      joined: 'January 2023',
      avatar: personas.admin.avatar,
    },
    {
      id: 'user_mateo',
      name: 'Mateo Rossi',
      email: 'rossi@architecture.it',
      role: 'Creator (Verified)',
      status: 'active',
      joined: 'July 2023',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=85',
    },
    {
      id: 'user_charlotte',
      name: 'Charlotte Vance',
      email: 'charlotte@vance.studio',
      role: 'Subscriber',
      status: 'active',
      joined: 'February 2024',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=85',
    },
    {
      id: 'user_spammer_9',
      name: 'CryptoLounge Flagged',
      email: 'bot@cryptolounge.fake',
      role: 'Subscriber',
      status: 'restricted',
      joined: 'November 2024',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80',
    },
  ];

  const filtered = userList.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-surface pb-6">
        <div>
          <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle font-semibold">
            USER DIRECTORY & ACCESS CONTROL
          </span>
          <h1 className="font-serif text-2xl sm:text-4xl font-bold text-forest">
            User Management Directory
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-muted mt-1">
            Audit user accounts, enforce suspension sanctions, and monitor compliance flags.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-charcoal-subtle absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search users by name or email..."
            className="w-full pl-8 pr-3 py-2 rounded-input bg-surface border border-surface text-xs text-charcoal placeholder:text-charcoal-subtle focus:outline-none"
          />
        </div>
      </div>

      <div className="bg-canvas rounded-card border border-surface overflow-hidden shadow-subtle">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-surface/50 border-b border-surface text-charcoal-subtle font-editorial uppercase text-[10px] tracking-wider">
              <tr>
                <th className="p-3.5">User</th>
                <th className="p-3.5">Account Role</th>
                <th className="p-3.5">Registration Date</th>
                <th className="p-3.5">Account Status</th>
                <th className="p-3.5 text-right">Administrative Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface/60">
              {filtered.map((user) => {
                const isSuspended = user.status === 'suspended';

                return (
                  <tr key={user.id} className="hover:bg-surface/30 transition-colors">
                    <td className="p-3.5 flex items-center gap-3">
                      <img src={user.avatar} alt="" className="w-8 h-8 rounded-full object-cover" />
                      <div>
                        <span className="font-semibold text-charcoal block">{user.name}</span>
                        <span className="text-[10px] text-charcoal-subtle">{user.email}</span>
                      </div>
                    </td>
                    <td className="p-3.5 font-medium text-forest">{user.role}</td>
                    <td className="p-3.5 text-charcoal-subtle">{user.joined}</td>
                    <td className="p-3.5">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
                          isSuspended
                            ? 'bg-clay-subtle text-clay-dark'
                            : user.status === 'restricted'
                            ? 'bg-amber-100 text-amber-900'
                            : 'bg-emerald-100 text-emerald-900'
                        }`}
                      >
                        {user.status}
                      </span>
                    </td>
                    <td className="p-3.5 text-right">
                      {user.id !== 'user_admin' && (
                        <button
                          onClick={() => toggleUserSuspension(user.id)}
                          className={`px-3 py-1 rounded-btn text-[11px] font-semibold transition-colors ${
                            isSuspended
                              ? 'bg-emerald-100 text-emerald-900 hover:bg-emerald-200'
                              : 'border border-clay/30 text-clay hover:bg-clay-subtle'
                          }`}
                        >
                          {isSuspended ? 'Restore Account' : 'Suspend Account'}
                        </button>
                      )}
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
