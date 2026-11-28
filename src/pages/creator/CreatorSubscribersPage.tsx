import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Users, Search, Mail, ShieldAlert, ArrowUpDown } from 'lucide-react';

export const CreatorSubscribersPage: React.FC = () => {
  const { subscriptions, showToast } = useStore();
  const [search, setSearch] = useState('');

  const mockSubscribers = [
    {
      id: 'sub_alex',
      name: 'Alex Morgan',
      email: 'alex.morgan@museline.demo',
      tier: 'Insider Tier',
      status: 'Active',
      startDate: '2024-01-10',
      totalSpent: '$144.00',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'sub_charlotte',
      name: 'Charlotte Vance',
      email: 'charlotte@vance.studio',
      tier: 'Insider Tier',
      status: 'Active',
      startDate: '2024-02-14',
      totalSpent: '$120.00',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=85',
    },
    {
      id: 'sub_david',
      name: 'David K.',
      email: 'david.k@monograph.art',
      tier: 'Studio Plus',
      status: 'Active',
      startDate: '2023-11-01',
      totalSpent: '$325.00',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'sub_sarah',
      name: 'Sarah Lind',
      email: 'sarah.lind@design.no',
      tier: 'Community',
      status: 'Active',
      startDate: '2024-03-20',
      totalSpent: '$45.00',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=85',
    },
    {
      id: 'sub_hannah',
      name: 'Hannah Reed',
      email: 'hannah.reed@lens.com',
      tier: 'Insider Tier',
      status: 'Past Due',
      startDate: '2024-04-12',
      totalSpent: '$84.00',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=85',
    },
  ];

  const filtered = mockSubscribers.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase()) ||
      s.tier.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-surface pb-6">
        <div>
          <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle font-semibold">
            PATRON MANAGEMENT
          </span>
          <h1 className="font-serif text-2xl sm:text-4xl font-bold text-forest">
            Subscriber Directory
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-muted mt-1">
            2,486 active members across Community, Insider, and Studio Plus tiers.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-charcoal-subtle absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search patrons..."
            className="w-full pl-8 pr-3 py-2 rounded-input bg-surface border border-surface text-xs text-charcoal placeholder:text-charcoal-subtle focus:outline-none"
          />
        </div>
      </div>

      <div className="bg-canvas rounded-card border border-surface overflow-hidden shadow-subtle">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-surface/50 border-b border-surface text-charcoal-subtle font-editorial uppercase text-[10px] tracking-wider">
              <tr>
                <th className="p-3.5">Subscriber</th>
                <th className="p-3.5">Tier</th>
                <th className="p-3.5">Member Since</th>
                <th className="p-3.5">Lifetime Spend</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface/60">
              {filtered.map((sub) => (
                <tr key={sub.id} className="hover:bg-surface/30 transition-colors">
                  <td className="p-3.5 flex items-center gap-3">
                    <img src={sub.avatar} alt="" className="w-8 h-8 rounded-full object-cover" />
                    <div>
                      <span className="font-semibold text-charcoal block">{sub.name}</span>
                      <span className="text-[10px] text-charcoal-subtle">{sub.email}</span>
                    </div>
                  </td>
                  <td className="p-3.5 font-medium text-forest">{sub.tier}</td>
                  <td className="p-3.5 text-charcoal-subtle">{sub.startDate}</td>
                  <td className="p-3.5 font-serif font-bold text-forest">{sub.totalSpent}</td>
                  <td className="p-3.5">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        sub.status === 'Active'
                          ? 'bg-emerald-100 text-emerald-900'
                          : 'bg-clay-subtle text-clay-dark'
                      }`}
                    >
                      {sub.status}
                    </span>
                  </td>
                  <td className="p-3.5 text-right">
                    <button
                      onClick={() => showToast(`Direct DM to ${sub.name} initiated`, 'info')}
                      className="px-2.5 py-1 rounded-btn border border-surface hover:bg-surface text-charcoal text-[11px] font-semibold"
                    >
                      Message
                    </button>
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
