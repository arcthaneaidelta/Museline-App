import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { Modal } from '../../components/common/Modal';
import { 
  Calendar, 
  Clock, 
  FileText, 
  ShieldCheck, 
  PlusCircle, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle, 
  Building,
  Wrench,
  X
} from 'lucide-react';

export const PortalDashboard: React.FC = () => {
  const { 
    activeCustomerId, 
    customers, 
    bookings, 
    services, 
    properties, 
    estimates, 
    subscriptions, 
    activities,
    rescheduleBooking,
    cancelBooking
  } = useStore();
  const navigate = useNavigate();

  const customer = customers.find((c) => c.id === activeCustomerId) || customers[0];
  const customerBookings = bookings.filter((b) => b.customerId === activeCustomerId);
  const customerEstimates = estimates.filter((e) => e.customerId === activeCustomerId);
  const customerProperties = properties.filter((p) => p.customerId === activeCustomerId);
  const activeSub = subscriptions.find((s) => s.customerId === activeCustomerId && s.status === 'Active');

  // Prominent Upcoming Appointment
  const upcomingBooking = customerBookings.find(
    (b) => b.status === 'Confirmed' || b.status === 'Technician Assigned' || b.status === 'Submitted'
  ) || customerBookings[0];

  const bookingService = services.find((s) => s.id === upcomingBooking?.serviceId);
  const bookingProperty = properties.find((p) => p.id === upcomingBooking?.propertyId);

  // Reschedule & Cancel Modal States
  const [rescheduleModalOpen, setRescheduleModalOpen] = useState(false);
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [newDate, setNewDate] = useState('2026-12-10');
  const [newTimeSlot, setNewTimeSlot] = useState('11:00 AM – 1:00 PM');

  const handleConfirmReschedule = () => {
    if (!upcomingBooking) return;
    rescheduleBooking(upcomingBooking.id, newDate, newTimeSlot);
    setRescheduleModalOpen(false);
  };

  const handleConfirmCancel = () => {
    if (!upcomingBooking) return;
    cancelBooking(upcomingBooking.id);
    setCancelModalOpen(false);
  };

  return (
    <div className="space-y-8">
      
      {/* 8.1 GREETING & HERO SUMMARY */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-stone-light">
        <div>
          <h1 className="font-serif text-3xl font-bold text-charcoal">
            Welcome back, {customer.firstName}.
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-secondary mt-1">
            Here is what's currently happening with your California properties.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/portal/book"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-brand text-xs font-bold bg-forest text-porcelain hover:bg-forest-hover shadow-sm"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Book New Service</span>
          </Link>
        </div>
      </div>

      {/* 8.2 DASHBOARD KPI OVERVIEW CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white p-5 rounded-brand-lg border border-stone-light shadow-subtle">
          <div className="flex items-center justify-between text-xs text-charcoal-secondary mb-2 font-medium">
            <span>Upcoming Jobs</span>
            <Calendar className="w-4 h-4 text-forest" />
          </div>
          <div className="text-2xl font-serif font-bold text-charcoal">
            {customerBookings.filter(b => b.status !== 'Completed' && b.status !== 'Cancelled').length}
          </div>
          <div className="text-[11px] text-sage font-medium mt-1">Active requests</div>
        </div>

        <div className="bg-white p-5 rounded-brand-lg border border-stone-light shadow-subtle">
          <div className="flex items-center justify-between text-xs text-charcoal-secondary mb-2 font-medium">
            <span>Pending Estimates</span>
            <FileText className="w-4 h-4 text-status-warning" />
          </div>
          <div className="text-2xl font-serif font-bold text-charcoal">
            {customerEstimates.length}
          </div>
          <div className="text-[11px] text-charcoal-secondary font-medium mt-1">
            {customerEstimates.some(e => e.status === 'Estimate Prepared') ? '1 Proposal Ready' : 'In review'}
          </div>
        </div>

        <div className="bg-white p-5 rounded-brand-lg border border-stone-light shadow-subtle">
          <div className="flex items-center justify-between text-xs text-charcoal-secondary mb-2 font-medium">
            <span>Care Plan</span>
            <ShieldCheck className="w-4 h-4 text-forest" />
          </div>
          <div className="text-lg font-serif font-bold text-charcoal truncate">
            {activeSub ? activeSub.planName : 'No Plan'}
          </div>
          <div className="text-[11px] text-status-success font-medium mt-1">
            {activeSub ? 'Active subscriber' : 'Enroll now'}
          </div>
        </div>

        <div className="bg-white p-5 rounded-brand-lg border border-stone-light shadow-subtle">
          <div className="flex items-center justify-between text-xs text-charcoal-secondary mb-2 font-medium">
            <span>Saved Properties</span>
            <Building className="w-4 h-4 text-charcoal" />
          </div>
          <div className="text-2xl font-serif font-bold text-charcoal">
            {customerProperties.length}
          </div>
          <div className="text-[11px] text-charcoal-secondary font-medium mt-1">California residences</div>
        </div>
      </div>

      {/* 8.3 PROMINENT UPCOMING APPOINTMENT CARD */}
      {upcomingBooking ? (
        <div className="bg-white rounded-brand-xl p-6 sm:p-7 border border-forest/30 shadow-card relative overflow-hidden">
          <div className="absolute top-0 left-0 bottom-0 w-2 bg-forest" />
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-stone-light gap-3">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-forest">
                Next Scheduled Visit • Ref #{upcomingBooking.id}
              </span>
              <h3 className="font-serif text-2xl font-bold text-charcoal mt-0.5">
                {bookingService?.name || 'Home Maintenance Service'}
              </h3>
            </div>

            <span className={`px-3 py-1 rounded-full text-xs font-bold ${
              upcomingBooking.status === 'Confirmed'
                ? 'bg-sage-light text-forest'
                : upcomingBooking.status === 'Technician Assigned'
                ? 'bg-forest text-porcelain'
                : 'bg-sand text-charcoal'
            }`}>
              {upcomingBooking.status}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-5 text-xs text-charcoal border-b border-stone-light">
            <div className="space-y-1">
              <span className="text-charcoal-secondary font-medium">Scheduled Window</span>
              <div className="font-bold text-sm text-charcoal flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-forest" />
                {upcomingBooking.scheduledDate}
              </div>
              <div className="text-charcoal-secondary pl-5">{upcomingBooking.timeSlot}</div>
            </div>

            <div className="space-y-1">
              <span className="text-charcoal-secondary font-medium">Property Location</span>
              <div className="font-bold text-sm text-charcoal flex items-center gap-1.5">
                <Building className="w-4 h-4 text-forest" />
                {bookingProperty?.street || '1248 Willow Creek Drive'}
              </div>
              <div className="text-charcoal-secondary pl-5">{bookingProperty?.city || 'San Jose'}, CA</div>
            </div>

            <div className="space-y-1">
              <span className="text-charcoal-secondary font-medium">Job Scope</span>
              <p className="text-charcoal-secondary line-clamp-2">
                {upcomingBooking.description}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 flex flex-wrap items-center justify-between gap-3">
            <Link
              to={`/portal/requests/${upcomingBooking.id}`}
              className="text-xs font-bold text-forest hover:text-forest-dark underline flex items-center gap-1"
            >
              <span>View Full Request Timeline</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setRescheduleModalOpen(true)}
                className="px-3 py-1.5 rounded-brand border border-stone-light text-xs font-semibold text-charcoal hover:bg-ivory transition-colors"
              >
                Reschedule
              </button>

              <button
                onClick={() => setCancelModalOpen(true)}
                className="px-3 py-1.5 rounded-brand border border-status-error/30 text-xs font-semibold text-status-error hover:bg-status-error/10 transition-colors"
              >
                Cancel Request
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-brand-xl p-8 border border-stone-light text-center space-y-3">
          <p className="text-sm text-charcoal-secondary">You currently have no upcoming visits scheduled.</p>
          <Link
            to="/portal/book"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-brand text-xs font-bold bg-forest text-porcelain"
          >
            Schedule a Service Now
          </Link>
        </div>
      )}

      {/* 8.4 & 8.5 RECENT ACTIVITY & QUICK ACTIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Recent Activity Feed */}
        <div className="lg:col-span-8 bg-white rounded-brand-xl p-6 border border-stone-light shadow-card space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-stone-light">
            <h3 className="font-serif text-lg font-bold text-charcoal">
              Recent Activity & Updates
            </h3>
            <span className="text-[11px] text-charcoal-muted">Real-time status</span>
          </div>

          <div className="divide-y divide-stone-light/60">
            {activities.slice(0, 5).map((act) => (
              <div key={act.id} className="py-3.5 first:pt-1 last:pb-1 flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-sage-light flex items-center justify-center text-forest flex-shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-charcoal">{act.title}</h4>
                    <span className="text-[10px] text-charcoal-muted">{act.timestamp}</span>
                  </div>
                  <p className="text-xs text-charcoal-secondary mt-0.5">
                    {act.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Quick Action Shortcuts */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white rounded-brand-xl p-6 border border-stone-light shadow-card space-y-3">
            <h3 className="font-serif text-lg font-bold text-charcoal pb-2 border-b border-stone-light">
              Quick Actions
            </h3>

            <div className="space-y-2">
              <Link
                to="/portal/book"
                className="w-full flex items-center justify-between p-3 rounded-brand bg-porcelain hover:bg-sage-light transition-colors text-xs font-bold text-forest border border-stone-light"
              >
                <span>Book a Service</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/portal/estimates"
                className="w-full flex items-center justify-between p-3 rounded-brand bg-porcelain hover:bg-sage-light transition-colors text-xs font-bold text-charcoal border border-stone-light"
              >
                <span>Request Custom Estimate</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/portal/properties"
                className="w-full flex items-center justify-between p-3 rounded-brand bg-porcelain hover:bg-sage-light transition-colors text-xs font-bold text-charcoal border border-stone-light"
              >
                <span>Manage Properties</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/portal/maintenance"
                className="w-full flex items-center justify-between p-3 rounded-brand bg-porcelain hover:bg-sage-light transition-colors text-xs font-bold text-charcoal border border-stone-light"
              >
                <span>View Maintenance Plan</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

      </div>

      {/* Reschedule Modal */}
      {rescheduleModalOpen && (
        <Modal
          isOpen={true}
          onClose={() => setRescheduleModalOpen(false)}
          title="Reschedule Appointment"
          subtitle={`Reference: ${upcomingBooking?.id}`}
          maxWidth="md"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">Select New Date</label>
              <input
                type="date"
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                className="w-full p-2.5 text-xs rounded-brand border border-stone-light focus:outline-none focus:border-forest"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">Select Time Window</label>
              <select
                value={newTimeSlot}
                onChange={(e) => setNewTimeSlot(e.target.value)}
                className="w-full p-2.5 text-xs rounded-brand border border-stone-light bg-white focus:outline-none focus:border-forest"
              >
                <option value="9:00 AM – 11:00 AM">9:00 AM – 11:00 AM</option>
                <option value="11:00 AM – 1:00 PM">11:00 AM – 1:00 PM</option>
                <option value="1:00 PM – 3:00 PM">1:00 PM – 3:00 PM</option>
                <option value="3:00 PM – 5:00 PM">3:00 PM – 5:00 PM</option>
              </select>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setRescheduleModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-charcoal-secondary"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmReschedule}
                className="px-5 py-2 text-xs font-bold bg-forest text-porcelain rounded-brand shadow-sm"
              >
                Save New Time
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Cancel Modal */}
      {cancelModalOpen && (
        <Modal
          isOpen={true}
          onClose={() => setCancelModalOpen(false)}
          title="Cancel Service Request?"
          subtitle={`Reference: ${upcomingBooking?.id}`}
          maxWidth="sm"
        >
          <div className="space-y-4">
            <p className="text-xs text-charcoal-secondary">
              Are you sure you wish to cancel this appointment? There are no cancellation penalties. You can reschedule or book again at any time.
            </p>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setCancelModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-charcoal-secondary"
              >
                Keep Appointment
              </button>
              <button
                onClick={handleConfirmCancel}
                className="px-5 py-2 text-xs font-bold bg-status-error text-white rounded-brand shadow-sm"
              >
                Confirm Cancellation
              </button>
            </div>
          </div>
        </Modal>
      )}

    </div>
  );
};
