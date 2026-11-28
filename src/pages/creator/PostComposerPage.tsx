import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import {
  Image,
  Lock,
  Globe,
  DollarSign,
  Eye,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Upload,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const PostComposerPage: React.FC = () => {
  const { createPost, creators } = useStore();
  const navigate = useNavigate();

  const sofia = creators.find((c) => c.id === 'creator_sofia') || creators[0];

  const [caption, setCaption] = useState('');
  const [mediaUrl, setMediaUrl] = useState(
    'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85'
  );
  const [accessLevel, setAccessLevel] = useState<'everyone' | 'subscribers' | 'tier'>('tier');
  const [selectedTierId, setSelectedTierId] = useState('tier_sofia_2');
  const [isPPV, setIsPPV] = useState(false);
  const [ppvPrice, setPpvPrice] = useState('8.00');

  const presetImages = [
    {
      label: 'Alfama Shadows',
      url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85',
    },
    {
      label: 'Hasselblad Studio Portrait',
      url: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=85',
    },
    {
      label: 'Darkroom Chemistry Trays',
      url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=85',
    },
    {
      label: 'Natural Window Light Study',
      url: 'https://images.unsplash.com/photo-1487014679447-9f8336841d58?auto=format&fit=crop&w=1200&q=85',
    },
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setMediaUrl(url);
    }
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!caption.trim()) return;

    const chosenTier = sofia.tiers.find((t) => t.id === selectedTierId);

    createPost({
      creatorId: sofia.id,
      creatorName: sofia.name,
      creatorUsername: sofia.username,
      creatorAvatar: sofia.avatar,
      creatorVerified: true,
      caption: caption.trim(),
      mediaUrl,
      mediaType: 'image',
      accessLevel,
      tierRequiredId: accessLevel === 'tier' ? selectedTierId : undefined,
      tierRequiredName: accessLevel === 'tier' ? chosenTier?.name : undefined,
      isLocked: accessLevel !== 'everyone',
      ppvPrice: isPPV ? parseFloat(ppvPrice) : undefined,
      category: sofia.category,
      status: 'published',
    });

    // Navigate to content management and subscriber can verify!
    navigate('/studio/content');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-in">
      <div className="border-b border-surface pb-4">
        <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle font-semibold">
          PUBLISHING WORKSPACE · SCENARIO B
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-forest">
          Compose Exclusive Monograph
        </h1>
        <p className="text-xs text-charcoal-muted">
          Publish uncompressed scans, studio formulas, or public previews directly to your patrons.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Form Controls */}
        <form onSubmit={handlePublish} className="lg:col-span-7 space-y-6">
          {/* Caption */}
          <div>
            <label className="text-[11px] font-semibold text-charcoal-muted font-editorial uppercase tracking-wider block mb-1">
              Monograph Caption & Technical Notes
            </label>
            <textarea
              required
              rows={4}
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Detail your film stock, developer dilution, studio lighting setup, or artistic philosophy..."
              className="w-full p-3 rounded-card bg-surface border border-surface text-xs text-charcoal placeholder:text-charcoal-subtle focus:outline-none focus:border-forest resize-none leading-relaxed"
            />
          </div>

          {/* Media Selection / Upload */}
          <div className="space-y-3">
            <label className="text-[11px] font-semibold text-charcoal-muted font-editorial uppercase tracking-wider block">
              High-Resolution Media Asset
            </label>

            {/* Presets Grid */}
            <div className="grid grid-cols-4 gap-2">
              {presetImages.map((img, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => setMediaUrl(img.url)}
                  className={`relative aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all ${
                    mediaUrl === img.url ? 'border-forest ring-2 ring-forest/30' : 'border-surface opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img.url} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Local File Upload Button */}
            <label className="flex items-center justify-center gap-2 p-3 rounded-btn border border-dashed border-forest/30 hover:bg-surface/50 cursor-pointer text-xs font-semibold text-forest transition-colors">
              <Upload className="w-4 h-4" />
              <span>Or Upload Local Artwork File</span>
              <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
            </label>
          </div>

          {/* Access & Entitlement Level (Scenario B) */}
          <div className="space-y-3 pt-2">
            <label className="text-[11px] font-semibold text-charcoal-muted font-editorial uppercase tracking-wider block">
              Audience Entitlement Tier
            </label>

            <div className="grid grid-cols-3 gap-3 text-xs">
              <button
                type="button"
                onClick={() => setAccessLevel('everyone')}
                className={`p-3 rounded-card border text-left transition-colors ${
                  accessLevel === 'everyone'
                    ? 'border-forest bg-forest text-canvas font-medium'
                    : 'border-surface bg-surface text-charcoal hover:bg-surface/80'
                }`}
              >
                <Globe className="w-4 h-4 mb-2" />
                <strong className="block text-xs">Public Preview</strong>
                <span className="text-[10px] opacity-80">Free to all followers</span>
              </button>

              <button
                type="button"
                onClick={() => setAccessLevel('subscribers')}
                className={`p-3 rounded-card border text-left transition-colors ${
                  accessLevel === 'subscribers'
                    ? 'border-forest bg-forest text-canvas font-medium'
                    : 'border-surface bg-surface text-charcoal hover:bg-surface/80'
                }`}
              >
                <Lock className="w-4 h-4 mb-2" />
                <strong className="block text-xs">All Subscribers</strong>
                <span className="text-[10px] opacity-80">Any active membership tier</span>
              </button>

              <button
                type="button"
                onClick={() => setAccessLevel('tier')}
                className={`p-3 rounded-card border text-left transition-colors ${
                  accessLevel === 'tier'
                    ? 'border-forest bg-forest text-canvas font-medium'
                    : 'border-surface bg-surface text-charcoal hover:bg-surface/80'
                }`}
              >
                <Sparkles className="w-4 h-4 mb-2 text-champagne" />
                <strong className="block text-xs">Specific Tier</strong>
                <span className="text-[10px] opacity-80">Insider ($12) or Studio Plus</span>
              </button>
            </div>

            {accessLevel === 'tier' && (
              <div className="p-3 rounded-xl bg-surface/50 border border-surface mt-2 space-y-2">
                <span className="text-[10px] font-editorial uppercase tracking-wider text-charcoal-subtle block font-semibold">
                  Select Required Membership Tier
                </span>
                <select
                  value={selectedTierId}
                  onChange={(e) => setSelectedTierId(e.target.value)}
                  className="w-full p-2 rounded-input bg-surface border border-surface text-xs text-charcoal focus:outline-none"
                >
                  {sofia.tiers.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name} Tier (${t.price}.00/mo)
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Submit Action */}
          <div className="pt-4 border-t border-surface flex items-center justify-between">
            <button
              type="button"
              onClick={() => navigate('/studio/content')}
              className="px-4 py-2 rounded-btn border border-surface text-xs font-semibold text-charcoal hover:bg-surface"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!caption.trim()}
              className="px-6 py-2.5 rounded-btn bg-forest hover:bg-forest-light text-canvas text-xs font-semibold shadow-subtle flex items-center gap-2 transition-all editorial-btn disabled:opacity-40"
            >
              <span>Publish to Community</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>

        {/* Right Column: Live Subscriber Preview Panel */}
        <div className="lg:col-span-5 space-y-3 sticky top-24">
          <div className="flex items-center justify-between">
            <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle font-semibold">
              Live Subscriber Preview
            </span>
            <span className="text-[10px] text-forest flex items-center gap-1 font-medium">
              <Eye className="w-3 h-3" />
              <span>Real-time feedback</span>
            </span>
          </div>

          <div className="bg-canvas rounded-card border border-surface overflow-hidden shadow-modal space-y-3 p-4">
            <div className="flex items-center gap-2.5 pb-2 border-b border-surface">
              <img
                src={sofia.avatar}
                alt=""
                className="w-8 h-8 rounded-full object-cover ring-1 ring-champagne"
              />
              <div>
                <span className="text-xs font-bold text-forest block">{sofia.name}</span>
                <span className="text-[10px] text-charcoal-subtle">
                  {accessLevel === 'everyone' ? 'Public Preview' : 'Subscribers Only'} · Just now
                </span>
              </div>
            </div>

            <div className="aspect-[16/10] bg-surface rounded-lg overflow-hidden relative">
              <img src={mediaUrl} alt="" className="w-full h-full object-cover" />
              {accessLevel !== 'everyone' && (
                <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-forest text-champagne text-[10px] font-semibold flex items-center gap-1">
                  <Lock className="w-3 h-3" />
                  <span>
                    {accessLevel === 'tier'
                      ? sofia.tiers.find((t) => t.id === selectedTierId)?.name || 'Tier'
                      : 'Subscribers Only'}
                  </span>
                </div>
              )}
            </div>

            <p className="text-xs text-charcoal leading-relaxed font-sans min-h-[40px]">
              {caption || 'Your monograph caption preview will appear here in real time...'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
