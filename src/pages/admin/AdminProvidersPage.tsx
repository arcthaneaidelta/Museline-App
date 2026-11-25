import React, { useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import { Sparkles, MapPin, Star, Power, CheckCircle2, Clock } from 'lucide-react';

export const AdminProvidersPage: React.FC = () => {
  const { providers, toggleProviderStatus, bookings } = useDemo();

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm">
        <span className="text-xs uppercase tracking-widest font-semibold text-[#747E68]">
          Practitioner Network
        </span>
        <h1 className="font-serif text-3xl font-light text-[#243B32] mt-1">
          Provider Management
        </h1>
        <p className="text-xs text-[#747E68]">
          Monitor verified independent wellness providers, studio statuses, and appointment volume.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-[#EFECE3] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F7F5EF] text-[#747E68] uppercase text-[10px] tracking-wider font-semibold border-b border-[#EFECE3]">
              <tr>
                <th className="p-4">Practitioner</th>
                <th className="p-4">Category</th>
                <th className="p-4">Studio Location</th>
                <th className="p-4">Rating</th>
                <th className="p-4">Active Sessions</th>
                <th className="p-4">Platform Status</th>
                <th className="p-4 text-right">Toggle Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFECE3]">
              {providers.map((p) => {
                const upcomingCount = bookings.filter(
                  (b) => b.providerId === p.id && b.status === 'UPCOMING'
                ).length;

                return (
                  <tr key={p.id} className="hover:bg-[#F7F5EF]/60 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-9 h-9 rounded-full overflow-hidden bg-[#EFECE3] shrink-0">
                          <img src={p.avatar} alt={p.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="font-semibold text-xs text-[#243B32]">{p.name}</p>
                          <span className="font-mono text-[10px] text-[#A6B19E]">{p.id}</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-[#30332E] font-medium">{p.category}</td>
                    <td className="p-4 text-[#747E68]">{p.location}</td>
                    <td className="p-4">
                      <div className="flex items-center space-x-1 text-[#30332E] font-bold">
                        <Star className="w-3.5 h-3.5 fill-current text-amber-500" />
                        <span>{p.rating.toFixed(2)}</span>
                      </div>
                    </td>
                    <td className="p-4 font-semibold text-[#243B32]">{upcomingCount} sessions</td>
                    <td className="p-4">
                      <span
                        className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                          p.status === 'ACTIVE'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => toggleProviderStatus(p.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                          p.status === 'ACTIVE'
                            ? 'bg-rose-50 text-rose-700 hover:bg-rose-100'
                            : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                        }`}
                      >
                        {p.status === 'ACTIVE' ? 'Deactivate' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
