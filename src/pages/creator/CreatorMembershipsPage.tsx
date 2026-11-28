import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { CreditCard, CheckCircle2, Edit3, Plus, Save, Sparkles } from 'lucide-react';
import { CreatorTier } from '../../types';

export const CreatorMembershipsPage: React.FC = () => {
  const { creators, updateCreatorTiers } = useStore();
  const sofia = creators.find((c) => c.id === 'creator_sofia') || creators[0];

  const [tiers, setTiers] = useState<CreatorTier[]>(sofia.tiers);
  const [editingTierId, setEditingTierId] = useState<string | null>(null);
  const [editPrice, setEditPrice] = useState(12);
  const [editName, setEditName] = useState('');

  const handleStartEdit = (t: CreatorTier) => {
    setEditingTierId(t.id);
    setEditPrice(t.price);
    setEditName(t.name);
  };

  const handleSaveEdit = (tierId: string) => {
    const updated = tiers.map((t) =>
      t.id === tierId ? { ...t, name: editName, price: Number(editPrice) } : t
    );
    setTiers(updated);
    updateCreatorTiers(sofia.id, updated);
    setEditingTierId(null);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-surface pb-6">
        <div>
          <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle font-semibold">
            OFFERING ARCHITECTURE
          </span>
          <h1 className="font-serif text-2xl sm:text-4xl font-bold text-forest">
            Patron Membership Tiers
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-muted mt-1">
            Configure recurring membership tiers, modify prices, and preview how they appear to subscribers.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {tiers.map((tier) => {
          const isEditing = editingTierId === tier.id;

          return (
            <div
              key={tier.id}
              className={`p-6 rounded-card border bg-canvas shadow-subtle flex flex-col justify-between ${
                tier.isPopular ? 'border-forest ring-1 ring-forest' : 'border-surface'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  {isEditing ? (
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="p-1 rounded bg-surface border border-surface text-xs font-bold text-forest w-32"
                    />
                  ) : (
                    <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle font-semibold">
                      {tier.name}
                    </span>
                  )}

                  {tier.isPopular && (
                    <span className="px-2 py-0.5 rounded-full bg-champagne-subtle text-champagne-dark text-[10px] font-bold border border-champagne/30">
                      Popular
                    </span>
                  )}
                </div>

                <div>
                  {isEditing ? (
                    <div className="flex items-center gap-1">
                      <span className="text-lg font-bold text-forest">$</span>
                      <input
                        type="number"
                        value={editPrice}
                        onChange={(e) => setEditPrice(Number(e.target.value))}
                        className="p-1 rounded bg-surface border border-surface text-lg font-serif font-bold text-forest w-20"
                      />
                      <span className="text-xs text-charcoal-subtle">/ mo</span>
                    </div>
                  ) : (
                    <>
                      <span className="font-serif text-3xl font-bold text-forest">
                        ${tier.price}
                      </span>
                      <span className="text-xs text-charcoal-subtle"> / month</span>
                    </>
                  )}
                </div>

                <p className="text-xs text-charcoal-muted leading-relaxed">
                  {tier.description}
                </p>

                <div className="pt-2 border-t border-surface space-y-2 text-xs text-charcoal">
                  <span className="font-editorial text-[9px] uppercase tracking-wider text-charcoal-subtle block font-semibold">
                    Included Perks
                  </span>
                  {tier.benefits.map((b, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-sage-dark shrink-0" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-surface mt-6 flex items-center justify-between">
                <span className="text-[11px] text-charcoal-subtle">
                  {tier.memberCount.toLocaleString()} active patrons
                </span>

                {isEditing ? (
                  <button
                    onClick={() => handleSaveEdit(tier.id)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-btn bg-forest text-canvas text-xs font-semibold"
                  >
                    <Save className="w-3 h-3" />
                    <span>Save</span>
                  </button>
                ) : (
                  <button
                    onClick={() => handleStartEdit(tier)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-btn border border-surface hover:bg-surface text-xs font-semibold text-charcoal"
                  >
                    <Edit3 className="w-3 h-3" />
                    <span>Edit Tier</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
