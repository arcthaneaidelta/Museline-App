import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import {
  Sparkles,
  ArrowRight,
  UserCheck,
  Lock,
  CheckCircle2,
  Heart,
  MessageSquare,
  Shield,
  Layers,
  TrendingUp,
  Compass,
  Play,
} from 'lucide-react';
import { Creator } from '../../types';

export const LandingPage: React.FC = () => {
  const { creators, posts, openCheckout, toggleFollow, followedCreatorIds } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewCreator, setPreviewCreator] = useState<Creator | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const navigate = useNavigate();

  // Subtle pointer tracking for hero 3D composition (desktop only)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 20;
      const y = (e.clientY / innerHeight - 0.5) * 20;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const categories = [
    'All',
    'Photography',
    'Music & Audio',
    'Architecture',
    'Culinary',
    'Design & Craft',
    'Fitness & Wellness',
  ];

  const filteredCreators = creators.filter((c) => {
    const matchesCat = selectedCategory === 'All' || c.category === selectedCategory;
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const featuredSofia = creators.find((c) => c.id === 'creator_sofia') || creators[0];
  const lockedSofiaPost = posts.find((p) => p.creatorId === 'creator_sofia' && p.isLocked) || posts[1];

  return (
    <div className="w-full overflow-hidden bg-canvas">
      {/* 4.1 & 4.2 Hero Section */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden px-4 sm:px-6 pt-12 pb-20">
        {/* Background Cinematic Video with fallback poster */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1920&q=80"
            className="w-full h-full object-cover object-center filter brightness-[0.88] contrast-[1.02] scale-105 transition-transform duration-1000 ease-out"
          >
            {/* Cinematic natural studio sunlight video source */}
            <source
              src="https://assets.mixkit.co/videos/preview/mixkit-hands-of-an-artist-painting-on-canvas-42512-large.mp4"
              type="video/mp4"
            />
          </video>
          {/* Subtle Warm Ivory & Charcoal Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-canvas/80 via-canvas/50 to-canvas" />
          <div className="absolute inset-0 bg-forest/10 mix-blend-multiply" />
        </div>

        {/* Hero Content & 3D Composition */}
        <div className="relative z-10 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Headlines & Actions */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface/90 border border-forest/15 backdrop-blur-md shadow-sm">
              <span className="w-2 h-2 rounded-full bg-champagne" />
              <span className="font-editorial text-[10px] uppercase tracking-[0.2em] text-forest font-semibold">
                A NEW WAY TO CREATE CONNECTION
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-forest leading-[1.06]">
              Your creativity deserves its own <span className="italic font-normal text-forest-dark">community.</span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-charcoal-muted max-w-xl leading-relaxed font-sans">
              Build meaningful connections, share what inspires you, and turn your creativity into a thriving membership without generic templates or noise.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <Link
                to="/discover"
                className="px-7 py-3.5 rounded-btn bg-forest hover:bg-forest-light text-canvas text-xs sm:text-sm font-semibold shadow-elevated flex items-center gap-2.5 transition-all editorial-btn"
              >
                <span>Explore creators</span>
                <ArrowRight className="w-4 h-4 text-champagne" />
              </Link>
              <button
                onClick={() => {
                  useStore.getState().setPersonaRole('creator');
                  navigate('/studio/overview');
                }}
                className="px-6 py-3.5 rounded-btn border border-forest/30 bg-surface/80 hover:bg-surface text-forest text-xs sm:text-sm font-semibold transition-all backdrop-blur-sm"
              >
                Start creating
              </button>
            </div>

            {/* Trust statement */}
            <div className="flex items-center gap-4 pt-4 text-xs text-charcoal-subtle font-editorial">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-sage-dark" />
                No algorithm manipulation
              </span>
              <span>·</span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-sage-dark" />
                Direct subscriber relationship
              </span>
            </div>
          </div>

          {/* Right Column: 4.3 Floating 3D Editorial Preview Elements */}
          <div className="lg:col-span-5 relative hidden lg:block h-[480px]">
            {/* Card 1: Creator Profile Preview */}
            <div
              className="absolute top-4 left-6 w-72 bg-canvas/95 rounded-card p-4 border border-surface shadow-modal transition-transform duration-300 ease-out"
              style={{
                transform: `translate3d(${mousePos.x * 0.7}px, ${mousePos.y * 0.7}px, 0)`,
              }}
            >
              <div className="flex items-center gap-3">
                <img
                  src={featuredSofia.avatar}
                  alt={featuredSofia.name}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-champagne/60"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1">
                    <span className="font-serif font-bold text-sm text-forest truncate">
                      {featuredSofia.name}
                    </span>
                    <UserCheck className="w-3.5 h-3.5 text-sage" />
                  </div>
                  <span className="text-[10px] text-charcoal-subtle block">
                    @{featuredSofia.username} · {featuredSofia.location}
                  </span>
                </div>
              </div>
              <p className="mt-3 text-[11px] text-charcoal-muted leading-relaxed line-clamp-2">
                {featuredSofia.tagline}
              </p>
              <div className="mt-3 pt-3 border-t border-surface flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-forest">{featuredSofia.subscriberCount.toLocaleString()}</span>
                  <span className="text-[10px] text-charcoal-subtle ml-1">Subscribers</span>
                </div>
                <button
                  onClick={() => navigate(`/creator/${featuredSofia.username}`)}
                  className="px-2.5 py-1 rounded-btn bg-forest text-canvas text-[10px] font-semibold"
                >
                  View Profile
                </button>
              </div>
            </div>

            {/* Card 2: Exclusive Membership Preview */}
            <div
              className="absolute bottom-6 right-2 w-76 bg-forest text-canvas rounded-card p-4 border border-forest-light shadow-modal transition-transform duration-300 ease-out"
              style={{
                transform: `translate3d(${-mousePos.x * 0.9}px, ${-mousePos.y * 0.9}px, 0)`,
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[9px] font-editorial uppercase tracking-widest text-champagne">
                  Exclusive Tier
                </span>
                <span className="px-2 py-0.5 rounded-full bg-champagne/20 text-champagne text-[10px] font-semibold">
                  $12.00 / mo
                </span>
              </div>
              <h4 className="font-serif text-base font-bold text-canvas">
                Insider Darkroom Access
              </h4>
              <p className="text-[11px] text-canvas/70 mt-1">
                Full-resolution Hasselblad scans, lighting setups, and monthly critique circles.
              </p>
              <div className="mt-3 flex items-center gap-2 text-[10px] text-champagne">
                <Lock className="w-3 h-3" />
                <span>Unlocked instantly on subscription</span>
              </div>
            </div>

            {/* Card 3: Community Activity Pill */}
            <div
              className="absolute top-44 -left-4 bg-surface/90 backdrop-blur-md px-3.5 py-2.5 rounded-full border border-forest/15 shadow-elevated flex items-center gap-2.5 transition-transform duration-300 ease-out"
              style={{
                transform: `translate3d(${mousePos.x * 0.4}px, ${mousePos.y * 0.4}px, 0)`,
              }}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              <span className="text-xs font-medium text-charcoal">
                New monograph published in <strong>Lisbon Studio</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Animated Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-charcoal-subtle animate-bounce">
          <span className="font-editorial text-[9px] uppercase tracking-widest">Scroll</span>
          <div className="w-4 h-7 rounded-full border border-charcoal-subtle flex items-start justify-center p-1">
            <div className="w-1 h-1.5 rounded-full bg-forest animate-pulse" />
          </div>
        </div>
      </section>

      {/* 4.4 Product-Value Strip */}
      <section className="border-y border-surface bg-surface/40 py-6 px-4">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-around gap-6 text-center">
          <div className="space-y-0.5">
            <span className="font-serif text-2xl sm:text-3xl font-bold text-forest">100%</span>
            <span className="block text-xs font-editorial uppercase tracking-wider text-charcoal-subtle">
              Independent Creators
            </span>
          </div>
          <div className="space-y-0.5">
            <span className="font-serif text-2xl sm:text-3xl font-bold text-forest">85%</span>
            <span className="block text-xs font-editorial uppercase tracking-wider text-charcoal-subtle">
              Direct Creator Payouts
            </span>
          </div>
          <div className="space-y-0.5">
            <span className="font-serif text-2xl sm:text-3xl font-bold text-forest">Private</span>
            <span className="block text-xs font-editorial uppercase tracking-wider text-charcoal-subtle">
              Direct Community Circles
            </span>
          </div>
          <div className="space-y-0.5">
            <span className="font-serif text-2xl sm:text-3xl font-bold text-forest">Zero</span>
            <span className="block text-xs font-editorial uppercase tracking-wider text-charcoal-subtle">
              Intrusive Ad Tracking
            </span>
          </div>
        </div>
        <p className="text-center text-[10px] text-charcoal-subtle mt-4 font-editorial uppercase tracking-widest">
          * Illustrative platform metrics provided for live demonstration verification.
        </p>
      </section>

      {/* 4.5 Discover Creators Section */}
      <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="font-editorial text-[10px] uppercase tracking-[0.2em] text-charcoal-subtle font-semibold block mb-2">
              CURATED TALENT
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-forest">
              Find the people who inspire you.
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-muted mt-2 max-w-md">
              Explore independent photographers, composers, architects, artisans, and chefs building dedicated memberships.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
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
          {filteredCreators.map((creator) => {
            const isFollowing = followedCreatorIds.includes(creator.id);
            return (
              <div
                key={creator.id}
                className="group bg-canvas rounded-card border border-surface overflow-hidden shadow-subtle hover:shadow-elevated transition-all duration-300 editorial-card flex flex-col"
              >
                {/* Cover & Avatar Header */}
                <div className="relative h-32 overflow-hidden bg-surface">
                  <img
                    src={creator.coverImage}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
                  <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-canvas/90 backdrop-blur-sm text-[10px] font-medium text-forest">
                    {creator.category}
                  </span>
                </div>

                <div className="p-4 pt-0 relative flex-1 flex flex-col">
                  {/* Floating Avatar */}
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

                  {/* Creator Info */}
                  <div className="flex items-center gap-1">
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

                  {/* Footer Action */}
                  <div className="pt-3 border-t border-surface flex items-center justify-between text-xs">
                    <div>
                      <span className="text-[10px] text-charcoal-subtle block">Memberships from</span>
                      <strong className="text-forest text-sm font-serif">
                        ${creator.monthlyStartingPrice}
                      </strong>
                      <span className="text-[10px] text-charcoal-subtle">/mo</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setPreviewCreator(creator)}
                        className="px-2.5 py-1 rounded-btn border border-surface hover:bg-surface text-charcoal text-[11px] font-medium transition-colors"
                      >
                        Quick View
                      </button>
                      <button
                        onClick={() => navigate(`/creator/${creator.username}`)}
                        className="p-1.5 rounded-btn bg-surface hover:bg-forest hover:text-canvas text-forest transition-colors"
                        title="View Full Profile"
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4.6 Membership Experience Section (Layered Locked / Unlocked Preview) */}
      <section className="py-20 px-4 sm:px-6 bg-surface/40 border-y border-surface">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="font-editorial text-[10px] uppercase tracking-[0.2em] text-champagne-dark font-bold block">
              MEMBERSHIP EXPERIENCE
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest leading-tight">
              Intimate access. Unlocked on your terms.
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed font-sans">
              Unlike social platforms designed for endless algorithmic feeds, MUSELINE memberships grant access to private monographs, uncompressed master recordings, raw contact sheets, and direct creator conversation.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3 p-3 rounded-xl bg-canvas border border-surface">
                <CheckCircle2 className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                <div className="text-xs">
                  <strong className="text-forest block">Free Public Previews</strong>
                  <span className="text-charcoal-muted">High-level insights and public journal entries accessible to all.</span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-canvas border border-surface">
                <Lock className="w-4 h-4 text-champagne-dark shrink-0 mt-0.5" />
                <div className="text-xs">
                  <strong className="text-forest block">Subscriber-Only Monographs</strong>
                  <span className="text-charcoal-muted">Exclusive high-resolution media, formula sheets, and private masterclasses.</span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-canvas border border-surface">
                <Sparkles className="w-4 h-4 text-clay shrink-0 mt-0.5" />
                <div className="text-xs">
                  <strong className="text-forest block">Tiered Patron Circles</strong>
                  <span className="text-charcoal-muted">Signed annual print shipments, portfolio critiques, and DAW stems.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Layered Content Showcase */}
          <div className="lg:col-span-7">
            <div className="bg-canvas rounded-card p-6 border border-surface shadow-modal space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-surface">
                <div className="flex items-center gap-3">
                  <img
                    src={featuredSofia.avatar}
                    alt={featuredSofia.name}
                    className="w-10 h-10 rounded-full object-cover ring-1 ring-champagne"
                  />
                  <div>
                    <span className="text-xs font-semibold text-forest block">{featuredSofia.name}</span>
                    <span className="text-[10px] text-charcoal-subtle">Insider Monograph Preview</span>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-forest text-champagne text-[10px] font-semibold">
                  Insider Tier
                </span>
              </div>

              {/* The Post Preview (Shows Locked State until Alex Subscribes!) */}
              <div className="space-y-3">
                <p className="text-xs text-charcoal leading-relaxed font-sans">
                  {lockedSofiaPost.caption}
                </p>

                {/* Media Container with Locked or Unlocked State */}
                <div className="relative rounded-card overflow-hidden bg-surface aspect-[16/10]">
                  <img
                    src={lockedSofiaPost.mediaUrl}
                    alt="Monograph"
                    className={`w-full h-full object-cover transition-all duration-700 ${
                      lockedSofiaPost.isLocked ? 'filter blur-md scale-105' : 'filter-none scale-100'
                    }`}
                  />

                  {lockedSofiaPost.isLocked ? (
                    <div className="absolute inset-0 bg-charcoal/50 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center text-canvas space-y-3">
                      <div className="w-12 h-12 rounded-full bg-canvas/15 border border-canvas/20 flex items-center justify-center">
                        <Lock className="w-6 h-6 text-champagne" />
                      </div>
                      <div>
                        <h4 className="font-serif text-lg font-bold">
                          Exclusive to Sofia Bennett’s Insiders
                        </h4>
                        <p className="text-xs text-canvas/80 max-w-sm mt-1">
                          Join for $12/month to instantly unlock high-resolution contact sheets and raw lighting diagrams.
                        </p>
                      </div>
                      <button
                        onClick={() => openCheckout(featuredSofia, featuredSofia.tiers[1])}
                        className="px-6 py-2.5 rounded-btn bg-champagne hover:bg-champagne-light text-forest-dark text-xs font-semibold shadow-elevated transition-transform hover:scale-105"
                      >
                        Unlock for $12.00 / month
                      </button>
                    </div>
                  ) : (
                    <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-emerald-950/80 text-emerald-200 text-xs font-medium backdrop-blur-md flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Unlocked with Active Membership</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4.7 Creator Benefits Section */}
      <section className="py-20 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 relative">
            <div className="aspect-[4/5] rounded-card overflow-hidden shadow-modal border border-surface">
              <img
                src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=85"
                alt="Creator Space"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 p-4 rounded-card bg-canvas border border-surface shadow-modal max-w-xs hidden sm:block">
              <span className="font-editorial text-[9px] uppercase tracking-widest text-charcoal-subtle block">
                Direct Settlement
              </span>
              <p className="font-serif text-lg text-forest font-bold mt-1">
                85% Creator Share
              </p>
              <p className="text-[11px] text-charcoal-muted mt-0.5">
                Automated recurring payouts directly into your domestic banking institution.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="font-editorial text-[10px] uppercase tracking-[0.2em] text-charcoal-subtle font-semibold block mb-2">
                FOR CREATORS
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-forest">
                Your work. Your audience. Your possibilities.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div className="p-4 rounded-xl bg-surface/40 border border-surface space-y-2">
                <div className="w-8 h-8 rounded-lg bg-forest text-champagne flex items-center justify-center">
                  <Layers className="w-4 h-4" />
                </div>
                <h3 className="font-serif text-base font-bold text-forest">Build your community</h3>
                <p className="text-xs text-charcoal-muted leading-relaxed">
                  Establish an intimate sanctuary where true patrons gather to follow your monographs without algorithmic interference.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-surface/40 border border-surface space-y-2">
                <div className="w-8 h-8 rounded-lg bg-forest text-champagne flex items-center justify-center">
                  <Lock className="w-4 h-4" />
                </div>
                <h3 className="font-serif text-base font-bold text-forest">Share exclusive content</h3>
                <p className="text-xs text-charcoal-muted leading-relaxed">
                  Protect uncompressed media, RAW assets, and educational tutorials behind secure entitlement tiers.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-surface/40 border border-surface space-y-2">
                <div className="w-8 h-8 rounded-lg bg-forest text-champagne flex items-center justify-center">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <h3 className="font-serif text-base font-bold text-forest">Connect directly</h3>
                <p className="text-xs text-charcoal-muted leading-relaxed">
                  Exchange private direct messages, voice memos, and pay-per-view proofs with your most dedicated patrons.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-surface/40 border border-surface space-y-2">
                <div className="w-8 h-8 rounded-lg bg-forest text-champagne flex items-center justify-center">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <h3 className="font-serif text-base font-bold text-forest">Grow recurring income</h3>
                <p className="text-xs text-charcoal-muted leading-relaxed">
                  Transform sporadic client bookings into dependable, recurring monthly revenue you fully control.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => {
                  useStore.getState().setPersonaRole('creator');
                  navigate('/studio/overview');
                }}
                className="px-6 py-3 rounded-btn bg-forest hover:bg-forest-light text-canvas text-xs font-semibold shadow-subtle transition-all"
              >
                Launch Creator Studio
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4.8 How It Works Section */}
      <section className="py-20 px-4 sm:px-6 bg-surface/30 border-y border-surface">
        <div className="max-w-5xl mx-auto text-center space-y-4 mb-14">
          <span className="font-editorial text-[10px] uppercase tracking-[0.2em] text-charcoal-subtle font-semibold">
            THE PROCESS
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-forest">
            Simple, tactile, and dignified.
          </h2>
          <p className="text-xs sm:text-sm text-charcoal-muted max-w-lg mx-auto">
            From initial space setup to ongoing monthly settlements in three deliberate steps.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          <div className="p-6 rounded-card bg-canvas border border-surface shadow-subtle space-y-3 relative">
            <span className="font-serif text-3xl font-bold text-champagne-dark">01</span>
            <h3 className="font-serif text-lg font-bold text-forest">Create your space</h3>
            <p className="text-xs text-charcoal-muted leading-relaxed">
              Curate your aesthetic profile, write your creative philosophy, and upload your high-resolution monograph covers.
            </p>
          </div>

          <div className="p-6 rounded-card bg-canvas border border-surface shadow-subtle space-y-3 relative">
            <span className="font-serif text-3xl font-bold text-champagne-dark">02</span>
            <h3 className="font-serif text-lg font-bold text-forest">Build your membership</h3>
            <p className="text-xs text-charcoal-muted leading-relaxed">
              Set customized price tiers ($5, $12, $25), detail exclusive benefits, and publish your first locked monograph post.
            </p>
          </div>

          <div className="p-6 rounded-card bg-canvas border border-surface shadow-subtle space-y-3 relative">
            <span className="font-serif text-3xl font-bold text-champagne-dark">03</span>
            <h3 className="font-serif text-lg font-bold text-forest">Connect and grow</h3>
            <p className="text-xs text-charcoal-muted leading-relaxed">
              Interact with subscribers via direct messaging, monitor engagement telemetry, and request recurring payouts.
            </p>
          </div>
        </div>
      </section>

      {/* 4.9 Final Conversion CTA Section */}
      <section className="py-24 px-4 sm:px-6 bg-sage-subtle border-b border-surface text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <span className="font-editorial text-[10px] uppercase tracking-[0.2em] text-forest font-bold">
            BEGIN YOUR JOURNEY
          </span>
          <h2 className="font-serif text-4xl sm:text-6xl font-bold text-forest leading-tight">
            Make room for what you create.
          </h2>
          <p className="text-sm sm:text-base text-charcoal-muted max-w-xl mx-auto leading-relaxed">
            "Your community is waiting for something worth following." Join thousands of creators turning their dedication into lasting independence.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => {
                useStore.getState().setPersonaRole('creator');
                navigate('/studio/overview');
              }}
              className="px-8 py-3.5 rounded-btn bg-forest hover:bg-forest-light text-canvas text-xs sm:text-sm font-semibold shadow-elevated transition-transform hover:scale-105"
            >
              Create your creator space
            </button>
            <Link
              to="/discover"
              className="px-6 py-3.5 rounded-btn border border-forest/30 bg-canvas/80 hover:bg-canvas text-forest text-xs sm:text-sm font-semibold transition-colors"
            >
              Explore existing creators
            </Link>
          </div>
        </div>
      </section>

      {/* 4.10 Polished Luxury Footer */}
      <footer className="bg-canvas text-charcoal border-t border-surface pt-16 pb-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-10 pb-12 border-b border-surface">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-forest flex items-center justify-center text-champagne font-serif font-bold text-lg">
                M
              </div>
              <span className="font-serif text-2xl font-bold text-forest">MUSELINE</span>
            </div>
            <p className="text-xs text-charcoal-muted max-w-sm leading-relaxed">
              A sophisticated digital space where independent creators build their communities, publish exclusive monographs, connect with patrons, and earn recurring revenue.
            </p>
            <div className="text-[11px] text-charcoal-subtle">
              Operating HQ · Lisbon & New York
            </div>
          </div>

          <div className="space-y-3">
            <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle font-semibold block">
              Discover
            </span>
            <ul className="space-y-2 text-xs text-charcoal-muted">
              <li>
                <Link to="/discover" className="hover:text-forest transition-colors">
                  All Creators
                </Link>
              </li>
              <li>
                <Link to="/discover?category=Photography" className="hover:text-forest transition-colors">
                  Photography
                </Link>
              </li>
              <li>
                <Link to="/discover?category=Music" className="hover:text-forest transition-colors">
                  Music & Audio
                </Link>
              </li>
              <li>
                <Link to="/discover?category=Architecture" className="hover:text-forest transition-colors">
                  Architecture & Design
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle font-semibold block">
              Ecosystem
            </span>
            <ul className="space-y-2 text-xs text-charcoal-muted">
              <li>
                <Link to="/for-creators" className="hover:text-forest transition-colors">
                  Creator Economics
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="hover:text-forest transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <button
                  onClick={() => {
                    useStore.getState().setPersonaRole('creator');
                    navigate('/studio/overview');
                  }}
                  className="hover:text-forest transition-colors text-left"
                >
                  Creator Studio Demo
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    useStore.getState().setPersonaRole('admin');
                    navigate('/admin/overview');
                  }}
                  className="hover:text-forest transition-colors text-left"
                >
                  Operator Admin Console
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle font-semibold block">
              Trust & Legal
            </span>
            <ul className="space-y-2 text-xs text-charcoal-muted">
              <li>
                <Link to="/trust-and-safety" className="hover:text-forest transition-colors">
                  Trust & Safety Standards
                </Link>
              </li>
              <li>
                <Link to="/trust-and-safety#privacy" className="hover:text-forest transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/trust-and-safety#compliance" className="hover:text-forest transition-colors">
                  Merchant Compliance
                </Link>
              </li>
              <li>
                <Link to="/trust-and-safety#disputes" className="hover:text-forest transition-colors">
                  Dispute Procedures
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-charcoal-subtle">
          <div>
            © 2026 MUSELINE Technologies Inc. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span className="text-emerald-800 flex items-center gap-1.5 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-600" />
              Platform Status: Fully Operational
            </span>
            <span>·</span>
            <span>Simulated Prototype Build v1.0</span>
          </div>
        </div>
      </footer>

      {/* Quick Profile Preview Modal */}
      {previewCreator && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/70 backdrop-blur-sm animate-fade-in">
          <div
            className="w-full max-w-md bg-canvas rounded-card border border-surface shadow-modal overflow-hidden animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-28 bg-surface">
              <img
                src={previewCreator.coverImage}
                alt=""
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setPreviewCreator(null)}
                className="absolute top-2.5 right-2.5 px-2 py-1 rounded-full bg-charcoal/70 text-canvas text-xs hover:bg-charcoal"
              >
                Close
              </button>
            </div>
            <div className="p-5 pt-0 relative">
              <img
                src={previewCreator.avatar}
                alt={previewCreator.name}
                className="w-16 h-16 rounded-full object-cover ring-2 ring-canvas -mt-8 mb-3 shadow-subtle"
              />
              <div className="flex items-center gap-1.5">
                <h4 className="font-serif text-lg font-bold text-forest">{previewCreator.name}</h4>
                {previewCreator.verified && <UserCheck className="w-4 h-4 text-sage" />}
              </div>
              <span className="text-xs text-charcoal-subtle block mb-2">
                @{previewCreator.username} · {previewCreator.category} · {previewCreator.location}
              </span>
              <p className="text-xs text-charcoal-muted leading-relaxed mb-4">
                {previewCreator.bio}
              </p>
              <div className="flex items-center justify-between pt-3 border-t border-surface">
                <div>
                  <span className="text-[10px] text-charcoal-subtle block">Memberships from</span>
                  <span className="font-serif font-bold text-forest text-sm">
                    ${previewCreator.monthlyStartingPrice}/mo
                  </span>
                </div>
                <button
                  onClick={() => {
                    const uname = previewCreator.username;
                    setPreviewCreator(null);
                    navigate(`/creator/${uname}`);
                  }}
                  className="px-4 py-2 rounded-btn bg-forest text-canvas text-xs font-semibold"
                >
                  View Full Profile & Tiers
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
