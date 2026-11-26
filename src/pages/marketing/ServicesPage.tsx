import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { Search, Clock, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const ServicesPage: React.FC = () => {
  const { services } = useStore();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Repairs & Assembly', 'Plumbing', 'Electrical', 'Finishes', 'Carpentry', 'Preventative Care'];

  const filteredServices = services.filter((service) => {
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || service.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-28 pb-20 bg-porcelain min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-forest">
            California Service Catalog
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-charcoal">
            Professional home maintenance, <br />
            <span className="italic font-normal">transparently priced.</span>
          </h1>
          <p className="text-base text-charcoal-secondary leading-relaxed">
            Every home repair is performed by licensed, insured craftsmen. Select a service to inspect inclusions, read expectations, or book your preferred appointment window.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white p-4 rounded-brand-lg border border-stone-light shadow-subtle mb-10 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Categories Pill Buttons */}
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-brand text-xs font-semibold transition-colors ${
                  selectedCategory === cat
                    ? 'bg-forest text-porcelain shadow-sm'
                    : 'text-charcoal-secondary hover:text-charcoal hover:bg-ivory'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-charcoal-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search services..."
              className="w-full pl-9 pr-3 py-2 text-xs rounded-brand border border-stone-light focus:outline-none focus:border-forest text-charcoal placeholder-charcoal-muted"
            />
          </div>
        </div>

        {/* Services Grid */}
        {filteredServices.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-brand-lg border border-stone-light p-8">
            <h3 className="font-serif text-xl font-bold text-charcoal mb-2">No matching services found</h3>
            <p className="text-xs text-charcoal-secondary mb-4">Try adjusting your search terms or category filter.</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="text-xs font-bold text-forest underline"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="group bg-white rounded-brand-lg border border-stone-light overflow-hidden shadow-card hover:shadow-elevated hover:border-forest/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Image with Tag */}
                  <div className="relative h-52 overflow-hidden bg-stone-light">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-brand bg-white/95 backdrop-blur-sm text-xs font-bold text-forest shadow-sm">
                      Starting at ${service.startingPrice}
                    </div>
                    <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded text-[11px] font-semibold bg-charcoal/70 text-porcelain backdrop-blur-sm">
                      {service.category}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-3">
                    <h3 className="font-serif text-xl font-bold text-charcoal group-hover:text-forest transition-colors">
                      {service.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal-secondary leading-relaxed line-clamp-2">
                      {service.description}
                    </p>

                    <div className="pt-2 flex items-center gap-3 text-xs text-charcoal-muted">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-sage" />
                        {service.estimatedDuration}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-sage" />
                        Guaranteed
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="p-6 pt-0 border-t border-stone-light/60 mt-4 flex items-center justify-between gap-3">
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-xs font-bold text-forest hover:text-forest-dark transition-colors"
                  >
                    Details & FAQs →
                  </Link>

                  <Link
                    to={`/portal/book?service=${service.slug}`}
                    className="px-3.5 py-2 rounded-brand text-xs font-semibold bg-forest text-porcelain hover:bg-forest-hover transition-colors shadow-sm"
                  >
                    Book Service
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
