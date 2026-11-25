import React from 'react';
import { useDemo } from '../../context/DemoContext';
import {
  Users,
  CreditCard,
  Calendar,
  Sparkles,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export const AdminOverviewPage: React.FC = () => {
  const { members, providers, bookings, payments, activityLogs, config } = useDemo();

  const activeMembers = members.filter((m) => m.membershipStatus === 'ACTIVE').length;
  const pastDueMembers = members.filter((m) => m.membershipStatus === 'PAST_DUE').length;
  const cancelledMembers = members.filter((m) => m.membershipStatus === 'CANCELLED').length;
  const expiredMembers = members.filter((m) => m.membershipStatus === 'EXPIRED').length;

  const upcomingBookings = bookings.filter((b) => b.status === 'UPCOMING').length;
  const completedBookings = bookings.filter((b) => b.status === 'COMPLETED').length;
  const cancelledBookings = bookings.filter((b) => b.status === 'CANCELLED').length;

  const monthlyRecurringRevenue = activeMembers * config.membershipMonthlyPrice;

  // Chart data 1: Membership Growth
  const growthData = [
    { month: 'Jul 2026', members: 4 },
    { month: 'Aug 2026', members: 6 },
    { month: 'Sep 2026', members: 8 },
    { month: 'Oct 2026', members: 9 },
    { month: 'Nov 2026', members: 11 },
    { month: 'Dec 2026', members: members.length },
    { month: 'Jan 2027 (Proj)', members: members.length + 3 },
  ];

  // Chart data 2: Bookings by Category
  const bookingCategoryData = [
    { category: 'Holistic', count: 7 },
    { category: 'Massage', count: 5 },
    { category: 'Yoga/Breath', count: 3 },
    { category: 'Mindfulness', count: 2 },
    { category: 'Skin Health', count: 1 },
  ];

  // Chart data 3: Payment Status Distribution
  const paidCount = payments.filter((p) => p.status === 'PAID').length;
  const failedCount = payments.filter((p) => p.status === 'FAILED').length;
  const pendingCount = payments.filter((p) => p.status === 'PENDING').length;

  const paymentDistributionData = [
    { name: 'Paid', value: paidCount, color: '#243B32' },
    { name: 'Failed', value: failedCount, color: '#C07D38' },
    { name: 'Pending', value: pendingCount, color: '#A6B19E' },
  ];

  return (
    <div className="space-y-8">
      {/* Title */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm">
        <span className="text-xs uppercase tracking-widest font-semibold text-[#747E68]">
          Executive Analytics
        </span>
        <h1 className="font-serif text-3xl font-light text-[#243B32] mt-1">
          Platform Overview &amp; Health
        </h1>
        <p className="text-xs text-[#747E68]">
          Real-time metrics calculated dynamically from interconnected platform records.
        </p>
      </div>

      {/* 8 Metric KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-[#EFECE3] shadow-sm space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#747E68]">
            Total Enrolled Members
          </span>
          <p className="font-serif text-3xl font-light text-[#243B32]">
            {members.length}
          </p>
          <p className="text-[11px] text-[#A6B19E]">12 seeded accounts</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#EFECE3] shadow-sm space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
            Active Subscriptions
          </span>
          <p className="font-serif text-3xl font-light text-emerald-800">
            {activeMembers}
          </p>
          <p className="text-[11px] text-emerald-700">Full booking eligibility</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#EFECE3] shadow-sm space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800">
            Past-Due Subscriptions
          </span>
          <p className="font-serif text-3xl font-light text-amber-800">
            {pastDueMembers}
          </p>
          <p className="text-[11px] text-amber-700">Blocked from new bookings</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#EFECE3] shadow-sm space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#747E68]">
            Monthly Recurring Revenue
          </span>
          <p className="font-serif text-3xl font-light text-[#243B32]">
            {config.currency}{monthlyRecurringRevenue}
          </p>
          <p className="text-[11px] text-[#A6B19E]">{activeMembers} &times; £{config.membershipMonthlyPrice}/mo</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#EFECE3] shadow-sm space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#747E68]">
            Verified Providers
          </span>
          <p className="font-serif text-3xl font-light text-[#243B32]">
            {providers.length}
          </p>
          <p className="text-[11px] text-[#A6B19E]">Independent practitioners</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#EFECE3] shadow-sm space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-800">
            Upcoming Bookings
          </span>
          <p className="font-serif text-3xl font-light text-blue-800">
            {upcomingBookings}
          </p>
          <p className="text-[11px] text-blue-700">Scheduled sessions</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#EFECE3] shadow-sm space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#747E68]">
            Completed Sessions
          </span>
          <p className="font-serif text-3xl font-light text-[#243B32]">
            {completedBookings}
          </p>
          <p className="text-[11px] text-[#A6B19E]">Delivered by providers</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#EFECE3] shadow-sm space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-rose-800">
            Cancelled Bookings
          </span>
          <p className="font-serif text-3xl font-light text-rose-800">
            {cancelledBookings}
          </p>
          <p className="text-[11px] text-rose-700">Slots released</p>
        </div>
      </div>

      {/* Visualizations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Growth Area Chart (8 cols) */}
        <div className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-serif text-xl font-normal text-[#243B32]">
                Membership Growth Trajectory
              </h2>
              <p className="text-xs text-[#747E68]">
                Enrolled membership accounts across pilot phase.
              </p>
            </div>
            <span className="text-xs text-[#243B32] font-semibold flex items-center space-x-1">
              <TrendingUp className="w-3.5 h-3.5 text-[#C8A995]" />
              <span>+300% since launch</span>
            </span>
          </div>

          <div className="h-64 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={growthData}>
                <defs>
                  <linearGradient id="growthGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#243B32" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#243B32" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#EFECE3" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#747E68' }} />
                <YAxis tick={{ fontSize: 11, fill: '#747E68' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#F7F5EF',
                    borderColor: '#D9C9A9',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="members"
                  stroke="#243B32"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#growthGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Payment Status Donut (4 cols) */}
        <div className="lg:col-span-4 bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm space-y-4">
          <div>
            <h2 className="font-serif text-xl font-normal text-[#243B32]">
              Payment Health
            </h2>
            <p className="text-xs text-[#747E68]">
              Distribution of transaction statuses.
            </p>
          </div>

          <div className="h-48 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={paymentDistributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {paymentDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#F7F5EF',
                    borderColor: '#D9C9A9',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center text-xs pt-2 border-t border-[#EFECE3]">
            <div>
              <span className="block font-bold text-[#243B32]">{paidCount}</span>
              <span className="text-[10px] text-[#747E68]">Paid</span>
            </div>
            <div>
              <span className="block font-bold text-amber-700">{failedCount}</span>
              <span className="text-[10px] text-[#747E68]">Failed</span>
            </div>
            <div>
              <span className="block font-bold text-[#747E68]">{pendingCount}</span>
              <span className="text-[10px] text-[#747E68]">Pending</span>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modalities Bar Chart */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm space-y-4">
        <div>
          <h2 className="font-serif text-xl font-normal text-[#243B32]">
            Appointment Demand by Wellness Modality
          </h2>
          <p className="text-xs text-[#747E68]">
            Member reservation volume across independent practitioner categories.
          </p>
        </div>

        <div className="h-56 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={bookingCategoryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EFECE3" />
              <XAxis dataKey="category" tick={{ fontSize: 11, fill: '#747E68' }} />
              <YAxis tick={{ fontSize: 11, fill: '#747E68' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#F7F5EF',
                  borderColor: '#D9C9A9',
                  borderRadius: '8px',
                  fontSize: '12px',
                }}
              />
              <Bar dataKey="count" fill="#243B32" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Platform Activity Timeline */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm space-y-4">
        <h2 className="font-serif text-xl font-normal text-[#243B32]">
          Recent Platform Audit Activity
        </h2>
        <div className="space-y-3">
          {activityLogs.slice(0, 6).map((log) => (
            <div
              key={log.id}
              className="p-3 bg-[#F7F5EF] rounded-xl border border-[#EFECE3] text-xs flex items-center justify-between"
            >
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-semibold text-[#243B32]">{log.title}</span>
                  <span className="text-[10px] bg-[#EFECE3] text-[#747E68] px-1.5 py-0.5 rounded font-mono">
                    {log.role}
                  </span>
                </div>
                <p className="text-[#747E68] mt-0.5">{log.description}</p>
              </div>
              <span className="text-[10px] text-[#A6B19E] shrink-0">
                {new Date(log.timestamp).toLocaleDateString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
