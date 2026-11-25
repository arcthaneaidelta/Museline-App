import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useDemo } from '../../context/DemoContext';
import { Navbar } from '../../components/common/Navbar';
import { Footer } from '../../components/common/Footer';
import { ProviderCategory } from '../../types';
import { Search, MapPin, Star, Filter, X, ArrowRight, Sparkles } from 'lucide-react';

export const DiscoverProvidersPage: React.FC = () => {
  const { providers } = useDemo();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedLocation, setSelectedLocation] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'name' | 'rating' | 'treatments'>('rating');

  const categories: (ProviderCategory | 'ALL')[] = [
    'ALL',
    'Massage & Bodywork',
    'Yoga & Movement',
    'Holistic Wellness',
    'Mindfulness',
    'Beauty & Self-Care',
  ];

  const locations = ['ALL', 'London', 'Bath', 'Edinburgh', 'Cambridge', 'Cotswolds', 'Surrey'];

  // Filter and sort providers
  const filteredProviders = useMemo(() => {
    return providers
      .filter((p) => {
        // Search term in name, bio, title, or service names
        const matchesSearch =
          searchTerm === '' ||
          p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.bio.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.services.some((s) => s.name.toLowerCase().includes(searchTerm.toLowerCase()));

        // Category match
        const matchesCategory =
          selectedCategory === 'ALL' || p.category === selectedCategory;

        // Location match
        const matchesLocation =
          selectedLocation === 'ALL' ||
          p.location.toLowerCase().includes(selectedLocation.toLowerCase());

        return matchesSearch && matchesCategory && matchesLocation;
      })
      .sort((a, b) => {
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'treatments') return b.services.length - a.services.length;
        return 0;
      });
  }, [providers, searchTerm, selectedCategory, selectedLocation, sortBy]);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('ALL');
    setSelectedLocation('ALL');
    setSortBy('rating');
  };

  const hasActiveFilters =
    searchTerm !== '' || selectedCategory !== 'ALL' || selectedLocation !== 'ALL';

  return (
    <div className="bg-[#F7F5EF] min-h-screen text-[#30332E] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 pb-24">
        {/* Editorial Heading */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#EFECE3] text-[#747E68] text-xs font-semibold tracking-[0.2em] uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#C8A995]" />
              <span>Independent Directory</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-6xl font-light text-[#243B32] leading-tight">
              Find the space that feels right for you.
            </h1>
            <p className="text-base sm:text-lg font-light text-[#747E68] leading-relaxed">
              Discover verified independent practitioners across the United Kingdom. Each practitioner maintains their own private studio, independent calendar, and bespoke therapies.
            </p>
            <p className="text-xs text-[#A6B19E] italic">
              *All provider profiles, locations, and schedules are illustrative demonstration content.
            </p>
          </div>

          {/* Search & Filter Controls */}
          <div className="mt-10 p-6 bg-white rounded-2xl border border-[#EFECE3] shadow-sm space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              {/* Search by Practitioner / Treatment */}
              <div className="md:col-span-6 relative">
                <Search className="w-4 h-4 text-[#747E68] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search practitioner, treatment, or keyword (e.g. Somatic, Lymphatic)..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#F7F5EF] rounded-xl text-xs sm:text-sm text-[#30332E] placeholder-[#747E68] border border-[#EFECE3] focus:outline-none focus:border-[#243B32] transition-colors"
                />
              </div>

              {/* Location Selector */}
              <div className="md:col-span-3">
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full px-4 py-3 bg-[#F7F5EF] rounded-xl text-xs sm:text-sm text-[#30332E] border border-[#EFECE3] focus:outline-none focus:border-[#243B32] transition-colors"
                >
                  <option value="ALL">All UK Locations</option>
                  {locations.slice(1).map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort Selector */}
              <div className="md:col-span-3">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="w-full px-4 py-3 bg-[#F7F5EF] rounded-xl text-xs sm:text-sm text-[#30332E] border border-[#EFECE3] focus:outline-none focus:border-[#243B32] transition-colors"
                >
                  <option value="rating">Highest Rated</option>
                  <option value="name">Name (A-Z)</option>
                  <option value="treatments">Most Therapies</option>
                </select>
              </div>
            </div>

            {/* Category Pills */}
            <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none text-xs">
              <span className="text-[#747E68] font-medium mr-2 shrink-0">Categories:</span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full font-medium whitespace-nowrap transition-all ${
                    selectedCategory === cat
                      ? 'bg-[#243B32] text-white shadow-sm'
                      : 'bg-[#F7F5EF] text-[#747E68] hover:bg-[#EFECE3] border border-[#EFECE3]'
                  }`}
                >
                  {cat === 'ALL' ? 'All Modalities' : cat}
                </button>
              ))}

              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="ml-auto text-rose-700 hover:text-rose-900 font-semibold flex items-center space-x-1 shrink-0 px-2"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Clear Filters</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Provider Cards Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between text-xs text-[#747E68] mb-6">
            <span>Showing {filteredProviders.length} independent practitioners</span>
            <span>All practitioners verified by No Empty Cup</span>
          </div>

          {filteredProviders.length === 0 ? (
            <div className="bg-white p-12 text-center rounded-2xl border border-[#EFECE3] space-y-4">
              <p className="font-serif text-2xl text-[#243B32]">No practitioners match your search.</p>
              <p className="text-sm text-[#747E68]">
                Try adjusting your filters or search keywords.
              </p>
              <button
                onClick={clearFilters}
                className="px-6 py-2.5 bg-[#243B32] text-white rounded-full text-xs uppercase tracking-wider font-medium"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredProviders.map((provider) => (
                <div
                  key={provider.id}
                  className="group bg-white rounded-2xl overflow-hidden border border-[#EFECE3] shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Portrait Image Container */}
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#EFECE3]">
                      <img
                        src={provider.avatar}
                        alt={provider.name}
                        className="w-full h-full object-cover object-center filter saturate-[0.92] transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute top-3 left-3 bg-[#243B32]/90 backdrop-blur-sm text-white px-2.5 py-1 rounded text-[10px] tracking-wider uppercase font-medium">
                        {provider.category}
                      </div>
                      <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm text-[#243B32] px-2 py-0.5 rounded text-[11px] font-semibold flex items-center space-x-1 shadow-sm">
                        <Star className="w-3 h-3 text-[#C8A995] fill-current" />
                        <span>{provider.rating.toFixed(2)}</span>
                        <span className="text-[#747E68] font-normal">({provider.reviewCount})</span>
                      </div>
                    </div>

                    {/* Practitioner Info */}
                    <div className="p-5 space-y-3">
                      <div className="flex items-center space-x-1 text-xs text-[#747E68]">
                        <MapPin className="w-3.5 h-3.5 text-[#C8A995] shrink-0" />
                        <span className="truncate">{provider.location}</span>
                      </div>

                      <h2 className="font-serif text-2xl font-normal text-[#243B32] group-hover:text-[#747E68] transition-colors leading-tight">
                        {provider.name}
                      </h2>

                      <p className="text-xs text-[#747E68] line-clamp-2">
                        {provider.title}
                      </p>

                      {/* Sample Treatment Pills */}
                      <div className="pt-2 flex flex-wrap gap-1.5">
                        {provider.services.map((s) => (
                          <span
                            key={s.id}
                            className="bg-[#F7F5EF] text-[#30332E] text-[10px] px-2 py-0.5 rounded border border-[#EFECE3]"
                          >
                            {s.name} ({s.duration}m &bull; £{s.price})
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Action Bar */}
                  <div className="p-5 pt-0 border-t border-[#EFECE3]/60 mt-4">
                    <Link
                      to={`/providers/${provider.id}`}
                      className="w-full py-3 bg-[#F7F5EF] group-hover:bg-[#243B32] text-[#243B32] group-hover:text-white rounded-xl text-xs uppercase tracking-wider font-semibold flex items-center justify-center space-x-2 transition-all duration-200"
                    >
                      <span>View Profile &amp; Book</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C8A995]" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};
