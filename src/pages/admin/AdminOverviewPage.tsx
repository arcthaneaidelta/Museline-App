import React from 'react';
import { useStore } from '../../store/useStore';
import {
  Users,
  DollarSign,
  ShieldAlert,
  CreditCard,
  TrendingUp,
  AlertTriangle,
  FileText,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
} from 'recharts';
import { Link } from 'react-router-dom';

export const AdminOverviewPage: React.FC = () => {
  const {
    creators,
    transactions,
    payouts,
    moderationReports,
    auditLogs,
  } = useStore();

  const pendingPayouts = payouts.filter((p) => p.status === 'pending');
  const pendingReports = moderationReports.filter((r) => r.status === 'pending');

  const grossVolume = transactions.reduce((acc, t) => (t.status === 'successful' ? acc + t.grossAmount : acc), 0) + 74000;
  const platformRevenue = grossVolume * 0.15;

  const revenueTrends = [
    { month: 'Jun', gtv: 52000, revenue: 7800 },
    { month: 'Jul', gtv: 61000, revenue: 9150 },
    { month: 'Aug', gtv: 69000, revenue: 10350 },
    { month: 'Sep', gtv: 75000, revenue: 11250 },
    { month: 'Oct', gtv: 81000, revenue: 12150 },
    { month: 'Nov', gtv: grossVolume, revenue: platformRevenue },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-surface pb-6">
        <div>
          <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle font-semibold">
            PLATFORM ADMINISTRATION
          </span>
          <h1 className="font-serif text-2xl sm:text-4xl font-bold text-forest">
            Operations & Health Command
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-muted mt-1">
            Global governance, payment settlement orchestration, and trust oversight.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-semibold border border-emerald-200 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span>Platform Status: Optimal</span>
          </span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="p-5 rounded-card bg-canvas border border-surface shadow-subtle space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-editorial text-[10px] uppercase tracking-wider text-charcoal-subtle font-semibold">
              Gross Transaction Volume
            </span>
            <DollarSign className="w-4 h-4 text-forest" />
          </div>
          <div className="font-serif text-3xl font-bold text-forest">
            ${grossVolume.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <span className="text-[11px] text-charcoal-subtle block">Demonstration transaction flow</span>
        </div>

        <div className="p-5 rounded-card bg-canvas border border-surface shadow-subtle space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-editorial text-[10px] uppercase tracking-wider text-charcoal-subtle font-semibold">
              Platform Take (15%)
            </span>
            <TrendingUp className="w-4 h-4 text-forest" />
          </div>
          <div className="font-serif text-3xl font-bold text-forest">
            ${platformRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <span className="text-[11px] text-emerald-800 font-medium block">+14.2% month-over-month</span>
        </div>

        <div className="p-5 rounded-card bg-canvas border border-surface shadow-subtle space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-editorial text-[10px] uppercase tracking-wider text-charcoal-subtle font-semibold">
              Pending Payout Approvals
            </span>
            <CreditCard className="w-4 h-4 text-forest" />
          </div>
          <div className="font-serif text-3xl font-bold text-forest">
            {pendingPayouts.length}
          </div>
          <Link
            to="/admin/payouts"
            className="text-[11px] text-forest font-semibold underline hover:text-forest-dark block"
          >
            Review disbursement queue
          </Link>
        </div>

        <div className="p-5 rounded-card bg-canvas border border-surface shadow-subtle space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-editorial text-[10px] uppercase tracking-wider text-charcoal-subtle font-semibold">
              Open Moderation Cases
            </span>
            <ShieldAlert className="w-4 h-4 text-clay" />
          </div>
          <div className="font-serif text-3xl font-bold text-clay-dark">
            {pendingReports.length}
          </div>
          <Link
            to="/admin/moderation"
            className="text-[11px] text-clay font-semibold underline hover:text-clay-dark block"
          >
            Review subscriber complaints
          </Link>
        </div>
      </div>

      {/* Revenue Graph Section */}
      <div className="p-6 rounded-card bg-canvas border border-surface shadow-subtle space-y-4">
        <h3 className="font-serif text-base font-bold text-forest">Platform Gross Volume Trajectory</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueTrends}>
              <defs>
                <linearGradient id="adminColorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#263A35" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#263A35" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EAE5DB" />
              <XAxis dataKey="month" stroke="#788174" fontSize={11} tickLine={false} />
              <YAxis
                stroke="#788174"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => `$${v / 1000}k`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#F7F5F0',
                  borderColor: '#EAE5DB',
                  borderRadius: '12px',
                  fontSize: '12px',
                }}
                formatter={(val: any) => [`$${val.toLocaleString()}`, 'GTV']}
              />
              <Area
                type="monotone"
                dataKey="gtv"
                stroke="#263A35"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#adminColorRev)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Operational Queues Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Payouts Preview */}
        <div className="p-6 rounded-card bg-canvas border border-surface shadow-subtle space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-base font-bold text-forest">Pending Payout Batch Requests</h3>
            <Link to="/admin/payouts" className="text-xs text-forest underline hover:text-forest-dark">
              Full Queue
            </Link>
          </div>

          <div className="space-y-3">
            {pendingPayouts.map((po) => (
              <div
                key={po.id}
                className="p-3 rounded-xl bg-surface/40 border border-surface flex items-center justify-between text-xs"
              >
                <div>
                  <strong className="text-forest block">{po.creatorName}</strong>
                  <span className="text-[10px] text-charcoal-subtle">{po.payoutMethod}</span>
                </div>
                <div className="text-right">
                  <span className="font-serif font-bold text-forest text-sm block">
                    ${po.amount.toFixed(2)}
                  </span>
                  <Link
                    to="/admin/payouts"
                    className="text-[10px] text-forest font-semibold underline"
                  >
                    Review Action
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Audit Logs */}
        <div className="p-6 rounded-card bg-canvas border border-surface shadow-subtle space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-base font-bold text-forest">Recent Administrative Actions</h3>
            <Link to="/admin/audit-logs" className="text-xs text-forest underline hover:text-forest-dark">
              Audit Trail
            </Link>
          </div>

          <div className="space-y-3 divide-y divide-surface/60">
            {auditLogs.slice(0, 4).map((log) => (
              <div key={log.id} className="pt-2 text-xs space-y-0.5">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-charcoal">{log.action}</span>
                  <span className="text-[10px] text-charcoal-subtle">{log.timestamp}</span>
                </div>
                <p className="text-[11px] text-charcoal-muted">{log.target}</p>
                <span className="text-[10px] text-forest block">{log.result}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
