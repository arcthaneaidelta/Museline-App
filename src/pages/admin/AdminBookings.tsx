import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Modal } from '../../components/common/Modal';
import { 
  Calendar, 
  Clock, 
  Search, 
  User, 
  HardHat, 
  CheckCircle2, 
  X, 
  Building, 
  Filter,
  Layers,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { Booking, BookingStatus } from '../../types';

export const AdminBookings: React.FC = () => {
  const { 
    bookings, 
    customers, 
    services, 
    properties, 
    technicians, 
    updateBookingStatus, 
    assignTechnicianToBooking, 
    rescheduleBooking, 
    cancelBooking 
  } = useStore();

  const [viewMode, setViewMode] = useState<'table' | 'calendar'>('table');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [search, setSearch] = useState('');

  // Modals
  const [selectedBookingForAction, setSelectedBookingForAction] = useState<Booking | null>(null);
  const [assignTechModalOpen, setAssignTechModalOpen] = useState(false);
  const [rescheduleModalOpen, setRescheduleModalOpen] = useState(false);
  const [newDate, setNewDate] = useState('2026-12-15');
  const [newTimeSlot, setNewTimeSlot] = useState('1:00 PM – 3:00 PM');
  const [selectedTechId, setSelectedTechId] = useState(technicians[0]?.id || 'TECH-001');

  const filteredBookings = bookings.filter((b) => {
    const cust = customers.find((c) => c.id === b.customerId);
    const serv = services.find((s) => s.id === b.serviceId);
    const matchesStatus = statusFilter === 'All' || b.status === statusFilter;
    const matchesSearch = b.id.toLowerCase().includes(search.toLowerCase()) ||
      cust?.firstName.toLowerCase().includes(search.toLowerCase()) ||
      cust?.lastName.toLowerCase().includes(search.toLowerCase()) ||
      serv?.name.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleOpenAssign = (booking: Booking) => {
    setSelectedBookingForAction(booking);
    setAssignTechModalOpen(true);
  };

  const handleConfirmAssign = () => {
    if (selectedBookingForAction && selectedTechId) {
      assignTechnicianToBooking(selectedBookingForAction.id, selectedTechId);
      setAssignTechModalOpen(false);
    }
  };

  const handleOpenReschedule = (booking: Booking) => {
    setSelectedBookingForAction(booking);
    setRescheduleModalOpen(true);
  };

  const handleConfirmReschedule = () => {
    if (selectedBookingForAction) {
      rescheduleBooking(selectedBookingForAction.id, newDate, newTimeSlot);
      setRescheduleModalOpen(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* 14.5 HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-stone-light">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
            Booking & Appointment Management
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-secondary mt-0.5">
            Coordinate customer appointments, assign field technicians, and update fulfillment statuses.
          </p>
        </div>

        {/* View Toggle */}
        <div className="flex items-center gap-1 bg-white p-1 rounded-brand border border-stone-light text-xs font-semibold">
          <button
            onClick={() => setViewMode('table')}
            className={`px-3 py-1.5 rounded transition-colors ${
              viewMode === 'table' ? 'bg-forest text-porcelain' : 'text-charcoal hover:bg-ivory'
            }`}
          >
            Table View
          </button>
          <button
            onClick={() => setViewMode('calendar')}
            className={`px-3 py-1.5 rounded transition-colors ${
              viewMode === 'calendar' ? 'bg-forest text-porcelain' : 'text-charcoal hover:bg-ivory'
            }`}
          >
            Calendar View
          </button>
        </div>
      </div>

      {/* Filter Tabs & Search */}
      <div className="bg-white p-4 rounded-brand-lg border border-stone-light shadow-subtle flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold">
        <div className="flex flex-wrap gap-1 w-full sm:w-auto">
          {['All', 'Submitted', 'Confirmed', 'Technician Assigned', 'In Progress', 'Completed', 'Cancelled'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-2.5 py-1 rounded transition-colors ${
                statusFilter === st ? 'bg-forest text-porcelain' : 'text-charcoal-secondary hover:bg-ivory'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-charcoal-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search bookings..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded border border-stone-light focus:outline-none focus:border-forest"
          />
        </div>
      </div>

      {/* TABLE VIEW */}
      {viewMode === 'table' && (
        <div className="bg-white rounded-brand-xl border border-stone-light shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-porcelain border-b border-stone-light text-charcoal-secondary font-semibold">
                  <th className="py-3 px-4">Booking Ref</th>
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Service</th>
                  <th className="py-3 px-4">Date & Slot</th>
                  <th className="py-3 px-4">Technician</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-light/60 text-charcoal">
                {filteredBookings.map((b) => {
                  const cust = customers.find((c) => c.id === b.customerId);
                  const serv = services.find((s) => s.id === b.serviceId);
                  const tech = technicians.find((t) => t.id === b.assignedTechnicianId);

                  return (
                    <tr key={b.id} className="hover:bg-ivory/40 transition-colors">
                      <td className="py-3.5 px-4 font-bold text-forest">{b.id}</td>
                      <td className="py-3.5 px-4 font-medium">{cust?.firstName} {cust?.lastName}</td>
                      <td className="py-3.5 px-4 text-charcoal-secondary">{serv?.name}</td>
                      <td className="py-3.5 px-4">
                        <div className="font-semibold">{b.scheduledDate}</div>
                        <div className="text-[11px] text-charcoal-muted">{b.timeSlot}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        {tech ? (
                          <div className="flex items-center gap-1.5 font-semibold text-charcoal">
                            <span className="w-2 h-2 rounded-full bg-status-success" />
                            <span>{tech.name}</span>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleOpenAssign(b)}
                            className="text-[11px] font-bold text-forest underline hover:opacity-80"
                          >
                            + Assign Tech
                          </button>
                        )}
                      </td>
                      <td className="py-3.5 px-4">
                        <select
                          value={b.status}
                          onChange={(e) => updateBookingStatus(b.id, e.target.value as BookingStatus)}
                          className="text-[11px] font-bold py-1 px-2 rounded border border-stone-light bg-porcelain focus:outline-none"
                        >
                          <option value="Submitted">Submitted</option>
                          <option value="Under Review">Under Review</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Technician Assigned">Technician Assigned</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Completed">Completed</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleOpenAssign(b)}
                            className="text-xs font-semibold text-charcoal-secondary hover:text-forest"
                          >
                            Reassign
                          </button>
                          <span>•</span>
                          <button
                            onClick={() => handleOpenReschedule(b)}
                            className="text-xs font-semibold text-charcoal-secondary hover:text-forest"
                          >
                            Reschedule
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CALENDAR VIEW (PRD requirement: Day, week, month support with mock bookings) */}
      {viewMode === 'calendar' && (
        <div className="bg-white rounded-brand-xl p-6 border border-stone-light shadow-card space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-stone-light">
            <h3 className="font-serif text-lg font-bold text-charcoal">
              December 2026 Dispatch Calendar
            </h3>
            <span className="text-xs font-semibold text-forest">
              California Active Schedule
            </span>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold text-charcoal-secondary border-b border-stone-light pb-2">
            <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
          </div>

          <div className="grid grid-cols-7 gap-2 text-xs">
            {Array.from({ length: 31 }, (_, i) => {
              const day = i + 1;
              const dateStr = `2026-12-${day.toString().padStart(2, '0')}`;
              const dayBookings = bookings.filter((b) => b.scheduledDate === dateStr);

              return (
                <div key={day} className="min-h-24 p-1.5 rounded-brand bg-porcelain border border-stone-light/70 flex flex-col justify-between">
                  <div className="font-bold text-charcoal text-[11px] text-right">{day}</div>
                  <div className="space-y-1">
                    {dayBookings.map((bk) => (
                      <div
                        key={bk.id}
                        onClick={() => handleOpenAssign(bk)}
                        className="cursor-pointer p-1 rounded bg-forest text-porcelain text-[9px] font-semibold truncate hover:opacity-90"
                        title={`${bk.id} - ${bk.description}`}
                      >
                        {bk.id.split('-')[2]} • {bk.timeSlot.split('–')[0]}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Assign Technician Modal (PRD SCENARIO 3) */}
      {assignTechModalOpen && selectedBookingForAction && (
        <Modal
          isOpen={true}
          onClose={() => setAssignTechModalOpen(false)}
          title="Assign Lead Technician"
          subtitle={`Booking ${selectedBookingForAction.id}`}
          maxWidth="md"
        >
          <div className="space-y-4">
            <p className="text-xs text-charcoal-secondary">
              Select an available California field technician. Assigning will update the work order and immediately notify the customer's portal timeline.
            </p>

            <div className="space-y-2">
              {technicians.map((tech) => {
                const isSelected = selectedTechId === tech.id;
                return (
                  <div
                    key={tech.id}
                    onClick={() => setSelectedTechId(tech.id)}
                    className={`cursor-pointer p-3 rounded-brand border flex items-center justify-between transition-all ${
                      isSelected
                        ? 'border-2 border-forest bg-sage-light/20 shadow-sm'
                        : 'border-stone-light hover:bg-ivory'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={tech.avatar}
                        alt={tech.name}
                        className="w-9 h-9 rounded-full object-cover border border-stone-light"
                      />
                      <div>
                        <div className="font-bold text-xs text-charcoal">{tech.name}</div>
                        <div className="text-[10px] text-charcoal-secondary">
                          {tech.skills.slice(0, 2).join(', ')} • ★ {tech.rating}
                        </div>
                      </div>
                    </div>

                    <div className="text-right text-xs">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        tech.availability === 'Available' ? 'bg-sage-light text-forest' : 'bg-sand text-charcoal'
                      }`}>
                        {tech.availability}
                      </span>
                      <div className="text-[10px] text-charcoal-muted mt-0.5">
                        {tech.activeJobCount} Active Jobs
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                onClick={() => setAssignTechModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-charcoal-secondary"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmAssign}
                className="px-5 py-2 text-xs font-bold bg-forest text-porcelain rounded-brand"
              >
                Confirm Technician Assignment
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Reschedule Modal */}
      {rescheduleModalOpen && selectedBookingForAction && (
        <Modal
          isOpen={true}
          onClose={() => setRescheduleModalOpen(false)}
          title="Reschedule Appointment"
          subtitle={`Booking ${selectedBookingForAction.id}`}
          maxWidth="sm"
        >
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">New Date</label>
              <input
                type="date"
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                className="w-full p-2 text-xs rounded border border-stone-light"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">Time Slot</label>
              <select
                value={newTimeSlot}
                onChange={(e) => setNewTimeSlot(e.target.value)}
                className="w-full p-2 text-xs rounded border border-stone-light bg-white"
              >
                <option value="9:00 AM – 11:00 AM">9:00 AM – 11:00 AM</option>
                <option value="11:00 AM – 1:00 PM">11:00 AM – 1:00 PM</option>
                <option value="1:00 PM – 3:00 PM">1:00 PM – 3:00 PM</option>
                <option value="3:00 PM – 5:00 PM">3:00 PM – 5:00 PM</option>
              </select>
            </div>
            <div className="pt-2 flex justify-end gap-2">
              <button
                onClick={() => setRescheduleModalOpen(false)}
                className="px-4 py-2 text-xs text-charcoal-secondary"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmReschedule}
                className="px-5 py-2 text-xs font-bold bg-forest text-porcelain rounded"
              >
                Save New Time
              </button>
            </div>
          </div>
        </Modal>
      )}

    </div>
  );
};
