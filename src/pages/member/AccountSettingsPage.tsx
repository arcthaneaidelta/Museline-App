import React, { useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import { User, Mail, Phone, MapPin, Save, Check } from 'lucide-react';

export const AccountSettingsPage: React.FC = () => {
  const { currentMember, showToast } = useDemo();

  const [formData, setFormData] = useState({
    firstName: currentMember.firstName,
    lastName: currentMember.lastName,
    email: currentMember.email,
    phone: currentMember.phone,
    address: currentMember.address || 'Kensington, London',
    notes: currentMember.notes || '',
  });

  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    showToast('Account details updated successfully!');
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm">
        <span className="text-xs uppercase tracking-widest font-semibold text-[#747E68]">
          Member Profile
        </span>
        <h1 className="font-serif text-3xl font-light text-[#243B32] mt-1">
          Account Settings
        </h1>
        <p className="text-xs text-[#747E68]">
          Manage your personal details and treatment preferences.
        </p>
      </div>

      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#747E68] mb-1.5">
                First Name
              </label>
              <input
                type="text"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                className="w-full px-4 py-2.5 bg-[#F7F5EF] rounded-xl text-xs text-[#30332E] border border-[#EFECE3] focus:outline-none focus:border-[#243B32]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#747E68] mb-1.5">
                Last Name
              </label>
              <input
                type="text"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className="w-full px-4 py-2.5 bg-[#F7F5EF] rounded-xl text-xs text-[#30332E] border border-[#EFECE3] focus:outline-none focus:border-[#243B32]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#747E68] mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2.5 bg-[#F7F5EF] rounded-xl text-xs text-[#30332E] border border-[#EFECE3] focus:outline-none focus:border-[#243B32]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#747E68] mb-1.5">
                Phone Number
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-2.5 bg-[#F7F5EF] rounded-xl text-xs text-[#30332E] border border-[#EFECE3] focus:outline-none focus:border-[#243B32]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#747E68] mb-1.5">
              Residential Area / Preferred Region
            </label>
            <input
              type="text"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full px-4 py-2.5 bg-[#F7F5EF] rounded-xl text-xs text-[#30332E] border border-[#EFECE3] focus:outline-none focus:border-[#243B32]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#747E68] mb-1.5">
              Personal Treatment Notes &amp; Sensitivities
            </label>
            <textarea
              rows={3}
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full px-4 py-2.5 bg-[#F7F5EF] rounded-xl text-xs text-[#30332E] border border-[#EFECE3] focus:outline-none focus:border-[#243B32]"
            />
          </div>

          <div className="pt-2 flex items-center space-x-3">
            <button
              type="submit"
              className="px-6 py-3 bg-[#243B32] hover:bg-[#30332E] text-white rounded-full text-xs uppercase tracking-wider font-semibold transition-all shadow-md flex items-center space-x-2"
            >
              {saved ? <Check className="w-4 h-4 text-[#D9C9A9]" /> : <Save className="w-4 h-4" />}
              <span>{saved ? 'Saved Successfully' : 'Save Changes'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
