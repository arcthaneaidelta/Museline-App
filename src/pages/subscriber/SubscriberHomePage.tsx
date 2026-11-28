import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import {
  Heart,
  MessageSquare,
  Bookmark,
  Share2,
  Lock,
  UserCheck,
  ShieldAlert,
  Sparkles,
  Plus,
  Compass,
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

export const SubscriberHomePage: React.FC = () => {
  const {
    posts,
    creators,
    subscriptions,
    likedPostIds,
    bookmarkedPostIds,
    blockedCreatorIds,
    toggleLike,
    toggleBookmark,
    openCheckout,
    openReportModal,
    showToast,
  } = useStore();

  const [activeCategory, setActiveCategory] = useState('All');
  const [commentOpenPostId, setCommentOpenPostId] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');
  const navigate = useNavigate();

  const categories = ['All', 'Photography', 'Music & Audio', 'Architecture', 'Culinary', 'Design & Craft'];

  // Filter posts excluding blocked creators and respecting category
  const visiblePosts = posts.filter((post) => {
    if (blockedCreatorIds.includes(post.creatorId)) return false;
    if (post.status !== 'published') return false;
    if (activeCategory !== 'All' && post.category !== activeCategory) return false;
    return true;
  });

  const handleShare = (postCaption: string) => {
    navigator.clipboard?.writeText(window.location.href);
    showToast('Monograph link copied to clipboard!', 'info');
  };

  const handleSendComment = (postId: string) => {
    if (!commentText.trim()) return;
    useStore.getState().addComment(postId, commentText);
    setCommentText('');
    setCommentOpenPostId(null);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-in">
      {/* Header Greeting */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-surface pb-6">
        <div>
          <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle font-semibold">
            SUBSCRIBER CHRONICLES
          </span>
          <h1 className="font-serif text-2xl sm:text-4xl font-bold text-forest">
            Welcome back, Alex.
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-muted mt-1">
            New monographs, field logs, and masterclasses from your patron circle.
          </p>
        </div>

        <Link
          to="/app/discover"
          className="self-start sm:self-auto flex items-center gap-2 px-3.5 py-2 rounded-btn bg-forest hover:bg-forest-light text-canvas text-xs font-semibold shadow-subtle transition-colors"
        >
          <Compass className="w-3.5 h-3.5 text-champagne" />
          <span>Discover More Creators</span>
        </Link>
      </div>

      {/* Stories / Followed Creators Strip */}
      <div className="space-y-2">
        <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle font-semibold px-1 block">
          Your Creative Circle
        </span>
        <div className="flex items-center gap-4 overflow-x-auto pb-2 scrollbar-none">
          {creators.slice(0, 8).map((creator) => (
            <button
              key={creator.id}
              onClick={() => navigate(`/creator/${creator.username}`)}
              className="flex flex-col items-center gap-1.5 shrink-0 group focus:outline-none"
            >
              <div className="relative p-0.5 rounded-full ring-2 ring-champagne group-hover:ring-forest transition-colors">
                <img
                  src={creator.avatar}
                  alt={creator.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
              </div>
              <span className="text-[10px] font-semibold text-charcoal max-w-[68px] truncate text-center group-hover:text-forest">
                {creator.name.split(' ')[0]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
              activeCategory === cat
                ? 'bg-forest text-canvas'
                : 'bg-surface hover:bg-surface/80 text-charcoal'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Main Feed Posts */}
      <div className="space-y-8">
        {visiblePosts.map((post) => {
          const isLiked = likedPostIds.includes(post.id);
          const isBookmarked = bookmarkedPostIds.includes(post.id);
          const hasActiveSub = subscriptions.some(
            (s) => s.creatorId === post.creatorId && s.status === 'active'
          );
          const isLocked = post.isLocked && !hasActiveSub;
          const postCreator = creators.find((c) => c.id === post.creatorId) || creators[0];

          return (
            <article
              key={post.id}
              className="bg-canvas rounded-card border border-surface overflow-hidden shadow-subtle hover:shadow-elevated transition-shadow editorial-card"
            >
              {/* Post Author Bar */}
              <div className="p-4 flex items-center justify-between border-b border-surface/70">
                <div className="flex items-center gap-3">
                  <Link to={`/creator/${post.creatorUsername}`}>
                    <img
                      src={post.creatorAvatar}
                      alt={post.creatorName}
                      className="w-10 h-10 rounded-full object-cover ring-1 ring-forest/20 hover:ring-champagne transition-colors"
                    />
                  </Link>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <Link
                        to={`/creator/${post.creatorUsername}`}
                        className="text-xs font-bold text-forest hover:underline"
                      >
                        {post.creatorName}
                      </Link>
                      {post.creatorVerified && <UserCheck className="w-3.5 h-3.5 text-sage" />}
                    </div>
                    <span className="text-[10px] text-charcoal-subtle block">
                      @{post.creatorUsername} · {post.publishedAt} · {post.category}
                    </span>
                  </div>
                </div>

                {/* Access badge */}
                <div>
                  {isLocked ? (
                    <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-forest text-champagne text-[10px] font-semibold">
                      <Lock className="w-3 h-3" />
                      <span>{post.tierRequiredName || 'Subscribers Only'}</span>
                    </span>
                  ) : (
                    <span className="px-2.5 py-0.5 rounded-full bg-surface text-forest text-[10px] font-medium">
                      {post.accessLevel === 'everyone' ? 'Public Preview' : 'Unlocked with Membership'}
                    </span>
                  )}
                </div>
              </div>

              {/* Media Container with Locked Blur */}
              <div className="relative aspect-[16/10] bg-surface overflow-hidden">
                <img
                  src={post.mediaUrl}
                  alt=""
                  className={`w-full h-full object-cover transition-all duration-500 ${
                    isLocked ? 'filter blur-md scale-105' : 'filter-none scale-100'
                  }`}
                />

                {/* Locked Overlay with Call to Action (Scenario A) */}
                {isLocked && (
                  <div className="absolute inset-0 bg-charcoal/50 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center text-canvas space-y-3">
                    <div className="w-12 h-12 rounded-full bg-canvas/15 border border-canvas/20 flex items-center justify-center">
                      <Lock className="w-6 h-6 text-champagne" />
                    </div>
                    <div>
                      <h4 className="font-serif text-lg font-bold">
                        Exclusive Patron Monograph
                      </h4>
                      <p className="text-xs text-canvas/80 mt-1 max-w-sm">
                        Available to <strong>{post.tierRequiredName || 'Subscribers'}</strong> tier members. Join to unlock all raw scans, lighting notes, and masterclasses.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        const targetTier =
                          postCreator.tiers.find((t) => t.id === post.tierRequiredId) ||
                          postCreator.tiers[1] ||
                          postCreator.tiers[0];
                        openCheckout(postCreator, targetTier);
                      }}
                      className="px-5 py-2.5 rounded-btn bg-champagne hover:bg-champagne-light text-forest-dark text-xs font-semibold shadow-elevated transition-transform hover:scale-105"
                    >
                      Unlock for ${postCreator.tiers[1]?.price || 12}.00 / month
                    </button>
                  </div>
                )}
              </div>

              {/* Caption & Interaction */}
              <div className="p-4 sm:p-5 space-y-4">
                <p className="text-xs sm:text-sm text-charcoal leading-relaxed font-sans">
                  {post.caption}
                </p>

                {/* Action Strip */}
                <div className="pt-3 border-t border-surface flex items-center justify-between text-charcoal-muted">
                  <div className="flex items-center gap-5">
                    {/* Like button */}
                    <button
                      onClick={() => toggleLike(post.id)}
                      className={`flex items-center gap-1.5 text-xs transition-colors ${
                        isLiked ? 'text-clay font-semibold' : 'hover:text-charcoal'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isLiked ? 'fill-current text-clay' : ''}`} />
                      <span>{post.likesCount}</span>
                    </button>

                    {/* Comment button */}
                    <button
                      onClick={() =>
                        setCommentOpenPostId(commentOpenPostId === post.id ? null : post.id)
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
                      title="Share link"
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
                      title="Save to collection"
                    >
                      <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                    </button>

                    {/* Report (Scenario D) */}
                    <button
                      onClick={() => openReportModal('post', post.id, post.creatorName)}
                      className="text-charcoal-subtle hover:text-clay transition-colors"
                      title="Report content violation"
                    >
                      <ShieldAlert className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Inline Comment Form */}
                {commentOpenPostId === post.id && (
                  <div className="pt-2 flex items-center gap-2 border-t border-surface/50">
                    <input
                      type="text"
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Write a thoughtful comment..."
                      className="flex-1 px-3 py-2 rounded-input bg-surface text-xs text-charcoal placeholder:text-charcoal-subtle focus:outline-none"
                      onKeyDown={(e) => e.key === 'Enter' && handleSendComment(post.id)}
                    />
                    <button
                      onClick={() => handleSendComment(post.id)}
                      className="px-4 py-2 rounded-btn bg-forest text-canvas text-xs font-semibold"
                    >
                      Post
                    </button>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
