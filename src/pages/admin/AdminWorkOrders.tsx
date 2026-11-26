import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Modal } from '../../components/common/Modal';
import { 
  ClipboardList, 
  Search, 
  Plus, 
  HardHat, 
  AlertCircle, 
  CheckCircle2, 
  Building,
  Calendar
} from 'lucide-react';
import { WorkOrder, WorkOrderPriority, WorkOrderStatus } from '../../types';

export const AdminWorkOrders: React.FC = () => {
  const { 
    workOrders, 
    customers, 
    services, 
    properties, 
    technicians, 
    updateWorkOrder, 
    assignTechnicianToWorkOrder 
  } = useStore();

  const [search, setSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [selectedWO, setSelectedWO] = useState<WorkOrder | null>(null);

  const filteredOrders = workOrders.filter((wo) => {
    const matchesPriority = priorityFilter === 'All' || wo.priority === priorityFilter;
    const matchesSearch = wo.id.toLowerCase().includes(search.toLowerCase()) ||
      wo.workDescription.toLowerCase().includes(search.toLowerCase());
    return matchesPriority && matchesSearch;
  });

  return (
    <div className="space-y-6">
      
      {/* 14.6 WORK ORDER MANAGEMENT HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-stone-light">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
            Operational Work Orders
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-secondary mt-0.5">
            Internal task tracking, priority levels, technician dispatch logs, and job completion notes.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-brand-lg border border-stone-light shadow-subtle flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold">
        <div className="flex items-center gap-1.5">
          <span className="text-charcoal-secondary">Priority:</span>
          {['All', 'Urgent', 'High', 'Normal', 'Low'].map((pr) => (
            <button
              key={pr}
              onClick={() => setPriorityFilter(pr)}
              className={`px-2.5 py-1 rounded transition-colors ${
                priorityFilter === pr ? 'bg-forest text-porcelain' : 'text-charcoal-secondary hover:bg-ivory'
              }`}
            >
              {pr}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-charcoal-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search work orders..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded border border-stone-light focus:outline-none"
          />
        </div>
      </div>

      {/* Work Orders Table */}
      <div className="bg-white rounded-brand-xl border border-stone-light shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-porcelain border-b border-stone-light text-charcoal-secondary font-semibold">
                <th className="py-3 px-4">WO #</th>
                <th className="py-3 px-4">Linked Booking</th>
                <th className="py-3 px-4">Customer & Property</th>
                <th className="py-3 px-4">Priority</th>
                <th className="py-3 px-4">Technician</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-light/60 text-charcoal">
              {filteredOrders.map((wo) => {
                const cust = customers.find((c) => c.id === wo.customerId);
                const prop = properties.find((p) => p.id === wo.propertyId);
                const tech = technicians.find((t) => t.id === wo.assignedTechnicianId);

                return (
                  <tr key={wo.id} className="hover:bg-ivory/40 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-forest">{wo.id}</td>
                    <td className="py-3.5 px-4 text-charcoal-secondary font-mono">{wo.bookingId || 'Direct WO'}</td>
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-charcoal">{cust?.firstName} {cust?.lastName}</div>
                      <div className="text-[11px] text-charcoal-muted">{prop?.street}, {prop?.city}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        wo.priority === 'Urgent'
                          ? 'bg-status-error/15 text-status-error'
                          : wo.priority === 'High'
                          ? 'bg-sand text-charcoal font-bold'
                          : 'bg-porcelain text-charcoal-secondary border border-stone-light'
                      }`}>
                        {wo.priority}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <select
                        value={wo.assignedTechnicianId || ''}
                        onChange={(e) => assignTechnicianToWorkOrder(wo.id, e.target.value)}
                        className="p-1 text-xs rounded border border-stone-light bg-white focus:outline-none"
                      >
                        <option value="">Unassigned</option>
                        {technicians.map((t) => (
                          <option key={t.id} value={t.id}>{t.name}</option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3.5 px-4">
                      <select
                        value={wo.status}
                        onChange={(e) => updateWorkOrder(wo.id, { status: e.target.value as WorkOrderStatus })}
                        className="p-1 text-xs rounded border border-stone-light bg-porcelain font-semibold"
                      >
                        <option value="New">New</option>
                        <option value="Assigned">Assigned</option>
                        <option value="Scheduled">Scheduled</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                        <option value="On Hold">On Hold</option>
                      </select>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => setSelectedWO(wo)}
                        className="px-2.5 py-1 text-xs font-bold text-forest underline hover:opacity-80"
                      >
                        Inspect Details
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Work Order Detail Modal */}
      {selectedWO && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedWO(null)}
          title={`Work Order ${selectedWO.id}`}
          subtitle={`Created on ${selectedWO.createdAt} • Priority: ${selectedWO.priority}`}
          maxWidth="lg"
        >
          <div className="space-y-4 text-xs">
            <div className="p-4 bg-porcelain rounded-brand border border-stone-light space-y-2">
              <span className="font-bold text-charcoal uppercase tracking-wider block">Scope Description:</span>
              <p className="text-charcoal leading-relaxed">{selectedWO.workDescription}</p>
            </div>

            <div>
              <label className="block font-bold text-charcoal mb-1">Internal Operations Notes:</label>
              <textarea
                rows={3}
                defaultValue={selectedWO.internalNotes}
                onBlur={(e) => updateWorkOrder(selectedWO.id, { internalNotes: e.target.value })}
                className="w-full p-2.5 rounded border border-stone-light focus:outline-none focus:border-forest"
              />
              <span className="text-[10px] text-charcoal-muted">Saves automatically on blur.</span>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSelectedWO(null)}
                className="px-5 py-2 bg-charcoal text-porcelain font-bold rounded-brand"
              >
                Close
              </button>
            </div>
          </div>
        </Modal>
      )}

    </div>
  );
};
