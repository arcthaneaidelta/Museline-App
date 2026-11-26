import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { 
  Users, 
  Calendar, 
  FileText, 
  DollarSign, 
  ArrowRight, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  TrendingUp, 
  HardHat,
  ChevronRight,
  ShieldCheck,
  Building
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';

export const AdminOverview: React.FC = () => {
  const { 
    customers, 
    bookings, 
    workOrders, 
    estimates, 
    payments, 
    services, 
    technicians, 
    activities,
    updateBookingStatus
  } = useStore();
  const navigate = useNavigate();

  // Metrics calculation
  const totalCustomers = customers.length;
  const activeBookings = bookings.filter((b) => b.status !== 'Completed' && b.status !== 'Cancelled').length;
  const pendingEstimates = estimates.filter((e) => e.status === 'New' || e.status === 'Under Review').length;
  const totalRevenue = payments
    .filter((p) => p.status === 'Paid')
    .reduce((sum, p) => sum + p.amount, 0);

  // Revenue Trend Chart Mock Data
  const revenueChartData = [
    { month: 'Jun', revenue: 4200 },
    { month: 'Jul', revenue: 5800 },
    { month: 'Aug', revenue: 7100 },
    { month: 'Sep', revenue: 6400 },
    { month: 'Oct', revenue: 8900 },
    { month: 'Nov', revenue: 11200 },
    { month: 'Dec', revenue: 13500 },
  ];

  // Booking Distribution by Status
  const bookingStatusData = [
    { name: 'Confirmed', count: bookings.filter((b) => b.status === 'Confirmed').length },
    { name: 'Assigned', count: bookings.filter((b) => b.status === 'Technician Assigned').length },
    { name: 'In Progress', count: bookings.filter((b) => b.status === 'In Progress').length },
    { name: 'Completed', count: bookings.filter((b) => b.status === 'Completed').length },
  ];

  // Service Breakdown Pie
  const serviceDistribution = [
    { name: 'Plumbing', value: 35, color: '#344D3B' },
    { name: 'Electrical', value: 25, color: '#718574' },
    { name: 'Handyman', value: 20, color: '#B77F67' },
    { name: 'Maintenance', value: 20, color: '#E9E2D5' }
  ];

  return (
    <div className="space-y-8">
      
      {/* 14.2 OVERVIEW HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-stone-light">
        <div>
          <h1 className="font-serif text-3xl font-bold text-charcoal">
            Good morning, Victor.
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-secondary mt-0.5">
            Here's your California operations and service performance overview.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/admin/bookings"
            className="px-3.5 py-2 rounded-brand text-xs font-bold bg-forest text-porcelain hover:bg-forest-hover shadow-sm"
          >
            Manage Bookings
          </Link>
          <Link
            to="/admin/services"
            className="px-3.5 py-2 rounded-brand text-xs font-semibold bg-white border border-stone-light text-charcoal hover:bg-ivory"
          >
            Services & Pricing
          </Link>
        </div>
      </div>

      {/* 4 KPI CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-brand-lg border border-stone-light shadow-subtle">
          <div className="flex items-center justify-between text-xs text-charcoal-secondary mb-2 font-medium">
            <span>Total Customers</span>
            <Users className="w-4 h-4 text-forest" />
          </div>
          <div className="text-3xl font-serif font-bold text-charcoal">
            {totalCustomers}
          </div>
          <div className="text-[11px] text-sage font-medium mt-1">Enrolled residences</div>
        </div>

        <div className="bg-white p-5 rounded-brand-lg border border-stone-light shadow-subtle">
          <div className="flex items-center justify-between text-xs text-charcoal-secondary mb-2 font-medium">
            <span>Active Bookings</span>
            <Calendar className="w-4 h-4 text-forest" />
          </div>
          <div className="text-3xl font-serif font-bold text-charcoal">
            {activeBookings}
          </div>
          <div className="text-[11px] text-forest font-medium mt-1">Requires dispatch coordination</div>
        </div>

        <div className="bg-white p-5 rounded-brand-lg border border-stone-light shadow-subtle">
          <div className="flex items-center justify-between text-xs text-charcoal-secondary mb-2 font-medium">
            <span>Pending Estimates</span>
            <FileText className="w-4 h-4 text-status-warning" />
          </div>
          <div className="text-3xl font-serif font-bold text-charcoal">
            {pendingEstimates}
          </div>
          <div className="text-[11px] text-status-warning font-medium mt-1">Awaiting price preparation</div>
        </div>

        <div className="bg-white p-5 rounded-brand-lg border border-stone-light shadow-subtle">
          <div className="flex items-center justify-between text-xs text-charcoal-secondary mb-2 font-medium">
            <span>Monthly Revenue</span>
            <DollarSign className="w-4 h-4 text-forest" />
          </div>
          <div className="text-3xl font-serif font-bold text-charcoal">
            ${totalRevenue.toLocaleString()}
          </div>
          <div className="text-[11px] text-status-success font-medium mt-1">Recorded demo transactions</div>
        </div>
      </div>

      {/* REVENUE TREND & BOOKING CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Revenue Trend Area Chart */}
        <div className="lg:col-span-8 bg-white p-6 rounded-brand-xl border border-stone-light shadow-card space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-stone-light">
            <div>
              <h3 className="font-serif text-lg font-bold text-charcoal">
                Revenue Trajectory (USD)
              </h3>
              <p className="text-xs text-charcoal-secondary">
                Simulated 2026 performance across recurring subscriptions and one-time handyman jobs.
              </p>
            </div>
            <span className="text-xs font-bold text-status-success bg-sage-light px-2.5 py-1 rounded">
              +18.4% MoM
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#344D3B" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#344D3B" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#969991" fontSize={11} tickLine={false} />
                <YAxis stroke="#969991" fontSize={11} tickLine={false} tickFormatter={(val) => `$${val}`} />
                <Tooltip 
                  formatter={(val: any) => [`$${val?.toLocaleString()}`, 'Revenue']}
                  contentStyle={{ backgroundColor: '#282B28', color: '#F7F6F1', borderRadius: '8px', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#344D3B" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Service Distribution Pie */}
        <div className="lg:col-span-4 bg-white p-6 rounded-brand-xl border border-stone-light shadow-card space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="font-serif text-lg font-bold text-charcoal pb-2 border-b border-stone-light">
              Service Mix Breakdown
            </h3>
            <p className="text-xs text-charcoal-secondary mt-1">
              Distribution of incoming customer requests.
            </p>
          </div>

          <div className="h-44 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={serviceDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {serviceDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#282B28', color: '#F7F6F1', borderRadius: '8px', fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px] text-charcoal">
            {serviceDistribution.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                <span>{item.name} ({item.value}%)</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* RECENT BOOKINGS & PENDING DISPATCH */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Recent Bookings List */}
        <div className="lg:col-span-8 bg-white rounded-brand-xl p-6 border border-stone-light shadow-card space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-stone-light">
            <div>
              <h3 className="font-serif text-lg font-bold text-charcoal">
                Incoming & Scheduled Bookings
              </h3>
              <p className="text-xs text-charcoal-secondary">
                Actions taken here immediately sync with the customer's portal view.
              </p>
            </div>
            <Link to="/admin/bookings" className="text-xs font-bold text-forest hover:underline">
              View All ({bookings.length}) →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-stone-light text-charcoal-secondary font-semibold">
                  <th className="py-2.5 px-3">Booking ID</th>
                  <th className="py-2.5 px-3">Customer</th>
                  <th className="py-2.5 px-3">Service</th>
                  <th className="py-2.5 px-3">Date</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-right">Quick Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-light/60 text-charcoal">
                {bookings.slice(0, 5).map((b) => {
                  const cust = customers.find((c) => c.id === b.customerId);
                  const serv = services.find((s) => s.id === b.serviceId);

                  return (
                    <tr key={b.id} className="hover:bg-ivory/40 transition-colors">
                      <td className="py-3 px-3 font-bold text-forest">{b.id}</td>
                      <td className="py-3 px-3 font-medium">{cust?.firstName} {cust?.lastName}</td>
                      <td className="py-3 px-3 text-charcoal-secondary">{serv?.name}</td>
                      <td className="py-3 px-3">{b.scheduledDate}</td>
                      <td className="py-3 px-3">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          b.status === 'Confirmed'
                            ? 'bg-sage-light text-forest'
                            : b.status === 'Technician Assigned'
                            ? 'bg-forest text-porcelain'
                            : b.status === 'Completed'
                            ? 'bg-sand text-charcoal'
                            : 'bg-porcelain text-charcoal-secondary border border-stone-light'
                        }`}>
                          {b.status}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-right">
                        {b.status === 'Submitted' ? (
                          <button
                            onClick={() => updateBookingStatus(b.id, 'Confirmed')}
                            className="px-2.5 py-1 rounded bg-forest text-porcelain text-[11px] font-bold hover:bg-forest-hover"
                          >
                            Confirm
                          </button>
                        ) : (
                          <Link
                            to="/admin/bookings"
                            className="text-xs font-bold text-forest hover:underline"
                          >
                            Manage
                          </Link>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Operations Log */}
        <div className="lg:col-span-4 bg-white rounded-brand-xl p-6 border border-stone-light shadow-card space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-stone-light">
            <h3 className="font-serif text-lg font-bold text-charcoal">
              Live Operations Log
            </h3>
            <span className="text-[10px] text-charcoal-muted uppercase">Real-time</span>
          </div>

          <div className="space-y-3">
            {activities.slice(0, 5).map((act) => (
              <div key={act.id} className="p-3 rounded-brand bg-porcelain border border-stone-light text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-charcoal">{act.title}</span>
                  <span className="text-[10px] text-charcoal-muted">{act.timestamp}</span>
                </div>
                <p className="text-charcoal-secondary leading-snug">
                  {act.description}
                </p>
              </div>
            ))}
          </div>

          <Link
            to="/admin/technicians"
            className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-brand bg-ivory hover:bg-sage-light text-xs font-bold text-forest border border-stone-light transition-colors"
          >
            <HardHat className="w-3.5 h-3.5" />
            <span>Check Technician Roster Availability</span>
          </Link>
        </div>

      </div>

    </div>
  );
};
