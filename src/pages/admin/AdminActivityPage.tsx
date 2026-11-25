import React, { useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import { Activity, Filter } from 'lucide-react';

export const AdminActivityPage: React.FC = () => {
  const { activityLogs } = useDemo();
  const [roleFilter, setRoleFilter] = useState('ALL');

  const filteredLogs = activityLogs.filter(
    (log) => roleFilter === 'ALL' || log.role === roleFilter
  );

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest font-semibold text-[#747E68]">
            Platform Audit Trail
          </span>
          <h1 className="font-serif text-3xl font-light text-[#243B32] mt-1">
            System Activity Timeline
          </h1>
          <p className="text-xs text-[#747E68]">
            Complete real-time event ledger tracking memberships, bookings, payments, and practitioner updates.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-[#747E68]" />
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-3 py-2 bg-[#F7F5EF] rounded-xl text-xs text-[#30332E] border border-[#EFECE3] focus:outline-none focus:border-[#243B32]"
          >
            <option value="ALL">All Event Roles</option>
            <option value="MEMBER">Member Actions</option>
            <option value="PROVIDER">Provider Actions</option>
            <option value="ADMIN">Admin Actions</option>
            <option value="SYSTEM">System Automations</option>
          </select>
        </div>
      </div>

      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm space-y-4">
        <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[2px] before:bg-[#EFECE3]">
          {filteredLogs.map((log) => (
            <div key={log.id} className="relative group">
              {/* Dot */}
              <div className="absolute -left-[27px] top-1.5 w-3 h-3 rounded-full bg-[#243B32] border-2 border-white" />

              <div className="p-4 bg-[#F7F5EF] rounded-xl border border-[#EFECE3] text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-sm text-[#243B32]">{log.title}</span>
                    <span className="font-mono text-[10px] text-[#747E68] bg-white px-2 py-0.5 rounded border border-[#EFECE3]">
                      {log.type}
                    </span>
                  </div>
                  <span className="text-[10px] text-[#A6B19E]">
                    {new Date(log.timestamp).toLocaleString()}
                  </span>
                </div>

                <p className="text-[#747E68] leading-relaxed pt-1">{log.description}</p>

                <div className="pt-2 text-[10px] text-[#A6B19E] flex items-center space-x-2">
                  <span>Actor: <strong className="text-[#30332E]">{log.user}</strong></span>
                  <span>&bull;</span>
                  <span className="uppercase font-bold tracking-wider">{log.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
