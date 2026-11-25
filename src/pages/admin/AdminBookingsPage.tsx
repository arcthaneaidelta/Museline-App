import React, { useState, useMemo } from 'react';
import { useDemo } from '../../context/DemoContext';
import { Calendar, Search, Filter, XCircle, CheckCircle2 } from 'lucide-react';

export const AdminBookingsPage: React.FC = () => {
  const { bookings, cancelBooking } = useDemo();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const filteredBookings = useMemo(() => {
    return bookings.filter((b) => {
      const matchesSearch =
        searchTerm === '' ||
        b.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.memberName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.providerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.serviceName.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus = statusFilter === 'ALL' || b.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [bookings, searchTerm, statusFilter]);

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm">
        <span className="text-xs uppercase tracking-widest font-semibold text-[#747E68]">
          Appointment Operations
        </span>
        <h1 className="font-serif text-3xl font-light text-[#243B32] mt-1">
          Booking Management
        </h1>
        <p className="text-xs text-[#747E68]">
          Centralized calendar reservations across all participating independent wellness studios.
        </p>
      </div>

      {/* Search & Filter */}
      <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#EFECE3] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-[#747E68] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search booking ref, member, or provider..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#F7F5EF] rounded-xl text-xs text-[#30332E] border border-[#EFECE3] focus:outline-none focus:border-[#243B32]"
          />
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-[#747E68]" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-[#F7F5EF] rounded-xl text-xs text-[#30332E] border border-[#EFECE3] focus:outline-none focus:border-[#243B32]"
          >
            <option value="ALL">All Bookings ({bookings.length})</option>
            <option value="UPCOMING">UPCOMING</option>
            <option value="COMPLETED">COMPLETED</option>
            <option value="CANCELLED">CANCELLED</option>
          </select>
        </div>
      </div>

      {/* Bookings Table */}
      <div className="bg-white rounded-2xl border border-[#EFECE3] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F7F5EF] text-[#747E68] uppercase text-[10px] tracking-wider font-semibold border-b border-[#EFECE3]">
              <tr>
                <th className="p-4">Reference</th>
                <th className="p-4">Member</th>
                <th className="p-4">Practitioner</th>
                <th className="p-4">Therapy</th>
                <th className="p-4">Date &amp; Time</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE3]">
              {filteredBookings.map((b) => (
                <tr key={b.id} className="hover:bg-[#F7F5EF]/60 transition-colors">
                  <td className="p-4 font-mono font-medium text-[#243B32]">{b.id}</td>
                  <td className="p-4">
                    <p className="font-semibold text-[#30332E]">{b.memberName}</p>
                    <p className="text-[10px] text-[#747E68]">{b.memberEmail}</p>
                  </td>
                  <td className="p-4 font-medium text-[#243B32]">{b.providerName}</td>
                  <td className="p-4">
                    <p className="text-[#30332E]">{b.serviceName}</p>
                    <p className="text-[10px] text-[#747E68]">£{b.price} &bull; {b.duration}m</p>
                  </td>
                  <td className="p-4 text-[#747E68]">
                    <span className="text-[#30332E] font-medium">{b.date}</span> at {b.time}
                  </td>
                  <td className="p-4">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        b.status === 'UPCOMING'
                          ? 'bg-emerald-100 text-emerald-800'
                          : b.status === 'COMPLETED'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {b.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    {b.status === 'UPCOMING' ? (
                      <button
                        onClick={() => cancelBooking(b.id, 'Administrative cancellation')}
                        className="px-3 py-1.5 border border-rose-200 text-rose-700 hover:bg-rose-50 rounded-lg text-xs font-semibold transition-colors"
                      >
                        Cancel Booking
                      </button>
                    ) : (
                      <span className="text-[11px] text-[#A6B19E]">Closed</span>
                    )}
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
