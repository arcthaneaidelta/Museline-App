import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Modal } from '../../components/common/Modal';
import { 
  FileText, 
  Upload, 
  Plus, 
  CheckCircle2, 
  X, 
  Clock, 
  ArrowRight, 
  DollarSign,
  AlertCircle
} from 'lucide-react';

export const PortalEstimates: React.FC = () => {
  const { 
    activeCustomerId, 
    estimates, 
    properties, 
    createEstimateRequest, 
    respondToEstimate 
  } = useStore();

  const customerEstimates = estimates.filter((e) => e.customerId === activeCustomerId);
  const customerProperties = properties.filter((p) => p.customerId === activeCustomerId);

  const [activeTab, setActiveTab] = useState<'list' | 'new'>('list');
  const [selectedEstimateForView, setSelectedEstimateForView] = useState<string | null>(null);

  // New Estimate Form State
  const [formData, setFormData] = useState({
    projectTitle: '',
    projectCategory: 'Carpentry & Outdoor',
    propertyId: customerProperties[0]?.id || 'PROP-001',
    projectDescription: '',
    preferredDate: '2027-01-15',
    budgetRange: '$2,500 – $4,500',
    additionalNotes: ''
  });

  const [uploadedPhotos, setUploadedPhotos] = useState<string[]>([]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const urls = Array.from(e.target.files).map((f) => URL.createObjectURL(f));
      setUploadedPhotos((prev) => [...prev, ...urls]);
    }
  };

  const handleRemovePhoto = (idx: number) => {
    setUploadedPhotos((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmitNewEstimate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.projectTitle || !formData.projectDescription) return;

    createEstimateRequest({
      customerId: activeCustomerId,
      propertyId: formData.propertyId,
      projectTitle: formData.projectTitle,
      projectCategory: formData.projectCategory,
      projectDescription: formData.projectDescription,
      preferredDate: formData.preferredDate,
      budgetRange: formData.budgetRange,
      photos: uploadedPhotos,
      additionalNotes: formData.additionalNotes,
      status: 'New'
    });

    setFormData({
      projectTitle: '',
      projectCategory: 'Carpentry & Outdoor',
      propertyId: customerProperties[0]?.id || 'PROP-001',
      projectDescription: '',
      preferredDate: '2027-01-15',
      budgetRange: '$2,500 – $4,500',
      additionalNotes: ''
    });
    setUploadedPhotos([]);
    setActiveTab('list');
  };

  const viewingEstimate = customerEstimates.find((e) => e.id === selectedEstimateForView);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-stone-light">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
            Custom Repair & Project Estimates
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-secondary mt-0.5">
            Submit custom projects for tailored pricing proposals or inspect prepared estimates.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('list')}
            className={`px-3 py-1.5 rounded-brand text-xs font-semibold ${
              activeTab === 'list' ? 'bg-forest text-porcelain shadow-sm' : 'bg-white border border-stone-light text-charcoal'
            }`}
          >
            My Estimates ({customerEstimates.length})
          </button>

          <button
            onClick={() => setActiveTab('new')}
            className={`px-3.5 py-1.5 rounded-brand text-xs font-bold flex items-center gap-1.5 ${
              activeTab === 'new' ? 'bg-forest text-porcelain shadow-sm' : 'bg-sage-light text-forest hover:bg-forest hover:text-porcelain'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Estimate Request</span>
          </button>
        </div>
      </div>

      {/* TAB 1: ESTIMATES LIST */}
      {activeTab === 'list' && (
        <div className="space-y-4">
          {customerEstimates.length === 0 ? (
            <div className="bg-white rounded-brand-xl p-12 border border-stone-light text-center space-y-3">
              <FileText className="w-10 h-10 text-sage mx-auto" />
              <h3 className="font-serif text-lg font-bold text-charcoal">No custom estimates yet</h3>
              <p className="text-xs text-charcoal-secondary max-w-sm mx-auto">
                Have a specialized carpentry project, custom cabinetry, or multi-room project? Submit an estimate request.
              </p>
              <button
                onClick={() => setActiveTab('new')}
                className="px-4 py-2 bg-forest text-porcelain rounded-brand text-xs font-bold"
              >
                Request Custom Estimate
              </button>
            </div>
          ) : (
            customerEstimates.map((est) => {
              const prop = properties.find((p) => p.id === est.propertyId);
              return (
                <div
                  key={est.id}
                  className="bg-white rounded-brand-xl p-6 border border-stone-light shadow-card hover:border-forest/40 transition-all space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-stone-light gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold text-forest uppercase tracking-wider">
                          Ref #{est.id}
                        </span>
                        <span className="text-charcoal-muted">•</span>
                        <span className="text-xs text-charcoal-secondary">
                          Submitted {est.createdAt}
                        </span>
                      </div>
                      <h3 className="font-serif text-xl font-bold text-charcoal mt-0.5">
                        {est.projectTitle}
                      </h3>
                    </div>

                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      est.status === 'Estimate Prepared' || est.status === 'Sent'
                        ? 'bg-status-success text-white animate-pulse-subtle'
                        : est.status === 'Accepted'
                        ? 'bg-sage-light text-forest'
                        : est.status === 'Declined'
                        ? 'bg-status-error/15 text-status-error'
                        : 'bg-sand text-charcoal'
                    }`}>
                      {est.status}
                    </span>
                  </div>

                  <p className="text-xs text-charcoal-secondary leading-relaxed">
                    {est.projectDescription}
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-charcoal pt-2">
                    <div>
                      <span className="text-charcoal-secondary font-medium">Category:</span>
                      <div className="font-semibold">{est.projectCategory}</div>
                    </div>
                    <div>
                      <span className="text-charcoal-secondary font-medium">Property:</span>
                      <div className="font-semibold">{prop?.nickname || 'California Home'}</div>
                    </div>
                    <div>
                      <span className="text-charcoal-secondary font-medium">Budget:</span>
                      <div className="font-semibold">{est.budgetRange || 'Flexible'}</div>
                    </div>
                    <div>
                      <span className="text-charcoal-secondary font-medium">Target Date:</span>
                      <div className="font-semibold">{est.preferredDate}</div>
                    </div>
                  </div>

                  {/* PREPARED ESTIMATE BANNER (PRD Scenario 4) */}
                  {est.preparedEstimate && (
                    <div className="p-4 rounded-brand-lg bg-porcelain border border-forest/30 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5 text-status-success" />
                          <h4 className="font-bold text-xs text-charcoal uppercase tracking-wider">
                            Formal Estimate Proposal Prepared
                          </h4>
                        </div>
                        <div className="text-xl font-serif font-bold text-forest">
                          Total: ${est.preparedEstimate.total.toLocaleString()}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-charcoal-secondary pt-1">
                        <div>Labor: <strong className="text-charcoal">${est.preparedEstimate.labor}</strong></div>
                        <div>Materials: <strong className="text-charcoal">${est.preparedEstimate.materials}</strong></div>
                        <div>Timeline: <strong className="text-charcoal">{est.preparedEstimate.estimatedCompletionTime}</strong></div>
                        <div>Discount: <strong className="text-forest">-${est.preparedEstimate.discount}</strong></div>
                      </div>

                      <p className="text-xs text-charcoal-secondary italic">
                        "{est.preparedEstimate.notes}"
                      </p>

                      {/* Interactive Customer Accept / Decline Actions */}
                      {est.status === 'Estimate Prepared' || est.status === 'Sent' ? (
                        <div className="pt-2 flex items-center justify-end gap-3 border-t border-stone-light/60">
                          <button
                            onClick={() => respondToEstimate(est.id, 'Declined')}
                            className="px-3.5 py-1.5 rounded-brand border border-stone-light text-xs font-semibold text-charcoal hover:bg-stone-light/30"
                          >
                            Decline Proposal
                          </button>
                          <button
                            onClick={() => respondToEstimate(est.id, 'Accepted')}
                            className="px-5 py-1.5 rounded-brand bg-forest text-porcelain text-xs font-bold hover:bg-forest-hover shadow-sm"
                          >
                            Accept & Proceed with Honest Victor
                          </button>
                        </div>
                      ) : (
                        <div className="text-xs font-bold text-forest pt-1">
                          ✓ You {est.status.toLowerCase()} this proposal.
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

      {/* TAB 2: SUBMIT NEW CUSTOM ESTIMATE */}
      {activeTab === 'new' && (
        <div className="bg-white rounded-brand-xl p-6 sm:p-8 border border-stone-light shadow-card animate-in fade-in-50">
          <form onSubmit={handleSubmitNewEstimate} className="space-y-4 max-w-2xl">
            <h3 className="font-serif text-xl font-bold text-charcoal pb-2 border-b border-stone-light">
              Submit a Custom Estimate Request
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-charcoal mb-1">Project Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Custom Redwood Garden Pergola"
                  value={formData.projectTitle}
                  onChange={(e) => setFormData({ ...formData, projectTitle: e.target.value })}
                  className="w-full text-xs p-2.5 rounded-brand border border-stone-light focus:outline-none focus:border-forest"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-charcoal mb-1">Project Category</label>
                <select
                  value={formData.projectCategory}
                  onChange={(e) => setFormData({ ...formData, projectCategory: e.target.value })}
                  className="w-full text-xs p-2.5 rounded-brand border border-stone-light bg-white focus:outline-none focus:border-forest"
                >
                  <option value="Carpentry & Outdoor">Carpentry & Outdoor</option>
                  <option value="Cabinetry & Finishes">Cabinetry & Finishes</option>
                  <option value="Interior Remodel">Interior Remodel</option>
                  <option value="Historic Restoration">Historic Restoration</option>
                  <option value="Plumbing / Electrical Overhaul">Plumbing / Electrical Overhaul</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-charcoal mb-1">Property</label>
                <select
                  value={formData.propertyId}
                  onChange={(e) => setFormData({ ...formData, propertyId: e.target.value })}
                  className="w-full text-xs p-2.5 rounded-brand border border-stone-light bg-white"
                >
                  {customerProperties.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.nickname}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-charcoal mb-1">Preferred Start Date</label>
                <input
                  type="date"
                  value={formData.preferredDate}
                  onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                  className="w-full text-xs p-2.5 rounded-brand border border-stone-light"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-charcoal mb-1">Estimated Budget</label>
                <input
                  type="text"
                  placeholder="e.g. $2,000 – $4,000"
                  value={formData.budgetRange}
                  onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                  className="w-full text-xs p-2.5 rounded-brand border border-stone-light"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                Detailed Scope of Work *
              </label>
              <textarea
                rows={4}
                required
                value={formData.projectDescription}
                onChange={(e) => setFormData({ ...formData, projectDescription: e.target.value })}
                placeholder="Describe the project dimensions, materials, and any specific structural requirements..."
                className="w-full text-xs p-3 rounded-brand border border-stone-light focus:outline-none focus:border-forest"
              />
            </div>

            {/* Photo Upload Section */}
            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                Attach Project Photos (Optional)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-1">
                {uploadedPhotos.map((url, i) => (
                  <div key={i} className="relative h-20 rounded border border-stone-light overflow-hidden">
                    <img src={url} alt="upload" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => handleRemovePhoto(i)}
                      className="absolute top-1 right-1 p-0.5 bg-black/70 text-white rounded-full"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
                <label className="h-20 rounded border-2 border-dashed border-stone-light hover:border-forest flex flex-col items-center justify-center cursor-pointer p-2">
                  <Upload className="w-4 h-4 text-forest" />
                  <span className="text-[10px] text-charcoal font-semibold mt-1">Upload Photo</span>
                  <input type="file" multiple accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                </label>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveTab('list')}
                className="px-4 py-2 text-xs font-semibold text-charcoal-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-brand text-xs font-bold bg-forest text-porcelain hover:bg-forest-hover shadow-sm"
              >
                Submit Estimate Request
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
};
