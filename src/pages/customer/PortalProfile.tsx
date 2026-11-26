import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { User, Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react';

export const PortalProfile: React.FC = () => {
  const { activeCustomerId, customers, addToast } = useStore();
  const customer = customers.find((c) => c.id === activeCustomerId) || customers[0];

  const [formData, setFormData] = useState({
    firstName: customer.firstName,
    lastName: customer.lastName,
    email: customer.email,
    phone: customer.phone,
    notes: customer.notes || ''
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    addToast({
      type: 'success',
      title: 'Profile Saved',
      message: 'Your personal preferences have been updated.'
    });
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="pb-2 border-b border-stone-light">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
          Profile & Preferences
        </h1>
        <p className="text-xs sm:text-sm text-charcoal-secondary mt-0.5">
          Manage your account contact details and appointment notes.
        </p>
      </div>

      <div className="bg-white rounded-brand-xl p-8 border border-stone-light shadow-card">
        <form onSubmit={handleSave} className="space-y-4">
          <div className="flex items-center gap-4 pb-4 border-b border-stone-light">
            <img
              src={customer.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}
              alt={customer.firstName}
              className="w-14 h-14 rounded-full object-cover border border-stone-light"
            />
            <div>
              <h3 className="font-bold text-base text-charcoal">
                {customer.firstName} {customer.lastName}
              </h3>
              <p className="text-xs text-charcoal-secondary">
                Customer ID: {customer.id} • California Member
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">First Name</label>
              <input
                type="text"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                className="w-full text-xs p-2.5 rounded-brand border border-stone-light focus:outline-none focus:border-forest"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">Last Name</label>
              <input
                type="text"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className="w-full text-xs p-2.5 rounded-brand border border-stone-light focus:outline-none focus:border-forest"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full text-xs p-2.5 rounded-brand border border-stone-light focus:outline-none focus:border-forest"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">Phone Number</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full text-xs p-2.5 rounded-brand border border-stone-light focus:outline-none focus:border-forest"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-charcoal mb-1">
              General Dispatch & Property Notes
            </label>
            <textarea
              rows={3}
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="e.g. Preferred morning appointments, dogs kept in yard..."
              className="w-full text-xs p-2.5 rounded-brand border border-stone-light focus:outline-none focus:border-forest"
            />
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 bg-forest text-porcelain text-xs font-bold rounded-brand hover:bg-forest-hover shadow-sm"
            >
              Save Profile Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
