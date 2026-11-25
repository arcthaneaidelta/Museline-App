import React, { useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import { UserCheck, Save, Check, Plus, Trash2 } from 'lucide-react';

export const ProviderProfileEditorPage: React.FC = () => {
  const { currentProvider, updateProviderProfile } = useDemo();

  const [name, setName] = useState(currentProvider.name);
  const [title, setTitle] = useState(currentProvider.title);
  const [location, setLocation] = useState(currentProvider.location);
  const [bio, setBio] = useState(currentProvider.bio);
  const [quote, setQuote] = useState(currentProvider.quote || '');
  const [services, setServices] = useState(currentProvider.services);

  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProviderProfile(currentProvider.id, {
      name,
      title,
      location,
      bio,
      quote,
      services,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleServiceChange = (index: number, field: string, value: any) => {
    const updated = [...services];
    updated[index] = { ...updated[index], [field]: value };
    setServices(updated);
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm">
        <span className="text-xs uppercase tracking-widest font-semibold text-[#747E68]">
          Public Presence
        </span>
        <h1 className="font-serif text-3xl font-light text-[#243B32] mt-1">
          Provider Profile &amp; Services Management
        </h1>
        <p className="text-xs text-[#747E68]">
          Modifying your details here immediately updates your public showcase and profile page.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        {/* Basic Info */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm space-y-4">
          <h2 className="font-serif text-xl font-normal text-[#243B32]">
            Practitioner Biography &amp; Details
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-[#747E68] mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#F7F5EF] rounded-xl text-xs text-[#30332E] border border-[#EFECE3] focus:outline-none focus:border-[#243B32]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#747E68] mb-1">
                Professional Title &amp; Modality
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#F7F5EF] rounded-xl text-xs text-[#30332E] border border-[#EFECE3] focus:outline-none focus:border-[#243B32]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-[#747E68] mb-1">
              Studio Location
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-4 py-2.5 bg-[#F7F5EF] rounded-xl text-xs text-[#30332E] border border-[#EFECE3] focus:outline-none focus:border-[#243B32]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-[#747E68] mb-1">
              Biography &amp; Background
            </label>
            <textarea
              rows={4}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full px-4 py-2.5 bg-[#F7F5EF] rounded-xl text-xs text-[#30332E] border border-[#EFECE3] focus:outline-none focus:border-[#243B32]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-[#747E68] mb-1">
              Personal Philosophy Quote
            </label>
            <input
              type="text"
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              className="w-full px-4 py-2.5 bg-[#F7F5EF] rounded-xl text-xs text-[#30332E] border border-[#EFECE3] focus:outline-none focus:border-[#243B32]"
            />
          </div>
        </div>

        {/* Services / Therapies Offered */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-serif text-xl font-normal text-[#243B32]">
                Therapy Services &amp; Fees
              </h2>
              <p className="text-xs text-[#747E68]">
                Configure duration and fee for each session type.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {services.map((s, idx) => (
              <div
                key={s.id}
                className="p-5 bg-[#F7F5EF] rounded-xl border border-[#EFECE3] space-y-3"
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <div className="sm:col-span-6">
                    <label className="block text-[10px] font-semibold uppercase text-[#747E68] mb-1">
                      Therapy Name
                    </label>
                    <input
                      type="text"
                      value={s.name}
                      onChange={(e) => handleServiceChange(idx, 'name', e.target.value)}
                      className="w-full px-3 py-2 bg-white rounded-lg text-xs font-medium text-[#243B32] border border-[#EFECE3]"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block text-[10px] font-semibold uppercase text-[#747E68] mb-1">
                      Duration (Mins)
                    </label>
                    <input
                      type="number"
                      value={s.duration}
                      onChange={(e) =>
                        handleServiceChange(idx, 'duration', parseInt(e.target.value) || 0)
                      }
                      className="w-full px-3 py-2 bg-white rounded-lg text-xs font-medium text-[#243B32] border border-[#EFECE3]"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block text-[10px] font-semibold uppercase text-[#747E68] mb-1">
                      Illustrative Fee (£)
                    </label>
                    <input
                      type="number"
                      value={s.price}
                      onChange={(e) =>
                        handleServiceChange(idx, 'price', parseInt(e.target.value) || 0)
                      }
                      className="w-full px-3 py-2 bg-white rounded-lg text-xs font-medium text-[#243B32] border border-[#EFECE3]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold uppercase text-[#747E68] mb-1">
                    Therapy Description
                  </label>
                  <input
                    type="text"
                    value={s.description}
                    onChange={(e) => handleServiceChange(idx, 'description', e.target.value)}
                    className="w-full px-3 py-2 bg-white rounded-lg text-xs text-[#747E68] border border-[#EFECE3]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-8 py-3.5 bg-[#243B32] hover:bg-[#30332E] text-white rounded-full text-xs uppercase tracking-[0.2em] font-semibold transition-all shadow-md flex items-center space-x-2"
          >
            {saved ? <Check className="w-4 h-4 text-[#D9C9A9]" /> : <Save className="w-4 h-4" />}
            <span>{saved ? 'Changes Saved Live!' : 'Save & Publish Changes'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
