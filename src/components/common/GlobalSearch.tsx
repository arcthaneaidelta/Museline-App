import React, { useState, useEffect } from 'react';
import { useStore } from '../../store/useStore';
import { Search, X, ArrowRight, UserCheck, Image as ImageIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const GlobalSearch: React.FC = () => {
  const { isGlobalSearchOpen, closeGlobalSearch, creators, posts } = useStore();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isGlobalSearchOpen) closeGlobalSearch();
        else useStore.getState().openGlobalSearch();
      }
      if (e.key === 'Escape' && isGlobalSearchOpen) {
        closeGlobalSearch();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isGlobalSearchOpen, closeGlobalSearch]);

  if (!isGlobalSearchOpen) return null;

  const filteredCreators = query.trim()
    ? creators.filter(
        (c) =>
          c.name.toLowerCase().includes(query.toLowerCase()) ||
          c.category.toLowerCase().includes(query.toLowerCase()) ||
          c.tagline.toLowerCase().includes(query.toLowerCase())
      )
    : creators.slice(0, 4);

  const filteredPosts = query.trim()
    ? posts.filter(
        (p) =>
          p.caption.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const handleSelectCreator = (username: string) => {
    closeGlobalSearch();
    navigate(`/creator/${username}`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-charcoal/60 backdrop-blur-sm animate-fade-in">
      <div
        className="w-full max-w-2xl bg-canvas rounded-card border border-surface shadow-modal overflow-hidden animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-surface">
          <Search className="w-5 h-5 text-charcoal-subtle" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search creators, categories, monographs, or stories... (Press ESC to close)"
            className="flex-1 bg-transparent text-sm text-charcoal placeholder:text-charcoal-subtle focus:outline-none"
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-charcoal-subtle hover:text-charcoal">
              <X className="w-4 h-4" />
            </button>
          )}
          <span className="hidden sm:inline-block px-1.5 py-0.5 rounded text-[10px] bg-surface text-charcoal-subtle font-mono">
            ESC
          </span>
        </div>

        {/* Results Area */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
          {/* Creators Section */}
          <div>
            <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle font-semibold px-2 mb-2 block">
              {query ? 'Matching Creators' : 'Featured Creators'}
            </span>
            <div className="space-y-1">
              {filteredCreators.map((creator) => (
                <button
                  key={creator.id}
                  onClick={() => handleSelectCreator(creator.username)}
                  className="w-full flex items-center justify-between p-2.5 rounded-btn hover:bg-surface transition-colors group text-left"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={creator.avatar}
                      alt={creator.name}
                      className="w-9 h-9 rounded-full object-cover ring-1 ring-forest/15"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-semibold text-charcoal group-hover:text-forest">
                          {creator.name}
                        </span>
                        {creator.verified && <UserCheck className="w-3.5 h-3.5 text-sage" />}
                        <span className="text-[10px] text-charcoal-subtle">@{creator.username}</span>
                      </div>
                      <p className="text-[11px] text-charcoal-muted truncate max-w-md">
                        {creator.tagline}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-surface text-forest font-medium">
                      {creator.category}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-charcoal-subtle group-hover:text-forest group-hover:translate-x-0.5 transition-all" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Posts Section */}
          {query && filteredPosts.length > 0 && (
            <div className="pt-2 border-t border-surface">
              <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle font-semibold px-2 mb-2 block">
                Matching Posts & Media
              </span>
              <div className="space-y-1">
                {filteredPosts.slice(0, 3).map((post) => (
                  <button
                    key={post.id}
                    onClick={() => {
                      closeGlobalSearch();
                      navigate('/app/home');
                    }}
                    className="w-full flex items-center gap-3 p-2.5 rounded-btn hover:bg-surface transition-colors text-left"
                  >
                    <div className="w-10 h-10 rounded-md bg-surface overflow-hidden shrink-0">
                      <img src={post.mediaUrl} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-xs font-medium text-charcoal truncate block">
                        {post.caption}
                      </span>
                      <span className="text-[10px] text-charcoal-subtle">
                        by {post.creatorName} · {post.category}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {query && filteredCreators.length === 0 && filteredPosts.length === 0 && (
            <div className="py-8 text-center text-charcoal-muted">
              <p className="text-xs">No results found for "{query}".</p>
              <p className="text-[11px] text-charcoal-subtle mt-1">
                Try searching for "photography", "music", "Sofia", or "Milan".
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
