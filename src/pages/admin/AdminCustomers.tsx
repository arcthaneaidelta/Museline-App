import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Modal } from '../../components/common/Modal';
import { 
  Users, 
  Search, 
  Plus, 
  Eye, 
  Edit2, 
  Building, 
  Calendar, 
  CreditCard, 
  ShieldCheck, 
  Mail, 
  Phone 
} from 'lucide-react';
import { Customer } from '../../types';

export const AdminCustomers: React.FC = () => {
  const { 
    customers, 
    properties, 
    bookings, 
    subscriptions, 
    payments, 
    addToast 
  } = useStore();

  const [search, setSearch] = useState('');
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);
  const [addModalOpen, setAddModalOpen] = useState(false);

  // New Customer Form State
  const [newCust, setNewCust] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    notes: ''
  });

  const filteredCustomers = customers.filter((c) => {
    const fullName = `${c.firstName} ${c.lastName}`.toLowerCase();
    const query = search.toLowerCase();
    return fullName.includes(query) || c.email.toLowerCase().includes(query) || c.phone.includes(query);
  });

  const viewingCustomer = customers.find((c) => c.id === selectedCustomerId);
  const viewingProperties = properties.filter((p) => p.customerId === selectedCustomerId);
  const viewingBookings = bookings.filter((b) => b.customerId === selectedCustomerId);
  const viewingSub = subscriptions.find((s) => s.customerId === selectedCustomerId && s.status === 'Active');
  const viewingPayments = payments.filter((p) => p.customerId === selectedCustomerId);

  const handleAddCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCust.firstName || !newCust.email) return;

    addToast({
      type: 'success',
      title: 'Customer Added',
      message: `${newCust.firstName} ${newCust.lastName} enrolled in database.`
    });
    setAddModalOpen(false);
    setNewCust({ firstName: '', lastName: '', email: '', phone: '', notes: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-stone-light">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
            Customer Directory
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-secondary mt-0.5">
            Manage California residential accounts, property portfolios, and booking histories.
          </p>
        </div>

        <button
          onClick={() => setAddModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-brand text-xs font-bold bg-forest text-porcelain hover:bg-forest-hover shadow-sm"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Customer</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-brand-lg border border-stone-light shadow-subtle flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-charcoal-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by name, email, phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-brand border border-stone-light focus:outline-none focus:border-forest"
          />
        </div>

        <span className="text-xs font-semibold text-charcoal-secondary">
          Showing {filteredCustomers.length} of {customers.length} Customers
        </span>
      </div>

      {/* Customers Table */}
      <div className="bg-white rounded-brand-xl border border-stone-light shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-porcelain border-b border-stone-light text-charcoal-secondary font-semibold">
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Contact Info</th>
                <th className="py-3 px-4">Properties</th>
                <th className="py-3 px-4">Care Plan</th>
                <th className="py-3 px-4">Enrolled Date</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-light/60 text-charcoal">
              {filteredCustomers.map((c) => {
                const props = properties.filter((p) => p.customerId === c.id);
                const sub = subscriptions.find((s) => s.customerId === c.id && s.status === 'Active');

                return (
                  <tr key={c.id} className="hover:bg-ivory/40 transition-colors">
                    <td className="py-3.5 px-4 font-bold">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={c.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'}
                          alt={c.firstName}
                          className="w-8 h-8 rounded-full object-cover border border-stone-light"
                        />
                        <div>
                          <div>{c.firstName} {c.lastName}</div>
                          <span className="text-[10px] text-charcoal-muted uppercase">{c.id}</span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-charcoal-secondary">
                      <div>{c.email}</div>
                      <div className="text-[11px] text-charcoal-muted">{c.phone}</div>
                    </td>

                    <td className="py-3.5 px-4 font-medium">
                      {props.length} {props.length === 1 ? 'Residence' : 'Residences'}
                    </td>

                    <td className="py-3.5 px-4">
                      {sub ? (
                        <span className="text-[10px] font-bold bg-sage-light text-forest px-2 py-0.5 rounded">
                          {sub.planName}
                        </span>
                      ) : (
                        <span className="text-[10px] text-charcoal-muted">None</span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-charcoal-secondary">{c.createdAt}</td>

                    <td className="py-3.5 px-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        c.status === 'active' ? 'bg-sage-light text-forest' : 'bg-stone-light text-charcoal-secondary'
                      }`}>
                        {c.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => setSelectedCustomerId(c.id)}
                        className="px-3 py-1 rounded bg-porcelain hover:bg-forest hover:text-porcelain text-xs font-semibold transition-colors border border-stone-light"
                      >
                        Inspect Dossier
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Dossier Drawer Modal */}
      {viewingCustomer && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedCustomerId(null)}
          title={`${viewingCustomer.firstName} ${viewingCustomer.lastName}`}
          subtitle={`Customer ID: ${viewingCustomer.id} • Registered ${viewingCustomer.createdAt}`}
          maxWidth="2xl"
        >
          <div className="space-y-6">
            {/* Contact & Notes Header */}
            <div className="grid grid-cols-2 gap-4 p-4 bg-porcelain rounded-brand border border-stone-light text-xs">
              <div>
                <span className="text-charcoal-muted uppercase font-bold block mb-1">Contact:</span>
                <div className="font-bold text-sm text-charcoal">{viewingCustomer.email}</div>
                <div className="text-charcoal-secondary">{viewingCustomer.phone}</div>
              </div>
              <div>
                <span className="text-charcoal-muted uppercase font-bold block mb-1">Internal Notes:</span>
                <p className="text-charcoal-secondary italic">
                  {viewingCustomer.notes || 'No special notes recorded.'}
                </p>
              </div>
            </div>

            {/* Properties List */}
            <div className="space-y-2">
              <h4 className="font-bold text-xs text-charcoal uppercase tracking-wider flex items-center gap-1.5">
                <Building className="w-4 h-4 text-forest" />
                <span>Enrolled Properties ({viewingProperties.length}):</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {viewingProperties.map((p) => (
                  <div key={p.id} className="p-3 bg-white rounded border border-stone-light">
                    <div className="font-bold text-charcoal">{p.nickname}</div>
                    <div className="text-charcoal-secondary">{p.street}, {p.city} {p.zipCode}</div>
                    {p.accessInstructions && (
                      <div className="text-[11px] text-charcoal-muted mt-1">Code: {p.accessInstructions}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Booking History */}
            <div className="space-y-2">
              <h4 className="font-bold text-xs text-charcoal uppercase tracking-wider flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-forest" />
                <span>Service Request History ({viewingBookings.length}):</span>
              </h4>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {viewingBookings.map((b) => (
                  <div key={b.id} className="p-2.5 rounded bg-porcelain border border-stone-light text-xs flex items-center justify-between">
                    <div>
                      <span className="font-bold text-forest">#{b.id}</span> • {b.scheduledDate} ({b.timeSlot})
                      <div className="text-charcoal-secondary truncate max-w-sm">{b.description}</div>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-sage-light text-forest">
                      {b.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSelectedCustomerId(null)}
                className="px-4 py-2 bg-charcoal text-porcelain text-xs font-bold rounded-brand"
              >
                Close Dossier
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Add Customer Modal */}
      {addModalOpen && (
        <Modal
          isOpen={true}
          onClose={() => setAddModalOpen(false)}
          title="Add Customer Account"
          maxWidth="md"
        >
          <form onSubmit={handleAddCustomer} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-charcoal mb-1">First Name *</label>
                <input
                  type="text"
                  required
                  value={newCust.firstName}
                  onChange={(e) => setNewCust({ ...newCust, firstName: e.target.value })}
                  className="w-full p-2 text-xs rounded border border-stone-light"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-charcoal mb-1">Last Name *</label>
                <input
                  type="text"
                  required
                  value={newCust.lastName}
                  onChange={(e) => setNewCust({ ...newCust, lastName: e.target.value })}
                  className="w-full p-2 text-xs rounded border border-stone-light"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">Email Address *</label>
              <input
                type="email"
                required
                value={newCust.email}
                onChange={(e) => setNewCust({ ...newCust, email: e.target.value })}
                className="w-full p-2 text-xs rounded border border-stone-light"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">Phone Number *</label>
              <input
                type="tel"
                required
                value={newCust.phone}
                onChange={(e) => setNewCust({ ...newCust, phone: e.target.value })}
                className="w-full p-2 text-xs rounded border border-stone-light"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">Internal Notes</label>
              <textarea
                rows={2}
                value={newCust.notes}
                onChange={(e) => setNewCust({ ...newCust, notes: e.target.value })}
                className="w-full p-2 text-xs rounded border border-stone-light"
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
                className="px-4 py-2 text-xs text-charcoal-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-bold bg-forest text-porcelain rounded-brand"
              >
                Enroll Customer
              </button>
            </div>
          </form>
        </Modal>
      )}

    </div>
  );
};
