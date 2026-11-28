import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Search, UserCheck, ArrowRight, SlidersHorizontal, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const DiscoverPage: React.FC = () => {
  const { creators, followedCreatorIds, toggleFollow } = useStore();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState<'popular' | 'subscribers' | 'price_asc' | 'price_desc'>('popular');
  const [onlyVerified, setOnlyVerified] = useState(false);
  const navigate = useNavigate();

  const categories = [
    'All',
    'Photography',
    'Music & Audio',
    'Architecture',
    'Culinary',
    'Design & Craft',
    'Fitness & Wellness',
  ];

  let filtered = creators.filter((c) => {
    const matchesCat = selectedCategory === 'All' || c.category === selectedCategory;
    const matchesQuery =
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.tagline.toLowerCase().includes(query.toLowerCase()) ||
      c.location.toLowerCase().includes(query.toLowerCase()) ||
      c.username.toLowerCase().includes(query.toLowerCase());
    const matchesVerified = !onlyVerified || c.verified;
    return matchesCat && matchesQuery && matchesVerified;
  });

  if (sortBy === 'subscribers') {
    filtered.sort((a, b) => b.subscriberCount - a.subscriberCount);
  } else if (sortBy === 'price_asc') {
    filtered.sort((a, b) => a.monthlyStartingPrice - b.monthlyStartingPrice);
  } else if (sortBy === 'price_desc') {
    filtered.sort((a, b) => b.monthlyStartingPrice - a.monthlyStartingPrice);
  } else {
    filtered.sort((a, b) => b.followerCount - a.followerCount);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8 animate-fade-in">
      {/* Editorial Title */}
      <div className="space-y-2">
        <span className="font-editorial text-[10px] uppercase tracking-[0.2em] text-charcoal-subtle font-semibold block">
          CREATOR DIRECTORY
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-forest">
          Explore Creators & Patron Communities
        </h1>
        <p className="text-xs sm:text-sm text-charcoal-muted max-w-xl">
          Discover vetted photographers, composers, ceramic sculptors, and culinary artists publishing exclusive subscriber works.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-canvas rounded-card p-4 border border-surface shadow-subtle space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search Box */}
          <div className="flex-1 relative">
            <Search className="w-4 h-4 text-charcoal-subtle absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, medium, city, or bio keyword..."
              className="w-full pl-9 pr-4 py-2.5 rounded-input bg-surface border border-surface text-xs text-charcoal placeholder:text-charcoal-subtle focus:outline-none focus:border-forest"
            />
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="py-2.5 px-3 rounded-input bg-surface border border-surface text-xs text-charcoal focus:outline-none focus:border-forest"
            >
              <option value="popular">Sort by: Most Popular</option>
              <option value="subscribers">Sort by: Subscriber Count</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>

            {/* Verified toggle */}
            <button
              onClick={() => setOnlyVerified(!onlyVerified)}
              className={`flex items-center gap-1.5 px-3 py-2.5 rounded-input text-xs font-medium border transition-colors ${
                onlyVerified
                  ? 'border-forest bg-forest text-canvas'
                  : 'border-surface bg-surface text-charcoal-muted hover:bg-surface/80'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Verified Only</span>
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none pt-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-forest text-canvas'
                  : 'bg-surface hover:bg-surface/80 text-charcoal'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Creators Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.map((creator) => {
          const isFollowing = followedCreatorIds.includes(creator.id);
          return (
            <div
              key={creator.id}
              className="bg-canvas rounded-card border border-surface overflow-hidden shadow-subtle hover:shadow-elevated transition-all duration-300 flex flex-col group editorial-card"
            >
              <div className="relative h-32 bg-surface overflow-hidden">
                <img
                  src={creator.coverImage}
                  alt=""
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-canvas/90 backdrop-blur-sm text-[10px] font-medium text-forest">
                  {creator.category}
                </span>
              </div>

              <div className="p-4 pt-0 relative flex-1 flex flex-col">
                <div className="relative -mt-8 mb-2 flex items-end justify-between">
                  <img
                    src={creator.avatar}
                    alt={creator.name}
                    className="w-14 h-14 rounded-full object-cover ring-2 ring-canvas shadow-subtle"
                  />
                  <button
                    onClick={() => toggleFollow(creator.id)}
                    className={`px-3 py-1 rounded-btn text-[11px] font-semibold transition-colors ${
                      isFollowing
                        ? 'border border-forest/20 text-forest hover:bg-surface'
                        : 'bg-forest text-canvas hover:bg-forest-light'
                    }`}
                  >
                    {isFollowing ? 'Following' : 'Follow'}
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <h3 className="font-serif text-base font-bold text-forest leading-tight truncate">
                    {creator.name}
                  </h3>
                  {creator.verified && <UserCheck className="w-3.5 h-3.5 text-sage shrink-0" />}
                </div>
                <span className="text-[10px] text-charcoal-subtle block mb-2">
                  @{creator.username} · {creator.location}
                </span>

                <p className="text-xs text-charcoal-muted leading-relaxed line-clamp-2 mb-4 flex-1">
                  {creator.tagline}
                </p>

                <div className="pt-3 border-t border-surface flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[10px] text-charcoal-subtle block">Tier starts at</span>
                    <strong className="text-forest text-sm font-serif">
                      ${creator.monthlyStartingPrice}
                    </strong>
                    <span className="text-[10px] text-charcoal-subtle">/mo</span>
                  </div>

                  <button
                    onClick={() => navigate(`/creator/${creator.username}`)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-btn bg-forest hover:bg-forest-light text-canvas text-[11px] font-semibold transition-colors"
                  >
                    <span>View Profile</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 bg-surface/30 rounded-card border border-surface space-y-3">
          <p className="text-sm text-charcoal">No creators match your current search filters.</p>
          <button
            onClick={() => {
              setQuery('');
              setSelectedCategory('All');
              setOnlyVerified(false);
            }}
            className="px-4 py-2 rounded-btn bg-forest text-canvas text-xs font-semibold"
          >
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
};
