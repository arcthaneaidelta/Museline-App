import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Layers, Plus, Trash2, Archive, Eye, Lock, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

export const CreatorContentPage: React.FC = () => {
  const { posts, deletePost, archivePost } = useStore();
  const [filterTab, setFilterTab] = useState<'all' | 'published' | 'archived'>('all');

  const sofiaPosts = posts.filter((p) => p.creatorId === 'creator_sofia');

  const filtered = sofiaPosts.filter((p) => {
    if (filterTab === 'published') return p.status === 'published';
    if (filterTab === 'archived') return p.status === 'archived';
    return true;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-surface pb-6">
        <div>
          <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle font-semibold">
            CONTENT MANAGEMENT
          </span>
          <h1 className="font-serif text-2xl sm:text-4xl font-bold text-forest">
            Published Monographs & Drafts
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-muted mt-1">
            Review performance, modify visibility, or publish a new exclusive monograph.
          </p>
        </div>

        <Link
          to="/studio/content/new"
          className="flex items-center gap-1.5 px-4 py-2 rounded-btn bg-forest hover:bg-forest-light text-canvas text-xs font-semibold shadow-subtle transition-all editorial-btn"
        >
          <Plus className="w-3.5 h-3.5 text-champagne" />
          <span>New Monograph Post</span>
        </Link>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 border-b border-surface pb-2">
        {(['all', 'published', 'archived'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setFilterTab(tab)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize transition-colors ${
              filterTab === tab
                ? 'bg-forest text-canvas'
                : 'text-charcoal-muted hover:text-charcoal bg-surface/50'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Posts Table / Grid */}
      <div className="space-y-4">
        {filtered.map((post) => (
          <div
            key={post.id}
            className="p-4 sm:p-5 rounded-card bg-canvas border border-surface shadow-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:border-forest/20 transition-all"
          >
            <div className="flex items-center gap-4 min-w-0 flex-1">
              <img
                src={post.mediaUrl}
                alt=""
                className="w-16 h-16 rounded-xl object-cover shrink-0 ring-1 ring-forest/15"
              />
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-xs text-charcoal truncate block">
                    {post.caption}
                  </span>
                  {post.isLocked ? (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-forest text-champagne shrink-0">
                      {post.tierRequiredName || 'Subscribers Only'}
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-surface text-forest shrink-0">
                      Public Preview
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-4 text-[11px] text-charcoal-subtle">
                  <span>Published {post.publishedAt}</span>
                  <span>·</span>
                  <span>{post.likesCount} likes</span>
                  <span>·</span>
                  <span>{post.commentsCount} comments</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-surface w-full sm:w-auto justify-end">
              <button
                onClick={() => archivePost(post.id)}
                className="p-2 rounded-btn border border-surface hover:bg-surface text-charcoal-muted transition-colors"
                title="Archive post"
              >
                <Archive className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => deletePost(post.id)}
                className="p-2 rounded-btn border border-clay/30 hover:bg-clay-subtle text-clay transition-colors"
                title="Delete post"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
