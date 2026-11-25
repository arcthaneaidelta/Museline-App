import React, { useState, useMemo } from 'react';
import { useDemo } from '../../context/DemoContext';
import { Member, MembershipStatus } from '../../types';
import {
  Search,
  Users,
  Filter,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Clock,
  Eye,
  X,
  CreditCard,
  Calendar,
} from 'lucide-react';

export const AdminMembersPage: React.FC = () => {
  const { members, updateMemberStatus, bookings, payments, config } = useDemo();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);

  const filteredMembers = useMemo(() => {
    return members.filter((m) => {
      const matchesSearch =
        searchTerm === '' ||
        `${m.firstName} ${m.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.id.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus = statusFilter === 'ALL' || m.membershipStatus === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [members, searchTerm, statusFilter]);

  const handleStatusChange = (newStatus: MembershipStatus) => {
    if (selectedMember) {
      updateMemberStatus(selectedMember.id, newStatus);
      setSelectedMember((prev) => (prev ? { ...prev, membershipStatus: newStatus } : null));
    }
  };

  const statusBadge = (status: string) => {
    switch (status) {
      case 'ACTIVE':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'PAST_DUE':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'CANCELLED':
        return 'bg-gray-100 text-gray-700 border-gray-200';
      case 'EXPIRED':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      default:
        return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };

  // Selected member appointments & transactions
  const memberBookings = selectedMember
    ? bookings.filter((b) => b.memberId === selectedMember.id)
    : [];

  const memberPayments = selectedMember
    ? payments.filter((p) => p.memberId === selectedMember.id)
    : [];

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm">
        <span className="text-xs uppercase tracking-widest font-semibold text-[#747E68]">
          Directory Oversight
        </span>
        <h1 className="font-serif text-3xl font-light text-[#243B32] mt-1">
          Member Management
        </h1>
        <p className="text-xs text-[#747E68]">
          Review subscriber records, view appointment and billing histories, or adjust membership authorization statuses.
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#EFECE3] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-[#747E68] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by member name, email or ID..."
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
            <option value="ALL">All Statuses ({members.length})</option>
            <option value="ACTIVE">ACTIVE</option>
            <option value="PAST_DUE">PAST_DUE</option>
            <option value="CANCELLED">CANCELLED</option>
            <option value="EXPIRED">EXPIRED</option>
            <option value="PENDING">PENDING</option>
          </select>
        </div>
      </div>

      {/* Members Table */}
      <div className="bg-white rounded-2xl border border-[#EFECE3] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F7F5EF] text-[#747E68] uppercase text-[10px] tracking-wider font-semibold border-b border-[#EFECE3]">
              <tr>
                <th className="p-4">Member</th>
                <th className="p-4">Email &bull; Phone</th>
                <th className="p-4">Membership</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Join Date</th>
                <th className="p-4">Next Renewal</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE3]">
              {filteredMembers.map((m) => (
                <tr key={m.id} className="hover:bg-[#F7F5EF]/60 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-9 h-9 rounded-full overflow-hidden bg-[#EFECE3] shrink-0">
                        <img src={m.avatar} alt={m.firstName} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-semibold text-xs text-[#243B32]">
                          {m.firstName} {m.lastName}
                        </p>
                        <span className="font-mono text-[10px] text-[#A6B19E]">{m.id}</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="text-[#30332E]">{m.email}</p>
                    <p className="text-[10px] text-[#747E68]">{m.phone}</p>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${statusBadge(m.membershipStatus)}`}>
                      {m.membershipStatus}
                    </span>
                  </td>
                  <td className="p-4 font-semibold">
                    <span className={m.paymentStatus === 'PAID' ? 'text-emerald-700' : 'text-rose-700'}>
                      {m.paymentStatus}
                    </span>
                  </td>
                  <td className="p-4 text-[#747E68]">{m.joinDate}</td>
                  <td className="p-4 text-[#747E68]">{m.nextBillingDate}</td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => setSelectedMember(m)}
                      className="px-3 py-1.5 bg-[#F7F5EF] hover:bg-[#243B32] hover:text-white text-[#243B32] rounded-lg text-xs font-semibold transition-all border border-[#EFECE3]"
                    >
                      Manage &amp; View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Member Details & Status Override Modal */}
      {selectedMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#243B32]/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-[#F7F5EF] rounded-2xl max-w-2xl w-full border border-[#EFECE3] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="p-6 bg-white border-b border-[#EFECE3] flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-[#EFECE3]">
                  <img src={selectedMember.avatar} alt={selectedMember.firstName} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl text-[#243B32]">
                    {selectedMember.firstName} {selectedMember.lastName}
                  </h3>
                  <p className="text-xs text-[#747E68]">
                    Member ID: <span className="font-mono">{selectedMember.id}</span> &bull; {selectedMember.email}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedMember(null)}
                className="p-1.5 text-[#747E68] hover:text-[#243B32]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto space-y-6 text-xs">
              {/* Status Override Buttons */}
              <div className="p-4 bg-white rounded-xl border border-[#D9C9A9] space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#747E68]">
                  Administrative Status Override
                </span>
                <p className="text-xs text-[#747E68]">
                  Changing this status dynamically updates Sarah's dashboard and immediately toggles calendar booking eligibility.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {(['ACTIVE', 'PAST_DUE', 'CANCELLED', 'EXPIRED', 'PENDING'] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => handleStatusChange(st)}
                      className={`px-3 py-1.5 rounded-lg font-bold text-[11px] uppercase transition-all ${
                        selectedMember.membershipStatus === st
                          ? 'bg-[#243B32] text-white shadow-sm ring-2 ring-[#243B32]'
                          : 'bg-[#F7F5EF] text-[#747E68] hover:bg-[#EFECE3] border border-[#EFECE3]'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {/* Member Appointments */}
              <div className="space-y-2">
                <h4 className="font-serif text-base font-semibold text-[#243B32]">
                  Appointment Booking Records ({memberBookings.length})
                </h4>
                {memberBookings.length === 0 ? (
                  <p className="text-[#747E68] italic p-3 bg-white rounded-lg">No appointments recorded.</p>
                ) : (
                  <div className="space-y-2">
                    {memberBookings.map((b) => (
                      <div key={b.id} className="p-3 bg-white rounded-lg border border-[#EFECE3] flex justify-between">
                        <div>
                          <p className="font-medium text-[#243B32]">{b.serviceName}</p>
                          <p className="text-[#747E68]">With {b.providerName} &bull; {b.date} at {b.time}</p>
                        </div>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase h-fit ${statusBadge(b.status)}`}>
                          {b.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Member Transactions */}
              <div className="space-y-2">
                <h4 className="font-serif text-base font-semibold text-[#243B32]">
                  Payment History ({memberPayments.length})
                </h4>
                {memberPayments.length === 0 ? (
                  <p className="text-[#747E68] italic p-3 bg-white rounded-lg">No transactions recorded.</p>
                ) : (
                  <div className="space-y-2">
                    {memberPayments.map((p) => (
                      <div key={p.id} className="p-3 bg-white rounded-lg border border-[#EFECE3] flex justify-between">
                        <div>
                          <p className="font-medium text-[#243B32]">{p.type} &bull; £{p.amount}</p>
                          <p className="text-[#747E68] font-mono text-[10px]">{p.reference}</p>
                        </div>
                        <span className={`font-semibold ${p.status === 'PAID' ? 'text-emerald-700' : 'text-rose-700'}`}>
                          {p.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-white border-t border-[#EFECE3] flex justify-end">
              <button
                onClick={() => setSelectedMember(null)}
                className="px-5 py-2 bg-[#243B32] text-white rounded-full text-xs uppercase tracking-wider font-semibold"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
