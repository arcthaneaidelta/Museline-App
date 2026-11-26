import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { Modal } from '../../components/common/Modal';
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  Building, 
  CheckCircle2, 
  ShieldCheck, 
  User, 
  Phone, 
  Mail,
  AlertCircle
} from 'lucide-react';
import { BookingStatus } from '../../types';

export const PortalRequestDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { 
    bookings, 
    services, 
    properties, 
    technicians, 
    rescheduleBooking, 
    cancelBooking 
  } = useStore();

  const booking = bookings.find((b) => b.id === id) || bookings[0];
  const service = services.find((s) => s.id === booking?.serviceId);
  const property = properties.find((p) => p.id === booking?.propertyId);
  const technician = technicians.find((t) => t.id === booking?.assignedTechnicianId);

  // Modals
  const [rescheduleOpen, setRescheduleOpen] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [newDate, setNewDate] = useState('2026-12-14');
  const [newTimeSlot, setNewTimeSlot] = useState('1:00 PM – 3:00 PM');

  if (!booking) {
    return (
      <div className="text-center py-12">
        <p className="text-sm text-charcoal-secondary">Request not found.</p>
        <Link to="/portal/requests" className="text-xs font-bold text-forest underline mt-2 block">
          Back to all requests
        </Link>
      </div>
    );
  }

  // Visual Progression Timeline Steps (PRD Section 12)
  const timelineSteps: BookingStatus[] = [
    'Submitted',
    'Under Review',
    'Confirmed',
    'Technician Assigned',
    'In Progress',
    'Completed'
  ];

  const currentStepIndex = timelineSteps.indexOf(booking.status);

  const handleReschedule = () => {
    rescheduleBooking(booking.id, newDate, newTimeSlot);
    setRescheduleOpen(false);
  };

  const handleCancel = () => {
    cancelBooking(booking.id);
    setCancelOpen(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Back button */}
      <Link 
        to="/portal/requests" 
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-charcoal-secondary hover:text-forest transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to All Service Requests</span>
      </Link>

      {/* Main Request Header Card */}
      <div className="bg-white rounded-brand-xl p-6 sm:p-8 border border-stone-light shadow-card space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-light gap-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-forest">
              Request Ref #{booking.id}
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal mt-0.5">
              {service?.name || 'Home Maintenance Service'}
            </h1>
          </div>

          <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-sage-light text-forest">
            Status: {booking.status}
          </span>
        </div>

        {/* 12.0 CLEAN VISUAL PROGRESSION TIMELINE */}
        <div className="py-4">
          <div className="text-xs font-bold text-charcoal uppercase tracking-wider mb-4">
            Service Progression:
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
            {timelineSteps.map((step, idx) => {
              const isPastOrCurrent = currentStepIndex >= idx;
              const isCurrent = booking.status === step;

              return (
                <div key={step} className="flex flex-col items-center text-center">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold mb-1.5 ${
                    isCurrent
                      ? 'bg-forest text-porcelain shadow-sm ring-2 ring-forest/30'
                      : isPastOrCurrent
                      ? 'bg-sage text-porcelain'
                      : 'bg-porcelain text-charcoal-muted border border-stone-light'
                  }`}>
                    {isPastOrCurrent ? '✓' : idx + 1}
                  </div>
                  <span className={`text-[10px] leading-tight ${
                    isCurrent ? 'font-bold text-forest' : 'text-charcoal-secondary'
                  }`}>
                    {step}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-stone-light text-xs text-charcoal">
          <div>
            <span className="text-charcoal-secondary font-medium">Scheduled Appointment</span>
            <div className="font-bold text-sm text-charcoal mt-1 flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-forest" />
              {booking.scheduledDate}
            </div>
            <div className="text-charcoal-secondary pl-5">{booking.timeSlot}</div>
          </div>

          <div>
            <span className="text-charcoal-secondary font-medium">Service Property</span>
            <div className="font-bold text-sm text-charcoal mt-1 flex items-center gap-1.5">
              <Building className="w-4 h-4 text-forest" />
              {property?.nickname}
            </div>
            <div className="text-charcoal-secondary pl-5">{property?.street}, {property?.city}</div>
          </div>

          <div>
            <span className="text-charcoal-secondary font-medium">Starting Estimate</span>
            <div className="font-bold text-xl text-forest font-serif mt-1">
              ${booking.startingPrice}
            </div>
            <div className="text-charcoal-secondary">
              Payment preference: {booking.paymentPreference === 'pay_after' ? 'Pay after service' : 'Online Demo'}
            </div>
          </div>
        </div>

        {/* Work Description */}
        <div className="p-4 bg-porcelain rounded-brand border border-stone-light text-xs space-y-1">
          <span className="font-bold text-charcoal">Scope of Work Provided:</span>
          <p className="text-charcoal-secondary leading-relaxed">{booking.description}</p>
          {booking.additionalNotes && (
            <p className="text-charcoal-muted pt-1">Notes: {booking.additionalNotes}</p>
          )}
        </div>

        {/* Assigned Technician Profile Drawer / Section */}
        {technician ? (
          <div className="p-5 rounded-brand-lg bg-ivory/60 border border-stone-light flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={technician.avatar}
                alt={technician.name}
                className="w-12 h-12 rounded-full object-cover border border-stone-light"
              />
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-forest">
                  Assigned Lead Technician
                </span>
                <h4 className="font-serif text-base font-bold text-charcoal">{technician.name}</h4>
                <div className="text-xs text-charcoal-secondary flex items-center gap-2">
                  <span>Rating: ★ {technician.rating}</span>
                  <span>•</span>
                  <span>{technician.completedJobs} completed jobs</span>
                </div>
              </div>
            </div>

            <div className="hidden sm:block text-right text-xs text-charcoal-secondary">
              <div className="font-semibold text-charcoal">Contact Dispatch:</div>
              <div>{technician.phone}</div>
            </div>
          </div>
        ) : (
          <div className="p-4 rounded-brand bg-white border border-dashed border-stone-light text-xs text-charcoal-secondary flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-forest" />
            <span>Technician dispatch assignment is currently being scheduled.</span>
          </div>
        )}

        {/* Action Controls */}
        {booking.status !== 'Completed' && booking.status !== 'Cancelled' && (
          <div className="pt-4 border-t border-stone-light flex items-center justify-end gap-3">
            <button
              onClick={() => setRescheduleOpen(true)}
              className="px-4 py-2 rounded-brand border border-stone-light text-xs font-semibold text-charcoal hover:bg-ivory"
            >
              Reschedule Time
            </button>
            <button
              onClick={() => setCancelOpen(true)}
              className="px-4 py-2 rounded-brand border border-status-error/30 text-xs font-semibold text-status-error hover:bg-status-error/10"
            >
              Cancel Request
            </button>
          </div>
        )}
      </div>

      {/* Reschedule Modal */}
      {rescheduleOpen && (
        <Modal
          isOpen={true}
          onClose={() => setRescheduleOpen(false)}
          title="Reschedule Service"
          subtitle={`Reference: ${booking.id}`}
        >
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">New Date</label>
              <input
                type="date"
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                className="w-full p-2.5 text-xs rounded border border-stone-light"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">New Time Slot</label>
              <select
                value={newTimeSlot}
                onChange={(e) => setNewTimeSlot(e.target.value)}
                className="w-full p-2.5 text-xs rounded border border-stone-light bg-white"
              >
                <option value="9:00 AM – 11:00 AM">9:00 AM – 11:00 AM</option>
                <option value="11:00 AM – 1:00 PM">11:00 AM – 1:00 PM</option>
                <option value="1:00 PM – 3:00 PM">1:00 PM – 3:00 PM</option>
                <option value="3:00 PM – 5:00 PM">3:00 PM – 5:00 PM</option>
              </select>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setRescheduleOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-charcoal-secondary"
              >
                Cancel
              </button>
              <button
                onClick={handleReschedule}
                className="px-5 py-2 text-xs font-bold bg-forest text-porcelain rounded"
              >
                Confirm Reschedule
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Cancel Modal */}
      {cancelOpen && (
        <Modal
          isOpen={true}
          onClose={() => setCancelOpen(false)}
          title="Cancel Service?"
          subtitle={`Reference: ${booking.id}`}
        >
          <div className="space-y-4">
            <p className="text-xs text-charcoal-secondary">
              Are you sure you wish to cancel this appointment? There are no cancellation fees.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setCancelOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-charcoal-secondary"
              >
                Keep
              </button>
              <button
                onClick={handleCancel}
                className="px-5 py-2 text-xs font-bold bg-status-error text-white rounded"
              >
                Confirm Cancel
              </button>
            </div>
          </div>
        </Modal>
      )}

    </div>
  );
};
