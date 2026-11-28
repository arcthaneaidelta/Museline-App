import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { FolderOpen, Search, Upload, Trash2, Eye, Lock } from 'lucide-react';

export const CreatorMediaPage: React.FC = () => {
  const { posts, showToast } = useStore();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const mediaItems = posts.map((p) => ({
    id: p.id,
    url: p.mediaUrl,
    title: p.caption,
    category: p.category,
    tier: p.tierRequiredName || 'Public',
    date: p.publishedAt,
  }));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-surface pb-6">
        <div>
          <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle font-semibold">
            STUDIO ASSET REPOSITORY
          </span>
          <h1 className="font-serif text-2xl sm:text-4xl font-bold text-forest">
            Media Library & RAW Scans
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-muted mt-1">
            Store and organize high-resolution master assets, TIFF scans, and monograph images.
          </p>
        </div>

        <button
          onClick={() => showToast('Simulated batch asset upload dialogue ready', 'info')}
          className="flex items-center gap-1.5 px-4 py-2 rounded-btn bg-forest hover:bg-forest-light text-canvas text-xs font-semibold shadow-subtle transition-all"
        >
          <Upload className="w-3.5 h-3.5 text-champagne" />
          <span>Upload Media Assets</span>
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {mediaItems.map((item) => (
          <div
            key={item.id}
            className="group relative rounded-card overflow-hidden bg-surface border border-surface shadow-subtle aspect-[4/3]"
          >
            <img
              src={item.url}
              alt=""
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-charcoal/60 opacity-0 group-hover:opacity-100 transition-opacity p-3 flex flex-col justify-between text-canvas">
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-forest/80 backdrop-blur-sm self-start">
                {item.tier}
              </span>
              <p className="text-[11px] font-medium line-clamp-2">{item.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
