import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import {
  Users,
  DollarSign,
  TrendingUp,
  CreditCard,
  PlusCircle,
  ArrowUpRight,
  Clock,
  Sparkles,
  Calendar,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useNavigate, Link } from 'react-router-dom';

export const CreatorOverviewPage: React.FC = () => {
  const { creators, posts } = useStore();
  const [dateRange, setDateRange] = useState<'7d' | '30d' | '90d' | '12m'>('30d');
  const navigate = useNavigate();

  const sofia = creators.find((c) => c.id === 'creator_sofia') || creators[0];

  const chartDataMap = {
    '7d': [
      { name: 'Mon', revenue: 17800, subscribers: 2460 },
      { name: 'Tue', revenue: 17950, subscribers: 2466 },
      { name: 'Wed', revenue: 18100, subscribers: 2471 },
      { name: 'Thu', revenue: 18200, subscribers: 2476 },
      { name: 'Fri', revenue: 18310, subscribers: 2480 },
      { name: 'Sat', revenue: 18380, subscribers: 2483 },
      { name: 'Sun', revenue: sofia.stats.mrr, subscribers: sofia.stats.activeSubscribers },
    ],
    '30d': [
      { name: 'Week 1', revenue: 16200, subscribers: 2310 },
      { name: 'Week 2', revenue: 16900, subscribers: 2380 },
      { name: 'Week 3', revenue: 17650, subscribers: 2435 },
      { name: 'Week 4', revenue: sofia.stats.mrr, subscribers: sofia.stats.activeSubscribers },
    ],
    '90d': [
      { name: 'Sep', revenue: 14100, subscribers: 2100 },
      { name: 'Oct', revenue: 16400, subscribers: 2300 },
      { name: 'Nov', revenue: sofia.stats.mrr, subscribers: sofia.stats.activeSubscribers },
    ],
    '12m': [
      { name: 'Q1', revenue: 11200, subscribers: 1750 },
      { name: 'Q2', revenue: 13900, subscribers: 2050 },
      { name: 'Q3', revenue: 16400, subscribers: 2320 },
      { name: 'Q4', revenue: sofia.stats.mrr, subscribers: sofia.stats.activeSubscribers },
    ],
  };

  const chartData = chartDataMap[dateRange];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-surface pb-6">
        <div>
          <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle font-semibold">
            CREATOR STUDIO WORKSPACE
          </span>
          <h1 className="font-serif text-2xl sm:text-4xl font-bold text-forest">
            Good morning, {sofia.name.split(' ')[0]}.
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-muted mt-1">
            Here is what is happening in your patron community and monograph ledger today.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            to="/studio/content/new"
            className="flex items-center gap-1.5 px-4 py-2 rounded-btn bg-forest hover:bg-forest-light text-canvas text-xs font-semibold shadow-subtle transition-all editorial-btn"
          >
            <PlusCircle className="w-3.5 h-3.5 text-champagne" />
            <span>Publish Monograph</span>
          </Link>
          <Link
            to="/studio/earnings"
            className="px-3.5 py-2 rounded-btn border border-surface hover:bg-surface text-charcoal text-xs font-semibold"
          >
            Request Payout
          </Link>
        </div>
      </div>

      {/* 6.1 Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="p-5 rounded-card bg-canvas border border-surface shadow-subtle space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-editorial text-[10px] uppercase tracking-wider text-charcoal-subtle font-semibold">
              Active Subscribers
            </span>
            <Users className="w-4 h-4 text-forest" />
          </div>
          <div className="font-serif text-3xl font-bold text-forest">
            {sofia.stats.activeSubscribers.toLocaleString()}
          </div>
          <div className="flex items-center gap-1 text-[11px] text-emerald-800">
            <TrendingUp className="w-3 h-3" />
            <span>+94 this month (94.2% retention)</span>
          </div>
        </div>

        <div className="p-5 rounded-card bg-canvas border border-surface shadow-subtle space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-editorial text-[10px] uppercase tracking-wider text-charcoal-subtle font-semibold">
              Monthly Recurring Revenue
            </span>
            <DollarSign className="w-4 h-4 text-forest" />
          </div>
          <div className="font-serif text-3xl font-bold text-forest">
            ${sofia.stats.mrr.toLocaleString()}
          </div>
          <span className="text-[11px] text-charcoal-subtle block">
            Across 3 active patron tiers
          </span>
        </div>

        <div className="p-5 rounded-card bg-canvas border border-surface shadow-subtle space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-editorial text-[10px] uppercase tracking-wider text-charcoal-subtle font-semibold">
              Available For Payout
            </span>
            <CreditCard className="w-4 h-4 text-forest" />
          </div>
          <div className="font-serif text-3xl font-bold text-forest">
            ${sofia.stats.availableBalance.toFixed(2)}
          </div>
          <Link
            to="/studio/earnings"
            className="text-[11px] text-forest font-semibold underline hover:text-forest-dark block"
          >
            Withdraw to Millennium BCP
          </Link>
        </div>

        <div className="p-5 rounded-card bg-canvas border border-surface shadow-subtle space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-editorial text-[10px] uppercase tracking-wider text-charcoal-subtle font-semibold">
              Lifetime Earnings
            </span>
            <Sparkles className="w-4 h-4 text-champagne-dark" />
          </div>
          <div className="font-serif text-3xl font-bold text-forest">
            ${sofia.stats.lifetimeEarnings.toLocaleString()}
          </div>
          <span className="text-[11px] text-charcoal-subtle block">
            Pending payout: ${sofia.stats.pendingPayout.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Interactive Charts Section */}
      <div className="p-6 rounded-card bg-canvas border border-surface shadow-subtle space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-serif text-lg font-bold text-forest">Revenue & Subscriber Trajectory</h3>
            <span className="text-xs text-charcoal-muted">
              Believable demonstration financial telemetry.
            </span>
          </div>

          <div className="flex items-center gap-1 p-1 bg-surface rounded-full text-xs">
            {(['7d', '30d', '90d', '12m'] as const).map((r) => (
              <button
                key={r}
                onClick={() => setDateRange(r)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                  dateRange === r ? 'bg-forest text-canvas shadow-xs' : 'text-charcoal-muted hover:text-charcoal'
                }`}
              >
                {r.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Recharts Area Chart */}
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#263A35" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#263A35" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EAE5DB" />
              <XAxis dataKey="name" stroke="#788174" fontSize={11} tickLine={false} />
              <YAxis
                stroke="#788174"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                tickFormatter={(val) => `$${val / 1000}k`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#F7F5F0',
                  borderColor: '#EAE5DB',
                  borderRadius: '12px',
                  fontSize: '12px',
                }}
                formatter={(val: any) => [`$${val.toLocaleString()}`, 'Monthly Run Rate']}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#263A35"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#colorRev)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity & Published Content Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Subscriber Activity */}
        <div className="p-6 rounded-card bg-canvas border border-surface shadow-subtle space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-base font-bold text-forest">Recent Studio Activity</h3>
            <span className="text-[10px] text-charcoal-subtle font-editorial uppercase tracking-wider">
              Live Feed
            </span>
          </div>

          <div className="space-y-3 divide-y divide-surface/60">
            <div className="pt-2 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-emerald-600 shrink-0" />
                <div>
                  <span className="font-semibold text-charcoal">New Insider subscription</span>
                  <span className="text-[10px] text-charcoal-subtle block">Charlotte Vance joined ($12.00/mo)</span>
                </div>
              </div>
              <span className="text-[10px] text-charcoal-subtle">2 hours ago</span>
            </div>

            <div className="pt-3 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-champagne-dark shrink-0" />
                <div>
                  <span className="font-semibold text-charcoal">Monograph No. 41 published</span>
                  <span className="text-[10px] text-charcoal-subtle block">384 likes · 29 comments</span>
                </div>
              </div>
              <span className="text-[10px] text-charcoal-subtle">4 hours ago</span>
            </div>

            <div className="pt-3 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-forest shrink-0" />
                <div>
                  <span className="font-semibold text-charcoal">Bi-weekly Payout Disbursement</span>
                  <span className="text-[10px] text-charcoal-subtle block">$2,140.00 requested via wire</span>
                </div>
              </div>
              <span className="text-[10px] text-charcoal-subtle">Yesterday</span>
            </div>
          </div>
        </div>

        {/* Top Performing Monographs */}
        <div className="p-6 rounded-card bg-canvas border border-surface shadow-subtle space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-base font-bold text-forest">Active Monographs</h3>
            <Link
              to="/studio/content"
              className="text-xs text-forest underline hover:text-forest-dark"
            >
              View all
            </Link>
          </div>

          <div className="space-y-3">
            {posts
              .filter((p) => p.creatorId === 'creator_sofia')
              .slice(0, 3)
              .map((p) => (
                <div key={p.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-surface/40 transition-colors">
                  <img src={p.mediaUrl} alt="" className="w-12 h-12 rounded-lg object-cover shrink-0" />
                  <div className="flex-1 min-w-0 text-xs">
                    <span className="font-semibold text-charcoal block truncate">{p.caption}</span>
                    <span className="text-[10px] text-charcoal-subtle">
                      {p.accessLevel === 'everyone' ? 'Public' : 'Insider Tier'} · {p.likesCount} likes
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};
