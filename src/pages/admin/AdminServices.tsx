import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Modal } from '../../components/common/Modal';
import { 
  Wrench, 
  Plus, 
  Edit2, 
  Trash2, 
  Clock, 
  CheckCircle2, 
  Sparkles, 
  Eye, 
  EyeOff, 
  DollarSign,
  ArrowRight
} from 'lucide-react';
import { ServiceItem } from '../../types';

export const AdminServices: React.FC = () => {
  const { 
    services, 
    updateServicePrice, 
    createService, 
    updateService, 
    deleteService, 
    toggleServiceStatus 
  } = useStore();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Quick Inline Price Editing
  const [editingPriceId, setEditingPriceId] = useState<string | null>(null);
  const [tempPrice, setTempPrice] = useState<number>(0);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    category: 'Repairs & Assembly',
    description: '',
    longDescription: '',
    startingPrice: 89,
    estimatedDuration: '1 – 2 hours',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80',
    featured: false,
    isActive: true,
    includes: ['Initial safety & fixture inspection', 'Professional installation / repair', 'Debris cleanup and disposal'],
    expectations: ['Standard hardware included', '30-day craftsmanship warranty'],
    faqs: []
  });

  const handleOpenAdd = () => {
    setEditingService(null);
    setFormData({
      name: '',
      slug: '',
      category: 'Repairs & Assembly',
      description: '',
      longDescription: '',
      startingPrice: 89,
      estimatedDuration: '1 – 2 hours',
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80',
      featured: false,
      isActive: true,
      includes: ['Initial safety & fixture inspection', 'Professional repair', 'Debris cleanup and disposal'],
      expectations: ['Standard hardware included', '30-day warranty'],
      faqs: []
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (service: ServiceItem) => {
    setEditingService(service);
    setFormData({
      name: service.name,
      slug: service.slug,
      category: service.category,
      description: service.description,
      longDescription: service.longDescription,
      startingPrice: service.startingPrice,
      estimatedDuration: service.estimatedDuration,
      image: service.image,
      featured: service.featured,
      isActive: service.isActive,
      includes: service.includes,
      expectations: service.expectations,
      faqs: service.faqs as any
    });
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return;

    const generatedSlug = formData.slug || formData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    if (editingService) {
      updateService(editingService.id, {
        ...formData,
        slug: generatedSlug
      });
    } else {
      createService({
        ...formData,
        slug: generatedSlug
      });
    }
    setModalOpen(false);
  };

  const handleQuickPriceSave = (id: string) => {
    if (tempPrice > 0) {
      updateServicePrice(id, tempPrice);
    }
    setEditingPriceId(null);
  };

  return (
    <div className="space-y-6">
      
      {/* 14.4 HEADER & CLIENT SPEC EXPLANATION */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-stone-light">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
            Services & Pricing Management
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-secondary mt-0.5">
            Manage your service catalog without developer assistance. Updates immediately propagate to the live website and booking flows.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-brand text-xs font-bold bg-forest text-porcelain hover:bg-forest-hover shadow-sm"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add New Service</span>
        </button>
      </div>

      {/* Scenario 2 Verification Box */}
      <div className="p-4 bg-white rounded-brand-lg border border-forest/30 shadow-subtle flex items-start gap-3">
        <Sparkles className="w-5 h-5 text-forest flex-shrink-0 mt-0.5" />
        <div className="text-xs text-charcoal leading-relaxed">
          <strong>Interactive Pricing Demonstration (PRD Scenario 2):</strong> When you adjust any service starting price below, the updated rate is immediately reflected on the public landing page hero preview, the full services catalog, the service detail page, and the customer booking workflow.
        </div>
      </div>

      {/* Services Table */}
      <div className="bg-white rounded-brand-xl border border-stone-light shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-porcelain border-b border-stone-light text-charcoal-secondary font-semibold">
                <th className="py-3 px-4">Service</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Starting Price (USD)</th>
                <th className="py-3 px-4">Estimated Time</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-light/60 text-charcoal">
              {services.map((service) => (
                <tr key={service.id} className="hover:bg-ivory/40 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={service.image}
                        alt={service.name}
                        className="w-10 h-10 rounded object-cover border border-stone-light flex-shrink-0"
                      />
                      <div>
                        <div className="font-bold text-charcoal text-sm">{service.name}</div>
                        <div className="text-[11px] text-charcoal-muted font-mono">{service.slug}</div>
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-4 font-medium text-charcoal-secondary">
                    {service.category}
                  </td>

                  {/* QUICK PRICE EDIT CELL */}
                  <td className="py-3.5 px-4">
                    {editingPriceId === service.id ? (
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-forest">$</span>
                        <input
                          type="number"
                          value={tempPrice}
                          onChange={(e) => setTempPrice(Number(e.target.value))}
                          className="w-20 p-1 text-xs border border-forest rounded font-bold"
                          autoFocus
                        />
                        <button
                          onClick={() => handleQuickPriceSave(service.id)}
                          className="px-2 py-1 bg-forest text-porcelain rounded text-[10px] font-bold"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditingPriceId(null)}
                          className="px-1.5 py-1 text-charcoal-muted text-[10px]"
                        >
                          ✕
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span className="font-serif font-bold text-base text-forest">
                          ${service.startingPrice}
                        </span>
                        <button
                          onClick={() => { setEditingPriceId(service.id); setTempPrice(service.startingPrice); }}
                          className="text-[10px] text-forest underline font-semibold hover:opacity-80"
                          title="Quick edit price"
                        >
                          Edit
                        </button>
                      </div>
                    )}
                  </td>

                  <td className="py-3.5 px-4 text-charcoal-secondary">
                    {service.estimatedDuration}
                  </td>

                  <td className="py-3.5 px-4">
                    <button
                      onClick={() => toggleServiceStatus(service.id)}
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold transition-colors ${
                        service.isActive
                          ? 'bg-sage-light text-forest'
                          : 'bg-stone-light text-charcoal-muted'
                      }`}
                    >
                      {service.isActive ? 'Active' : 'Hidden'}
                    </button>
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleOpenEdit(service)}
                        className="p-1.5 text-charcoal-secondary hover:text-charcoal hover:bg-ivory rounded"
                        title="Edit full service details"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>

                      {services.length > 4 && (
                        <button
                          onClick={() => setDeleteConfirmId(service.id)}
                          className="p-1.5 text-status-error hover:bg-status-error/10 rounded"
                          title="Delete service"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Service Modal */}
      {modalOpen && (
        <Modal
          isOpen={true}
          onClose={() => setModalOpen(false)}
          title={editingService ? `Edit ${editingService.name}` : 'Add New Service to Catalog'}
          subtitle="Changes sync automatically across the public website"
          maxWidth="xl"
        >
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-charcoal mb-1">Service Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Window Shading & Blinds"
                  className="w-full p-2 text-xs rounded border border-stone-light focus:outline-none focus:border-forest"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-charcoal mb-1">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full p-2 text-xs rounded border border-stone-light bg-white"
                >
                  <option value="Repairs & Assembly">Repairs & Assembly</option>
                  <option value="Plumbing">Plumbing</option>
                  <option value="Electrical">Electrical</option>
                  <option value="Finishes">Finishes</option>
                  <option value="Carpentry">Carpentry</option>
                  <option value="Preventative Care">Preventative Care</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-charcoal mb-1">Starting Price ($ USD) *</label>
                <input
                  type="number"
                  required
                  value={formData.startingPrice}
                  onChange={(e) => setFormData({ ...formData, startingPrice: Number(e.target.value) })}
                  className="w-full p-2 text-xs rounded border border-stone-light"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-charcoal mb-1">Estimated Duration</label>
                <input
                  type="text"
                  value={formData.estimatedDuration}
                  onChange={(e) => setFormData({ ...formData, estimatedDuration: e.target.value })}
                  placeholder="1 – 2 hours"
                  className="w-full p-2 text-xs rounded border border-stone-light"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">Image URL</label>
              <input
                type="url"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                className="w-full p-2 text-xs rounded border border-stone-light"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">Short Description *</label>
              <textarea
                rows={2}
                required
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full p-2 text-xs rounded border border-stone-light"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">Comprehensive Description</label>
              <textarea
                rows={3}
                value={formData.longDescription}
                onChange={(e) => setFormData({ ...formData, longDescription: e.target.value })}
                className="w-full p-2 text-xs rounded border border-stone-light"
              />
            </div>

            <div className="flex items-center gap-6 pt-1">
              <label className="flex items-center text-xs text-charcoal font-medium">
                <input
                  type="checkbox"
                  checked={formData.featured}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                  className="w-4 h-4 text-forest rounded mr-2"
                />
                Feature on Public Landing Page
              </label>

              <label className="flex items-center text-xs text-charcoal font-medium">
                <input
                  type="checkbox"
                  checked={formData.isActive}
                  onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  className="w-4 h-4 text-forest rounded mr-2"
                />
                Visible in Service Catalog
              </label>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 text-xs text-charcoal-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-bold bg-forest text-porcelain rounded-brand hover:bg-forest-hover"
              >
                Save Service & Publish Rates
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Delete Confirm */}
      {deleteConfirmId && (
        <Modal
          isOpen={true}
          onClose={() => setDeleteConfirmId(null)}
          title="Delete Service?"
          maxWidth="sm"
        >
          <div className="space-y-4">
            <p className="text-xs text-charcoal-secondary">
              Are you sure you wish to delete this service? It will no longer appear in public listings or booking selections.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="px-4 py-2 text-xs font-semibold text-charcoal-secondary"
              >
                Cancel
              </button>
              <button
                onClick={() => { deleteService(deleteConfirmId); setDeleteConfirmId(null); }}
                className="px-5 py-2 text-xs font-bold bg-status-error text-white rounded-brand"
              >
                Delete Service
              </button>
            </div>
          </div>
        </Modal>
      )}

    </div>
  );
};
