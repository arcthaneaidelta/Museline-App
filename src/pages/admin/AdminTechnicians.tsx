import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Modal } from '../../components/common/Modal';
import { HardHat, Plus, Phone, Mail, Star, CheckCircle2, ShieldAlert } from 'lucide-react';
import { Technician } from '../../types';

export const AdminTechnicians: React.FC = () => {
  const { 
    technicians, 
    workOrders, 
    addTechnician, 
    updateTechnicianAvailability 
  } = useStore();

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [selectedTech, setSelectedTech] = useState<Technician | null>(null);

  const [newTech, setNewTech] = useState({
    name: '',
    phone: '',
    email: '',
    skills: 'Plumbing Repairs, General Handyman',
    availability: 'Available' as Technician['availability'],
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTech.name) return;

    addTechnician({
      name: newTech.name,
      initials: newTech.name.split(' ').map((n) => n[0]).join('').toUpperCase(),
      phone: newTech.phone || '(415) 555-0309',
      email: newTech.email || `${newTech.name.toLowerCase().replace(' ', '.')}@honestvictor-staff.com`,
      skills: newTech.skills.split(',').map((s) => s.trim()),
      availability: newTech.availability,
      activeJobCount: 0,
      rating: 4.9,
      completedJobs: 1,
      avatar: newTech.avatar
    });

    setAddModalOpen(false);
  };

  return (
    <div className="space-y-6">
      
      {/* 14.7 TECHNICIAN DIRECTORY HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-stone-light">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
            Technician Directory & Field Roster
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-secondary mt-0.5">
            Manage licensed trade specialists, view active assignments, and adjust duty availability.
          </p>
        </div>

        <button
          onClick={() => setAddModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-brand text-xs font-bold bg-forest text-porcelain hover:bg-forest-hover shadow-sm"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Technician</span>
        </button>
      </div>

      {/* Technicians Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {technicians.map((tech) => {
          const assignedJobs = workOrders.filter(
            (wo) => wo.assignedTechnicianId === tech.id && wo.status !== 'Completed'
          );

          return (
            <div
              key={tech.id}
              className="bg-white rounded-brand-xl p-6 border border-stone-light shadow-card hover:border-forest/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between pb-4 border-b border-stone-light">
                  <div className="flex items-center gap-3">
                    <img
                      src={tech.avatar || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&q=80'}
                      alt={tech.name}
                      className="w-12 h-12 rounded-full object-cover border border-stone-light"
                    />
                    <div>
                      <h3 className="font-serif text-lg font-bold text-charcoal">
                        {tech.name}
                      </h3>
                      <div className="flex items-center gap-1 text-xs text-charcoal-muted">
                        <Star className="w-3.5 h-3.5 text-sand fill-sand" />
                        <span className="font-bold text-charcoal">{tech.rating}</span>
                        <span>• {tech.completedJobs} jobs</span>
                      </div>
                    </div>
                  </div>

                  {/* Availability Dropdown */}
                  <select
                    value={tech.availability}
                    onChange={(e) => updateTechnicianAvailability(tech.id, e.target.value as any)}
                    className={`text-[10px] font-bold px-2 py-1 rounded border focus:outline-none ${
                      tech.availability === 'Available'
                        ? 'bg-sage-light text-forest border-forest/30'
                        : tech.availability === 'Busy'
                        ? 'bg-sand text-charcoal border-stone-light'
                        : 'bg-stone-light/50 text-charcoal-muted border-stone-light'
                    }`}
                  >
                    <option value="Available">Available</option>
                    <option value="Busy">Busy</option>
                    <option value="Off Duty">Off Duty</option>
                  </select>
                </div>

                <div className="py-4 space-y-2 text-xs text-charcoal">
                  <div className="flex items-center gap-2 text-charcoal-secondary">
                    <Phone className="w-3.5 h-3.5 text-sage" />
                    <span>{tech.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-charcoal-secondary">
                    <Mail className="w-3.5 h-3.5 text-sage" />
                    <span>{tech.email}</span>
                  </div>

                  <div className="pt-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-charcoal-muted block mb-1">
                      Certified Skills:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {tech.skills.map((skill, idx) => (
                        <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-porcelain border border-stone-light font-medium text-charcoal">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-stone-light flex items-center justify-between text-xs">
                <span className="font-semibold text-charcoal-secondary">
                  {assignedJobs.length} Active Assignment(s)
                </span>
                <button
                  onClick={() => setSelectedTech(tech)}
                  className="font-bold text-forest hover:underline"
                >
                  View Details →
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tech Detail Modal */}
      {selectedTech && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedTech(null)}
          title={`${selectedTech.name} • Technician Profile`}
          subtitle={`California Trade Certification • Rating: ${selectedTech.rating} / 5.0`}
          maxWidth="md"
        >
          <div className="space-y-4 text-xs">
            <div className="flex items-center gap-3 p-3 bg-porcelain rounded-brand">
              <img src={selectedTech.avatar} alt={selectedTech.name} className="w-12 h-12 rounded-full object-cover" />
              <div>
                <div className="font-bold text-sm text-charcoal">{selectedTech.name}</div>
                <div className="text-charcoal-secondary">{selectedTech.phone} • {selectedTech.email}</div>
                <div className="text-forest font-semibold mt-0.5">{selectedTech.completedJobs} verified five-star completions</div>
              </div>
            </div>

            <div>
              <span className="font-bold text-charcoal block mb-1">Currently Assigned Work Orders:</span>
              <div className="space-y-1.5">
                {workOrders
                  .filter((wo) => wo.assignedTechnicianId === selectedTech.id)
                  .map((wo) => (
                    <div key={wo.id} className="p-2 rounded border border-stone-light flex justify-between items-center">
                      <div>
                        <span className="font-bold text-forest">#{wo.id}</span> • {wo.scheduledDate}
                        <div className="text-charcoal-secondary truncate max-w-xs">{wo.workDescription}</div>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 bg-sage-light text-forest rounded">
                        {wo.status}
                      </span>
                    </div>
                  ))}
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSelectedTech(null)}
                className="px-4 py-2 bg-charcoal text-porcelain font-bold rounded-brand"
              >
                Close
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Add Tech Modal */}
      {addModalOpen && (
        <Modal
          isOpen={true}
          onClose={() => setAddModalOpen(false)}
          title="Add Technician to Roster"
          maxWidth="sm"
        >
          <form onSubmit={handleAdd} className="space-y-3 text-xs">
            <div>
              <label className="block font-bold mb-1">Full Name *</label>
              <input
                type="text"
                required
                value={newTech.name}
                onChange={(e) => setNewTech({ ...newTech, name: e.target.value })}
                placeholder="Marco Silva"
                className="w-full p-2 rounded border border-stone-light"
              />
            </div>
            <div>
              <label className="block font-bold mb-1">Phone Number</label>
              <input
                type="tel"
                value={newTech.phone}
                onChange={(e) => setNewTech({ ...newTech, phone: e.target.value })}
                placeholder="(415) 555-0309"
                className="w-full p-2 rounded border border-stone-light"
              />
            </div>
            <div>
              <label className="block font-bold mb-1">Skills (comma separated)</label>
              <input
                type="text"
                value={newTech.skills}
                onChange={(e) => setNewTech({ ...newTech, skills: e.target.value })}
                placeholder="Plumbing, Carpentry, Smart Home"
                className="w-full p-2 rounded border border-stone-light"
              />
            </div>
            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
                className="px-4 py-1.5 text-charcoal-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-1.5 bg-forest text-porcelain font-bold rounded"
              >
                Enroll Technician
              </button>
            </div>
          </form>
        </Modal>
      )}

    </div>
  );
};
