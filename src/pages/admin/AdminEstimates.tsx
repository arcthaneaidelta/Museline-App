import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Modal } from '../../components/common/Modal';
import { 
  FileText, 
  Search, 
  DollarSign, 
  CheckCircle2, 
  Clock, 
  Building, 
  Eye, 
  Sparkles,
  Calculator
} from 'lucide-react';
import { EstimateRequest } from '../../types';

export const AdminEstimates: React.FC = () => {
  const { 
    estimates, 
    customers, 
    properties, 
    prepareEstimate 
  } = useStore();

  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedEstimate, setSelectedEstimate] = useState<EstimateRequest | null>(null);

  // Prepare Estimate Calculator Form State (PRD Section 14.8)
  const [estimateCalc, setEstimateCalc] = useState({
    labor: 1850,
    materials: 1420,
    additionalCosts: 180,
    discount: 150,
    completionTime: '3 business days',
    notes: 'Architectural grade heart redwood, Simpson Strong-Tie post anchors, and California seismic fastening.'
  });

  const totalCalculated = estimateCalc.labor + estimateCalc.materials + estimateCalc.additionalCosts - estimateCalc.discount;

  const filteredEstimates = estimates.filter((e) => {
    if (statusFilter === 'All') return true;
    return e.status === statusFilter;
  });

  const handleOpenPrepare = (est: EstimateRequest) => {
    setSelectedEstimate(est);
    if (est.preparedEstimate) {
      setEstimateCalc({
        labor: est.preparedEstimate.labor,
        materials: est.preparedEstimate.materials,
        additionalCosts: est.preparedEstimate.additionalCosts,
        discount: est.preparedEstimate.discount,
        completionTime: est.preparedEstimate.estimatedCompletionTime,
        notes: est.preparedEstimate.notes
      });
    }
  };

  const handleGenerateEstimate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEstimate) return;

    prepareEstimate(selectedEstimate.id, {
      labor: Number(estimateCalc.labor),
      materials: Number(estimateCalc.materials),
      additionalCosts: Number(estimateCalc.additionalCosts),
      discount: Number(estimateCalc.discount),
      total: totalCalculated,
      estimatedCompletionTime: estimateCalc.completionTime,
      notes: estimateCalc.notes,
      preparedAt: new Date().toISOString().split('T')[0]
    });

    setSelectedEstimate(null);
  };

  return (
    <div className="space-y-6">
      
      {/* 14.8 ESTIMATE MANAGEMENT HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-stone-light">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
            Custom Estimate Requests & Proposals
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-secondary mt-0.5">
            Review customer project scopes, inspect photos, and prepare itemized quotes that sync into the customer portal.
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-1.5 bg-white p-2 rounded-brand border border-stone-light text-xs font-semibold">
        {['All', 'New', 'Under Review', 'Estimate Prepared', 'Sent', 'Accepted', 'Declined'].map((st) => (
          <button
            key={st}
            onClick={() => setStatusFilter(st)}
            className={`px-3 py-1.5 rounded transition-colors ${
              statusFilter === st ? 'bg-forest text-porcelain' : 'text-charcoal-secondary hover:bg-ivory'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Estimates Table */}
      <div className="bg-white rounded-brand-xl border border-stone-light shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-porcelain border-b border-stone-light text-charcoal-secondary font-semibold">
                <th className="py-3 px-4">Estimate ID</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Project Title</th>
                <th className="py-3 px-4">Target Date</th>
                <th className="py-3 px-4">Customer Budget</th>
                <th className="py-3 px-4">Quote Total</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-light/60 text-charcoal">
              {filteredEstimates.map((est) => {
                const cust = customers.find((c) => c.id === est.customerId);

                return (
                  <tr key={est.id} className="hover:bg-ivory/40 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-forest">{est.id}</td>
                    <td className="py-3.5 px-4 font-medium">{cust?.firstName} {cust?.lastName}</td>
                    <td className="py-3.5 px-4 font-bold text-charcoal max-w-xs truncate">{est.projectTitle}</td>
                    <td className="py-3.5 px-4 text-charcoal-secondary">{est.preferredDate}</td>
                    <td className="py-3.5 px-4 text-charcoal-secondary">{est.budgetRange || 'Flexible'}</td>
                    <td className="py-3.5 px-4 font-serif font-bold text-sm text-forest">
                      {est.preparedEstimate ? `$${est.preparedEstimate.total.toLocaleString()}` : '—'}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        est.status === 'Accepted'
                          ? 'bg-sage-light text-forest'
                          : est.status === 'Estimate Prepared'
                          ? 'bg-sand text-charcoal font-bold'
                          : est.status === 'Declined'
                          ? 'bg-status-error/15 text-status-error'
                          : 'bg-porcelain text-charcoal-secondary border border-stone-light'
                      }`}>
                        {est.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => handleOpenPrepare(est)}
                        className="px-3 py-1 bg-forest text-porcelain rounded text-xs font-bold hover:bg-forest-hover shadow-sm"
                      >
                        {est.preparedEstimate ? 'Edit Quote' : 'Prepare Estimate'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Prepare Estimate Modal & Calculator (PRD SCENARIO 4) */}
      {selectedEstimate && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedEstimate(null)}
          title={`Prepare Proposal: ${selectedEstimate.projectTitle}`}
          subtitle={`Estimate ID: ${selectedEstimate.id} • Customer Budget: ${selectedEstimate.budgetRange || 'Flexible'}`}
          maxWidth="xl"
        >
          <form onSubmit={handleGenerateEstimate} className="space-y-5 text-xs">
            {/* Scope Details */}
            <div className="p-4 bg-porcelain rounded-brand border border-stone-light space-y-2">
              <span className="font-bold text-charcoal uppercase tracking-wider block">Customer Scope Description:</span>
              <p className="text-charcoal leading-relaxed">{selectedEstimate.projectDescription}</p>
              {selectedEstimate.photos.length > 0 && (
                <div className="pt-2 flex gap-2">
                  {selectedEstimate.photos.map((p, i) => (
                    <img key={i} src={p} alt="attached" className="w-16 h-16 rounded object-cover border border-stone-light" />
                  ))}
                </div>
              )}
            </div>

            {/* Pricing Matrix */}
            <div>
              <h4 className="font-bold text-charcoal uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Calculator className="w-4 h-4 text-forest" />
                <span>Itemized Cost Formulation:</span>
              </h4>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-charcoal-secondary font-medium mb-1">Labor ($)</label>
                  <input
                    type="number"
                    value={estimateCalc.labor}
                    onChange={(e) => setEstimateCalc({ ...estimateCalc, labor: Number(e.target.value) })}
                    className="w-full p-2 rounded border border-stone-light font-bold"
                  />
                </div>

                <div>
                  <label className="block text-charcoal-secondary font-medium mb-1">Materials ($)</label>
                  <input
                    type="number"
                    value={estimateCalc.materials}
                    onChange={(e) => setEstimateCalc({ ...estimateCalc, materials: Number(e.target.value) })}
                    className="w-full p-2 rounded border border-stone-light font-bold"
                  />
                </div>

                <div>
                  <label className="block text-charcoal-secondary font-medium mb-1">Additional ($)</label>
                  <input
                    type="number"
                    value={estimateCalc.additionalCosts}
                    onChange={(e) => setEstimateCalc({ ...estimateCalc, additionalCosts: Number(e.target.value) })}
                    className="w-full p-2 rounded border border-stone-light font-bold"
                  />
                </div>

                <div>
                  <label className="block text-charcoal-secondary font-medium mb-1">Discount ($)</label>
                  <input
                    type="number"
                    value={estimateCalc.discount}
                    onChange={(e) => setEstimateCalc({ ...estimateCalc, discount: Number(e.target.value) })}
                    className="w-full p-2 rounded border border-stone-light font-bold text-forest"
                  />
                </div>
              </div>
            </div>

            {/* Live Total Banner */}
            <div className="p-3 bg-forest text-porcelain rounded-brand flex items-center justify-between">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-sand">Proposed Client Total:</span>
                <div className="font-serif text-2xl font-bold">${totalCalculated.toLocaleString()}</div>
              </div>
              <div className="text-right">
                <span className="text-[11px] text-sand">Est. Duration:</span>
                <input
                  type="text"
                  value={estimateCalc.completionTime}
                  onChange={(e) => setEstimateCalc({ ...estimateCalc, completionTime: e.target.value })}
                  className="block mt-0.5 p-1 text-xs text-charcoal rounded w-36"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-charcoal mb-1">Proposal Inclusions & Notes for Client:</label>
              <textarea
                rows={3}
                value={estimateCalc.notes}
                onChange={(e) => setEstimateCalc({ ...estimateCalc, notes: e.target.value })}
                className="w-full p-2 rounded border border-stone-light focus:outline-none focus:border-forest"
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelectedEstimate(null)}
                className="px-4 py-2 text-charcoal-secondary font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 bg-forest text-porcelain font-bold rounded-brand hover:bg-forest-hover shadow-sm"
              >
                Generate & Dispatch Estimate
              </button>
            </div>
          </form>
        </Modal>
      )}

    </div>
  );
};
