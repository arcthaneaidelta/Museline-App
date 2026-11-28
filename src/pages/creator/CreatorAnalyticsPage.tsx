import React from 'react';
import { useStore } from '../../store/useStore';
import { Activity, Users, DollarSign, TrendingUp, BarChart, ArrowUpRight } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart as RBarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

export const CreatorAnalyticsPage: React.FC = () => {
  const { creators } = useStore();
  const sofia = creators.find((c) => c.id === 'creator_sofia') || creators[0];

  const tierData = [
    { name: 'Community ($5)', value: 820, color: '#B7C4B4' },
    { name: 'Insider ($12)', value: 1390, color: '#263A35' },
    { name: 'Studio Plus ($25)', value: 276, color: '#C9AD84' },
  ];

  const retentionCohort = [
    { month: 'Month 1', retention: 100 },
    { month: 'Month 2', retention: 96.5 },
    { month: 'Month 3', retention: 95.2 },
    { month: 'Month 4', retention: 94.8 },
    { month: 'Month 5', retention: 94.4 },
    { month: 'Month 6', retention: 94.2 },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-in">
      <div className="space-y-2 border-b border-surface pb-6">
        <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle font-semibold">
          METRICS & COHORTS
        </span>
        <h1 className="font-serif text-2xl sm:text-4xl font-bold text-forest">
          Subscriber Retention & Cohorts
        </h1>
        <p className="text-xs sm:text-sm text-charcoal-muted">
          Analyze patron acquisition channels, tier breakdown, and renewal durability.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-6 rounded-card bg-canvas border border-surface shadow-subtle space-y-1">
          <span className="font-editorial text-[10px] uppercase tracking-wider text-charcoal-subtle font-semibold">
            Patron Retention Rate
          </span>
          <div className="font-serif text-3xl font-bold text-forest">94.2%</div>
          <span className="text-[11px] text-emerald-800 font-medium">Top 5% among creative platforms</span>
        </div>

        <div className="p-6 rounded-card bg-canvas border border-surface shadow-subtle space-y-1">
          <span className="font-editorial text-[10px] uppercase tracking-wider text-charcoal-subtle font-semibold">
            Monthly Churn
          </span>
          <div className="font-serif text-3xl font-bold text-forest">2.8%</div>
          <span className="text-[11px] text-charcoal-subtle">Average membership lifespan: 11.4 months</span>
        </div>

        <div className="p-6 rounded-card bg-canvas border border-surface shadow-subtle space-y-1">
          <span className="font-editorial text-[10px] uppercase tracking-wider text-charcoal-subtle font-semibold">
            Average Revenue Per User
          </span>
          <div className="font-serif text-3xl font-bold text-forest">$12.48</div>
          <span className="text-[11px] text-charcoal-subtle">Weighted average across all tiers</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tier Distribution Pie */}
        <div className="p-6 rounded-card bg-canvas border border-surface shadow-subtle space-y-4">
          <h3 className="font-serif text-base font-bold text-forest">Revenue by Membership Tier</h3>
          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={tierData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {tierData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-around text-xs pt-2 border-t border-surface">
            {tierData.map((t, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: t.color }} />
                <span>{t.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Retention Cohort Bar Chart */}
        <div className="p-6 rounded-card bg-canvas border border-surface shadow-subtle space-y-4">
          <h3 className="font-serif text-base font-bold text-forest">Patron Retention Over 6 Months</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RBarChart data={retentionCohort}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EAE5DB" />
                <XAxis dataKey="month" stroke="#788174" fontSize={11} tickLine={false} />
                <YAxis domain={[80, 100]} stroke="#788174" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#F7F5F0',
                    borderColor: '#EAE5DB',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                  formatter={(val: any) => [`${val}%`, 'Retention']}
                />
                <Bar dataKey="retention" fill="#263A35" radius={[6, 6, 0, 0]} />
              </RBarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
