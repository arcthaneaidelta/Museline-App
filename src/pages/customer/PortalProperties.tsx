import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Modal } from '../../components/common/Modal';
import { Building, Plus, Trash2, Edit2, CheckCircle2, MapPin } from 'lucide-react';
import { Property } from '../../types';

export const PortalProperties: React.FC = () => {
  const { 
    activeCustomerId, 
    properties, 
    addProperty, 
    updateProperty, 
    removeProperty, 
    setDefaultProperty 
  } = useStore();

  const customerProperties = properties.filter((p) => p.customerId === activeCustomerId);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingProp, setEditingProp] = useState<Property | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    nickname: '',
    street: '',
    city: 'San Jose',
    state: 'CA',
    zipCode: '95125',
    propertyType: 'Single Family' as Property['propertyType'],
    accessInstructions: '',
    isDefault: false
  });

  const handleOpenAdd = () => {
    setEditingProp(null);
    setFormData({
      nickname: '',
      street: '',
      city: 'San Jose',
      state: 'CA',
      zipCode: '95125',
      propertyType: 'Single Family',
      accessInstructions: '',
      isDefault: customerProperties.length === 0
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (prop: Property) => {
    setEditingProp(prop);
    setFormData({
      nickname: prop.nickname,
      street: prop.street,
      city: prop.city,
      state: prop.state,
      zipCode: prop.zipCode,
      propertyType: prop.propertyType,
      accessInstructions: prop.accessInstructions || '',
      isDefault: prop.isDefault
    });
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.street || !formData.nickname) return;

    if (editingProp) {
      updateProperty(editingProp.id, formData);
      if (formData.isDefault) {
        setDefaultProperty(activeCustomerId, editingProp.id);
      }
    } else {
      addProperty({
        ...formData,
        customerId: activeCustomerId
      });
    }

    setModalOpen(false);
  };

  const handleConfirmDelete = () => {
    if (deleteConfirmId) {
      removeProperty(deleteConfirmId);
      setDeleteConfirmId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-stone-light">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
            My California Properties
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-secondary mt-0.5">
            Manage enrolled addresses, access codes, and default dispatch destinations.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-brand text-xs font-bold bg-forest text-porcelain hover:bg-forest-hover shadow-sm"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Property</span>
        </button>
      </div>

      {/* Properties Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {customerProperties.map((prop) => (
          <div
            key={prop.id}
            className={`bg-white rounded-brand-xl p-6 border shadow-card transition-all flex flex-col justify-between ${
              prop.isDefault ? 'border-2 border-forest' : 'border-stone-light'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-stone-light">
                <div className="flex items-center gap-2">
                  <Building className="w-5 h-5 text-forest" />
                  <h3 className="font-serif text-lg font-bold text-charcoal">
                    {prop.nickname}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  {prop.isDefault ? (
                    <span className="text-[10px] font-bold bg-sage-light text-forest px-2.5 py-0.5 rounded-full">
                      Primary Residence
                    </span>
                  ) : (
                    <button
                      onClick={() => setDefaultProperty(activeCustomerId, prop.id)}
                      className="text-[10px] font-semibold text-charcoal-secondary hover:text-forest underline"
                    >
                      Set as Primary
                    </button>
                  )}
                </div>
              </div>

              <div className="space-y-1 text-xs text-charcoal">
                <div className="font-semibold text-sm">{prop.street}</div>
                <div className="text-charcoal-secondary">{prop.city}, {prop.state} {prop.zipCode}</div>
                <div className="text-[11px] text-sage font-bold uppercase tracking-wider pt-1">
                  Type: {prop.propertyType}
                </div>
              </div>

              {prop.accessInstructions && (
                <div className="p-3 bg-porcelain rounded-brand border border-stone-light text-xs text-charcoal-secondary">
                  <strong>Access Notes:</strong> {prop.accessInstructions}
                </div>
              )}
            </div>

            <div className="pt-4 mt-4 border-t border-stone-light flex items-center justify-end gap-2 text-xs">
              <button
                onClick={() => handleOpenEdit(prop)}
                className="p-1.5 text-charcoal-secondary hover:text-charcoal rounded hover:bg-ivory flex items-center gap-1"
              >
                <Edit2 className="w-3.5 h-3.5" />
                <span>Edit</span>
              </button>

              {customerProperties.length > 1 && (
                <button
                  onClick={() => setDeleteConfirmId(prop.id)}
                  className="p-1.5 text-status-error hover:bg-status-error/10 rounded flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <Modal
          isOpen={true}
          onClose={() => setModalOpen(false)}
          title={editingProp ? 'Edit Property' : 'Add California Property'}
          maxWidth="md"
        >
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">Property Nickname *</label>
              <input
                type="text"
                required
                value={formData.nickname}
                onChange={(e) => setFormData({ ...formData, nickname: e.target.value })}
                placeholder="e.g. Primary Residence or Los Gatos Rental"
                className="w-full text-xs p-2.5 rounded-brand border border-stone-light focus:outline-none focus:border-forest"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">Street Address *</label>
              <input
                type="text"
                required
                value={formData.street}
                onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                placeholder="1248 Willow Creek Drive"
                className="w-full text-xs p-2.5 rounded-brand border border-stone-light focus:outline-none focus:border-forest"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-charcoal mb-1">City *</label>
                <input
                  type="text"
                  required
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full text-xs p-2.5 rounded-brand border border-stone-light"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-charcoal mb-1">State</label>
                <input
                  type="text"
                  disabled
                  value="CA"
                  className="w-full text-xs p-2.5 rounded-brand border border-stone-light bg-stone-light/30"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-charcoal mb-1">ZIP Code *</label>
                <input
                  type="text"
                  required
                  value={formData.zipCode}
                  onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                  className="w-full text-xs p-2.5 rounded-brand border border-stone-light"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">Property Type</label>
              <select
                value={formData.propertyType}
                onChange={(e) => setFormData({ ...formData, propertyType: e.target.value as any })}
                className="w-full text-xs p-2.5 rounded-brand border border-stone-light bg-white"
              >
                <option value="Single Family">Single Family Home</option>
                <option value="Townhouse">Townhouse</option>
                <option value="Condo">Condo / Loft</option>
                <option value="Multi-Family">Multi-Family</option>
                <option value="Commercial">Commercial Suite</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                Access Instructions / Gate Codes
              </label>
              <textarea
                rows={2}
                value={formData.accessInstructions}
                onChange={(e) => setFormData({ ...formData, accessInstructions: e.target.value })}
                placeholder="e.g. Keypad code #2841, side gate unlocked..."
                className="w-full text-xs p-2.5 rounded-brand border border-stone-light"
              />
            </div>

            <div className="flex items-center">
              <input
                id="isDefault"
                type="checkbox"
                checked={formData.isDefault}
                onChange={(e) => setFormData({ ...formData, isDefault: e.target.checked })}
                className="w-4 h-4 text-forest rounded border-stone-light"
              />
              <label htmlFor="isDefault" className="ml-2 text-xs text-charcoal">
                Set as my default primary residence
              </label>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-charcoal-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-bold bg-forest text-porcelain rounded-brand"
              >
                Save Property
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <Modal
          isOpen={true}
          onClose={() => setDeleteConfirmId(null)}
          title="Remove Property?"
          maxWidth="sm"
        >
          <div className="space-y-4">
            <p className="text-xs text-charcoal-secondary">
              Are you sure you want to remove this property from your account? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="px-4 py-2 text-xs font-semibold text-charcoal-secondary"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-5 py-2 text-xs font-bold bg-status-error text-white rounded-brand"
              >
                Remove
              </button>
            </div>
          </div>
        </Modal>
      )}

    </div>
  );
};
