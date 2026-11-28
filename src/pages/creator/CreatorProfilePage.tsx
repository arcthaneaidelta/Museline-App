import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import {
  UserCheck,
  MapPin,
  Globe,
  Camera,
  Heart,
  MessageSquare,
  Lock,
  Share2,
  Bookmark,
  ShieldAlert,
  CheckCircle2,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

export const CreatorProfilePage: React.FC = () => {
  const { username } = useParams<{ username: string }>();
  const navigate = useNavigate();
  const {
    creators,
    posts,
    subscriptions,
    followedCreatorIds,
    likedPostIds,
    bookmarkedPostIds,
    toggleFollow,
    toggleLike,
    toggleBookmark,
    openCheckout,
    openReportModal,
    showToast,
  } = useStore();

  const [activeTab, setActiveTab] = useState<'posts' | 'media' | 'tiers' | 'about'>('posts');
  const [activeCommentPostId, setActiveCommentPostId] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');

  const creator = creators.find(
    (c) => c.username.toLowerCase() === (username || '').toLowerCase()
  ) || creators[0];

  const isFollowing = followedCreatorIds.includes(creator.id);
  const activeSubscription = subscriptions.find(
    (s) => s.creatorId === creator.id && s.status === 'active'
  );

  const creatorPosts = posts.filter((p) => p.creatorId === creator.id && p.status === 'published');

  const handleShare = (postCaption: string) => {
    navigator.clipboard?.writeText(window.location.href);
    showToast('Monograph link copied to clipboard!', 'info');
  };

  const handleSendComment = (postId: string) => {
    if (!commentText.trim()) return;
    useStore.getState().addComment(postId, commentText);
    setCommentText('');
    setActiveCommentPostId(null);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-8 animate-fade-in">
      {/* 5.3 Profile Header */}
      <div className="bg-canvas rounded-card border border-surface overflow-hidden shadow-subtle">
        {/* Large Cover Photograph */}
        <div className="relative h-48 sm:h-72 w-full bg-surface overflow-hidden">
          <img
            src={creator.coverImage}
            alt=""
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
          <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-canvas/90 backdrop-blur-md text-xs font-medium text-forest shadow-xs">
            {creator.category}
          </span>
        </div>

        {/* Profile Info Strip */}
        <div className="p-6 relative">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 -mt-16 sm:-mt-20 mb-4">
            {/* Avatar & Badges */}
            <div className="flex items-end gap-4">
              <img
                src={creator.avatar}
                alt={creator.name}
                className="w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover ring-4 ring-canvas shadow-elevated bg-canvas"
              />
              <div className="pb-2">
                <div className="flex items-center gap-2">
                  <h1 className="font-serif text-2xl sm:text-3xl font-bold text-forest">
                    {creator.name}
                  </h1>
                  {creator.verified && <UserCheck className="w-5 h-5 text-sage shrink-0" />}
                </div>
                <span className="text-xs text-charcoal-subtle">
                  @{creator.username} · Joined {creator.joinedDate}
                </span>
              </div>
            </div>

            {/* Header Actions */}
            <div className="flex items-center gap-2.5 w-full sm:w-auto">
              <button
                onClick={() => toggleFollow(creator.id)}
                className={`flex-1 sm:flex-initial px-4 py-2 rounded-btn text-xs font-semibold transition-colors ${
                  isFollowing
                    ? 'border border-forest/30 text-forest hover:bg-surface'
                    : 'bg-surface hover:bg-surface/80 text-charcoal'
                }`}
              >
                {isFollowing ? 'Following' : 'Follow'}
              </button>

              <button
                onClick={() => {
                  useStore.getState().setPersonaRole('subscriber');
                  navigate('/app/messages');
                }}
                className="flex-1 sm:flex-initial px-4 py-2 rounded-btn border border-surface hover:bg-surface text-xs font-semibold text-charcoal flex items-center justify-center gap-1.5"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Message</span>
              </button>

              {activeSubscription ? (
                <div className="flex items-center gap-1.5 px-4 py-2 rounded-btn bg-emerald-100 text-emerald-900 text-xs font-semibold border border-emerald-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  <span>Subscribed ({activeSubscription.tierName})</span>
                </div>
              ) : (
                <button
                  onClick={() => openCheckout(creator, creator.tiers[1] || creator.tiers[0])}
                  className="flex-1 sm:flex-initial px-5 py-2 rounded-btn bg-forest hover:bg-forest-light text-canvas text-xs font-semibold shadow-subtle flex items-center justify-center gap-1.5 transition-all editorial-btn"
                >
                  <Sparkles className="w-3.5 h-3.5 text-champagne" />
                  <span>Subscribe from ${creator.monthlyStartingPrice}/mo</span>
                </button>
              )}
            </div>
          </div>

          {/* Bio & Details */}
          <div className="space-y-3 pt-2">
            <p className="text-xs sm:text-sm text-charcoal-muted max-w-3xl leading-relaxed">
              {creator.bio}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-charcoal-subtle pt-1">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-forest" />
                {creator.location}
              </span>
              <span>·</span>
              <span>
                <strong className="text-forest font-semibold">{creator.subscriberCount.toLocaleString()}</strong> subscribers
              </span>
              <span>·</span>
              <span>
                <strong className="text-forest font-semibold">{creator.followerCount.toLocaleString()}</strong> followers
              </span>
              {creator.socials.website && (
                <>
                  <span>·</span>
                  <a
                    href={creator.socials.website}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 hover:text-forest"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>Portfolio</span>
                  </a>
                </>
              )}
              {creator.socials.instagram && (
                <>
                  <span>·</span>
                  <span className="flex items-center gap-1">
                    <Camera className="w-3.5 h-3.5" />
                    <span>@{creator.socials.instagram}</span>
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Profile Tabs */}
        <div className="flex border-t border-surface px-6 bg-surface/20">
          <button
            onClick={() => setActiveTab('posts')}
            className={`py-3 px-4 text-xs font-semibold border-b-2 transition-colors ${
              activeTab === 'posts'
                ? 'border-forest text-forest'
                : 'border-transparent text-charcoal-muted hover:text-charcoal'
            }`}
          >
            Monographs ({creatorPosts.length})
          </button>
          <button
            onClick={() => setActiveTab('tiers')}
            className={`py-3 px-4 text-xs font-semibold border-b-2 transition-colors ${
              activeTab === 'tiers'
                ? 'border-forest text-forest'
                : 'border-transparent text-charcoal-muted hover:text-charcoal'
            }`}
          >
            Membership Tiers ({creator.tiers.length})
          </button>
          <button
            onClick={() => setActiveTab('about')}
            className={`py-3 px-4 text-xs font-semibold border-b-2 transition-colors ${
              activeTab === 'about'
                ? 'border-forest text-forest'
                : 'border-transparent text-charcoal-muted hover:text-charcoal'
            }`}
          >
            About & Studio Philosophy
          </button>
        </div>
      </div>

      {/* Tab: Posts Grid */}
      {activeTab === 'posts' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {creatorPosts.map((post) => {
              const isLiked = likedPostIds.includes(post.id);
              const isBookmarked = bookmarkedPostIds.includes(post.id);
              const isLocked = post.isLocked && !activeSubscription;

              return (
                <div
                  key={post.id}
                  className="bg-canvas rounded-card border border-surface overflow-hidden shadow-subtle hover:shadow-elevated transition-shadow flex flex-col"
                >
                  {/* Post Header */}
                  <div className="p-4 flex items-center justify-between border-b border-surface/60">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={creator.avatar}
                        alt=""
                        className="w-8 h-8 rounded-full object-cover ring-1 ring-forest/15"
                      />
                      <div>
                        <div className="flex items-center gap-1">
                          <span className="text-xs font-bold text-forest">{creator.name}</span>
                          {creator.verified && <UserCheck className="w-3 h-3 text-sage" />}
                        </div>
                        <span className="text-[10px] text-charcoal-subtle block">
                          {post.publishedAt} · {post.category}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {isLocked ? (
                        <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-forest text-champagne text-[10px] font-semibold">
                          <Lock className="w-3 h-3" />
                          <span>{post.tierRequiredName || 'Subscribers Only'}</span>
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full bg-surface text-forest text-[10px] font-medium">
                          {post.accessLevel === 'everyone' ? 'Public Preview' : 'Unlocked'}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Post Media Container with Blur if Locked */}
                  <div className="relative aspect-[16/10] bg-surface overflow-hidden">
                    <img
                      src={post.mediaUrl}
                      alt=""
                      className={`w-full h-full object-cover transition-all duration-500 ${
                        isLocked ? 'filter blur-md scale-105' : 'filter-none scale-100'
                      }`}
                    />

                    {/* Locked Overlay with Call-to-Action (Scenario A) */}
                    {isLocked && (
                      <div className="absolute inset-0 bg-charcoal/50 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center text-canvas space-y-3">
                        <div className="w-10 h-10 rounded-full bg-canvas/20 border border-canvas/30 flex items-center justify-center">
                          <Lock className="w-5 h-5 text-champagne" />
                        </div>
                        <div>
                          <h4 className="font-serif text-base font-bold">
                            Locked Monograph
                          </h4>
                          <p className="text-[11px] text-canvas/80 mt-1 max-w-xs">
                            Available to {post.tierRequiredName || 'Subscribers'} tier members.
                          </p>
                        </div>
                        <button
                          onClick={() => {
                            const targetTier =
                              creator.tiers.find((t) => t.id === post.tierRequiredId) ||
                              creator.tiers[1] ||
                              creator.tiers[0];
                            openCheckout(creator, targetTier);
                          }}
                          className="px-4 py-2 rounded-btn bg-champagne hover:bg-champagne-light text-forest-dark text-xs font-semibold shadow-elevated transition-transform hover:scale-105"
                        >
                          Unlock Post (${creator.tiers[1]?.price || 12}/mo)
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Post Caption */}
                  <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                    <p className="text-xs text-charcoal leading-relaxed font-sans">
                      {post.caption}
                    </p>

                    {/* Post Actions Bar */}
                    <div className="pt-3 border-t border-surface flex items-center justify-between text-charcoal-muted">
                      <div className="flex items-center gap-4">
                        {/* Like */}
                        <button
                          onClick={() => toggleLike(post.id)}
                          className={`flex items-center gap-1.5 text-xs transition-colors ${
                            isLiked ? 'text-clay font-semibold' : 'hover:text-charcoal'
                          }`}
                        >
                          <Heart className={`w-4 h-4 ${isLiked ? 'fill-current text-clay' : ''}`} />
                          <span>{post.likesCount}</span>
                        </button>

                        {/* Comment */}
                        <button
                          onClick={() =>
                            setActiveCommentPostId(
                              activeCommentPostId === post.id ? null : post.id
                            )
                          }
                          className="flex items-center gap-1.5 text-xs hover:text-charcoal transition-colors"
                        >
                          <MessageSquare className="w-4 h-4" />
                          <span>{post.commentsCount}</span>
                        </button>

                        {/* Share */}
                        <button
                          onClick={() => handleShare(post.caption)}
                          className="text-xs hover:text-charcoal transition-colors"
                          title="Share post"
                        >
                          <Share2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center gap-3">
                        {/* Bookmark */}
                        <button
                          onClick={() => toggleBookmark(post.id)}
                          className={`text-xs transition-colors ${
                            isBookmarked ? 'text-forest font-semibold' : 'hover:text-charcoal'
                          }`}
                          title="Bookmark"
                        >
                          <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                        </button>

                        {/* Report (Scenario D) */}
                        <button
                          onClick={() =>
                            openReportModal('post', post.id, creator.name)
                          }
                          className="text-charcoal-subtle hover:text-clay transition-colors"
                          title="Report content violation"
                        >
                          <ShieldAlert className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Inline Comment Box */}
                    {activeCommentPostId === post.id && (
                      <div className="pt-2 flex items-center gap-2 border-t border-surface/50">
                        <input
                          type="text"
                          value={commentText}
                          onChange={(e) => setCommentText(e.target.value)}
                          placeholder="Add thoughtful critique or comment..."
                          className="flex-1 px-3 py-1.5 rounded-input bg-surface text-xs text-charcoal placeholder:text-charcoal-subtle focus:outline-none"
                          onKeyDown={(e) => e.key === 'Enter' && handleSendComment(post.id)}
                        />
                        <button
                          onClick={() => handleSendComment(post.id)}
                          className="px-3 py-1.5 rounded-btn bg-forest text-canvas text-xs font-semibold"
                        >
                          Post
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab: Membership Tiers */}
      {activeTab === 'tiers' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {creator.tiers.map((tier) => (
              <div
                key={tier.id}
                className={`p-6 rounded-card border bg-canvas flex flex-col justify-between shadow-subtle ${
                  tier.isPopular ? 'border-forest ring-1 ring-forest' : 'border-surface'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle font-semibold">
                      {tier.name}
                    </span>
                    {tier.isPopular && (
                      <span className="px-2 py-0.5 rounded-full bg-champagne-subtle text-champagne-dark text-[10px] font-bold border border-champagne/30">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <div>
                    <span className="font-serif text-3xl font-bold text-forest">
                      ${tier.price}
                    </span>
                    <span className="text-xs text-charcoal-subtle"> / month</span>
                  </div>

                  <p className="text-xs text-charcoal-muted leading-relaxed">
                    {tier.description}
                  </p>

                  <ul className="space-y-2 pt-2 border-t border-surface text-xs text-charcoal">
                    {tier.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-sage-dark shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6">
                  {activeSubscription?.tierId === tier.id ? (
                    <button
                      disabled
                      className="w-full py-2.5 rounded-btn bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200"
                    >
                      Active Membership
                    </button>
                  ) : (
                    <button
                      onClick={() => openCheckout(creator, tier)}
                      className={`w-full py-2.5 rounded-btn text-xs font-semibold transition-all ${
                        tier.isPopular
                          ? 'bg-forest hover:bg-forest-light text-canvas shadow-subtle'
                          : 'border border-forest/30 hover:bg-surface text-forest'
                      }`}
                    >
                      Join {tier.name} (${tier.price}/mo)
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: About Philosophy */}
      {activeTab === 'about' && (
        <div className="bg-canvas rounded-card p-6 sm:p-8 border border-surface shadow-subtle space-y-6">
          <h2 className="font-serif text-2xl font-bold text-forest">Studio Philosophy & Process</h2>
          <div className="prose text-xs sm:text-sm text-charcoal-muted leading-relaxed space-y-4 max-w-3xl">
            <p>
              "I believe that art should exist outside of short-form feed optimization. My monographs focus on capturing ephemeral sunlight, honest medium-format imperfections, and tactile studio practices."
            </p>
            <p>
              Subscribers receive direct access to high-resolution TIFF scans, custom color recipes developed for Hasselblad, and behind-the-scenes voice logs recorded during field expeditions in Lisbon, New York, and Paris.
            </p>
          </div>

          <div className="pt-4 border-t border-surface grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-surface/40">
              <span className="font-editorial text-[9px] uppercase tracking-wider text-charcoal-subtle block">
                Primary Medium
              </span>
              <strong className="text-forest mt-1 block font-serif text-sm">
                Kodak Portra & Hasselblad 500C/M
              </strong>
            </div>
            <div className="p-4 rounded-xl bg-surface/40">
              <span className="font-editorial text-[9px] uppercase tracking-wider text-charcoal-subtle block">
                Publishing Cadence
              </span>
              <strong className="text-forest mt-1 block font-serif text-sm">
                2 Full Monographs per Week
              </strong>
            </div>
            <div className="p-4 rounded-xl bg-surface/40">
              <span className="font-editorial text-[9px] uppercase tracking-wider text-charcoal-subtle block">
                Direct Response
              </span>
              <strong className="text-forest mt-1 block font-serif text-sm">
                Priority Inquiries Answered Daily
              </strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
