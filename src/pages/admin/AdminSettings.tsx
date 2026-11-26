import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Settings, RotateCcw, ShieldCheck, MapPin, Building, Plus, Trash2 } from 'lucide-react';

export const AdminSettings: React.FC = () => {
  const { 
    companySettings, 
    updateCompanySettings, 
    resetDemoData 
  } = useStore();

  const [settings, setSettings] = useState(companySettings);
  const [newArea, setNewArea] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateCompanySettings(settings);
  };

  const handleAddArea = () => {
    if (newArea && !settings.serviceAreas.includes(newArea)) {
      setSettings({
        ...settings,
        serviceAreas: [...settings.serviceAreas, newArea]
      });
      setNewArea('');
    }
  };

  const handleRemoveArea = (area: string) => {
    setSettings({
      ...settings,
      serviceAreas: settings.serviceAreas.filter((a) => a !== area)
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      {/* 14.11 & 23 SETTINGS & DEMO RESET HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-stone-light">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
            Operations Settings & Demo State
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-secondary mt-0.5">
            Configure business information, California service hubs, and demo persistence controls.
          </p>
        </div>

        <button
          onClick={resetDemoData}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-brand text-xs font-bold bg-status-warning/20 text-status-warning border border-status-warning/40 hover:bg-status-warning hover:text-white transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset All Demo Data</span>
        </button>
      </div>

      {/* Main Settings Form */}
      <form onSubmit={handleSave} className="bg-white rounded-brand-xl p-8 border border-stone-light shadow-card space-y-6 text-xs">
        <h3 className="font-serif text-xl font-bold text-charcoal pb-2 border-b border-stone-light">
          Company Profile & Operations Info
        </h3>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-bold text-charcoal mb-1">Company Trade Name</label>
            <input
              type="text"
              value={settings.companyName}
              onChange={(e) => setSettings({ ...settings, companyName: e.target.value })}
              className="w-full p-2.5 rounded border border-stone-light focus:outline-none focus:border-forest"
            />
          </div>

          <div>
            <label className="block font-bold text-charcoal mb-1">Brand Tagline</label>
            <input
              type="text"
              value={settings.tagline}
              onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
              className="w-full p-2.5 rounded border border-stone-light"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-bold text-charcoal mb-1">Primary Dispatch Phone</label>
            <input
              type="tel"
              value={settings.phone}
              onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
              className="w-full p-2.5 rounded border border-stone-light"
            />
          </div>

          <div>
            <label className="block font-bold text-charcoal mb-1">Support Email</label>
            <input
              type="email"
              value={settings.email}
              onChange={(e) => setSettings({ ...settings, email: e.target.value })}
              className="w-full p-2.5 rounded border border-stone-light"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block font-bold text-charcoal mb-1">Street Address</label>
            <input
              type="text"
              value={settings.address}
              onChange={(e) => setSettings({ ...settings, address: e.target.value })}
              className="w-full p-2.5 rounded border border-stone-light"
            />
          </div>

          <div>
            <label className="block font-bold text-charcoal mb-1">City & State</label>
            <input
              type="text"
              value={`${settings.city}, ${settings.state}`}
              disabled
              className="w-full p-2.5 rounded border border-stone-light bg-stone-light/30"
            />
          </div>

          <div>
            <label className="block font-bold text-charcoal mb-1">ZIP Code</label>
            <input
              type="text"
              value={settings.zipCode}
              onChange={(e) => setSettings({ ...settings, zipCode: e.target.value })}
              className="w-full p-2.5 rounded border border-stone-light"
            />
          </div>
        </div>

        <div>
          <label className="block font-bold text-charcoal mb-1">Operating Hours</label>
          <input
            type="text"
            value={settings.businessHours}
            onChange={(e) => setSettings({ ...settings, businessHours: e.target.value })}
            className="w-full p-2.5 rounded border border-stone-light"
          />
        </div>

        {/* California Service Areas Tag Management */}
        <div className="pt-4 border-t border-stone-light space-y-3">
          <label className="block font-bold text-charcoal uppercase tracking-wider">
            Active California Service Hubs:
          </label>
          <div className="flex flex-wrap gap-2">
            {settings.serviceAreas.map((area) => (
              <span key={area} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-porcelain border border-stone-light font-semibold text-charcoal">
                <span>{area}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveArea(area)}
                  className="hover:text-status-error"
                >
                  ✕
                </button>
              </span>
            ))}
          </div>

          <div className="flex gap-2 max-w-sm pt-1">
            <input
              type="text"
              placeholder="Add city or region (e.g. Napa Valley)..."
              value={newArea}
              onChange={(e) => setNewArea(e.target.value)}
              className="p-2 text-xs rounded border border-stone-light flex-1"
            />
            <button
              type="button"
              onClick={handleAddArea}
              className="px-4 py-2 bg-forest text-porcelain rounded font-bold"
            >
              Add Area
            </button>
          </div>
        </div>

        <div className="pt-4 border-t border-stone-light flex justify-end">
          <button
            type="submit"
            className="px-6 py-2.5 bg-forest text-porcelain font-bold rounded-brand hover:bg-forest-hover shadow-sm"
          >
            Save Operations Settings
          </button>
        </div>
      </form>

    </div>
  );
};
