import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { Calendar, Clock, Building, ArrowRight, CheckCircle2, Search, Filter } from 'lucide-react';

export const PortalRequests: React.FC = () => {
  const { activeCustomerId, bookings, services, properties } = useStore();
  const [statusFilter, setStatusFilter] = useState<string>('All');

  const customerBookings = bookings.filter((b) => b.customerId === activeCustomerId);

  const filteredBookings = customerBookings.filter((b) => {
    if (statusFilter === 'All') return true;
    return b.status === statusFilter;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-stone-light">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
            Service Requests & Tracking
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-secondary mt-0.5">
            View status progression, assigned technicians, and appointment dates.
          </p>
        </div>

        <Link
          to="/portal/book"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-brand text-xs font-bold bg-forest text-porcelain hover:bg-forest-hover shadow-sm"
        >
          <span>Book New Service</span>
        </Link>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-1.5 bg-white p-2 rounded-brand border border-stone-light text-xs font-semibold">
        {['All', 'Confirmed', 'Technician Assigned', 'In Progress', 'Completed', 'Cancelled'].map((status) => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            className={`px-3 py-1.5 rounded transition-colors ${
              statusFilter === status
                ? 'bg-forest text-porcelain'
                : 'text-charcoal-secondary hover:text-charcoal hover:bg-ivory'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Requests List */}
      <div className="space-y-4">
        {filteredBookings.length === 0 ? (
          <div className="bg-white rounded-brand-xl p-12 border border-stone-light text-center space-y-2">
            <h3 className="font-serif text-lg font-bold text-charcoal">No service requests found</h3>
            <p className="text-xs text-charcoal-secondary">There are no records matching your selected filter.</p>
          </div>
        ) : (
          filteredBookings.map((booking) => {
            const service = services.find((s) => s.id === booking.serviceId);
            const property = properties.find((p) => p.id === booking.propertyId);

            return (
              <div
                key={booking.id}
                className="bg-white rounded-brand-xl p-6 border border-stone-light shadow-card hover:border-forest/40 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-forest uppercase tracking-wider">
                      #{booking.id}
                    </span>
                    <span className="text-charcoal-muted">•</span>
                    <span className="text-xs text-charcoal-secondary">
                      Created {booking.createdAt}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-charcoal truncate">
                    {service?.name || 'Home Maintenance'}
                  </h3>

                  <p className="text-xs text-charcoal-secondary line-clamp-1">
                    {booking.description}
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-charcoal">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-forest" />
                      <span>{booking.scheduledDate}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-forest" />
                      <span>{booking.timeSlot}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Building className="w-3.5 h-3.5 text-forest" />
                      <span>{property?.nickname || 'Property'}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full md:w-auto justify-between border-t md:border-t-0 pt-3 md:pt-0 border-stone-light/60">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    booking.status === 'Completed'
                      ? 'bg-sage-light text-forest'
                      : booking.status === 'In Progress'
                      ? 'bg-sand text-charcoal font-bold'
                      : booking.status === 'Cancelled'
                      ? 'bg-status-error/15 text-status-error'
                      : 'bg-forest-light/20 text-forest'
                  }`}>
                    {booking.status}
                  </span>

                  <Link
                    to={`/portal/requests/${booking.id}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-forest hover:text-forest-dark transition-colors"
                  >
                    <span>View Timeline</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })
        )}
      </div>

    </div>
  );
};
