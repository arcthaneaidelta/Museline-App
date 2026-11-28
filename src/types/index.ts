export type PersonaRole = 'subscriber' | 'creator' | 'admin';

export interface UserPersona {
  id: string;
  name: string;
  username: string;
  role: PersonaRole;
  avatar: string;
  badge?: string;
  email: string;
  status: 'active' | 'suspended' | 'restricted';
}

export interface CreatorTier {
  id: string;
  creatorId: string;
  name: string;
  price: number;
  description: string;
  benefits: string[];
  isPopular?: boolean;
  memberCount: number;
  active: boolean;
}

export interface Creator {
  id: string;
  name: string;
  username: string;
  tagline: string;
  bio: string;
  category: string;
  location: string;
  avatar: string;
  coverImage: string;
  verified: boolean;
  followerCount: number;
  subscriberCount: number;
  monthlyStartingPrice: number;
  joinedDate: string;
  socials: {
    instagram?: string;
    twitter?: string;
    website?: string;
  };
  tiers: CreatorTier[];
  stats: {
    mrr: number;
    lifetimeEarnings: number;
    availableBalance: number;
    pendingPayout: number;
    retentionRate: number;
    activeSubscribers: number;
  };
}

export interface Post {
  id: string;
  creatorId: string;
  creatorName: string;
  creatorUsername: string;
  creatorAvatar: string;
  creatorVerified: boolean;
  caption: string;
  mediaUrl: string;
  mediaType: 'image' | 'video';
  accessLevel: 'everyone' | 'subscribers' | 'tier';
  tierRequiredId?: string;
  tierRequiredName?: string;
  isLocked: boolean;
  ppvPrice?: number;
  likesCount: number;
  commentsCount: number;
  viewsCount: number;
  publishedAt: string;
  category: string;
  status: 'published' | 'scheduled' | 'draft' | 'archived';
  isReported?: boolean;
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  text: string;
  createdAt: string;
}

export interface Subscription {
  id: string;
  subscriberId: string;
  creatorId: string;
  tierId: string;
  tierName: string;
  price: number;
  status: 'active' | 'cancelled' | 'expired' | 'past_due';
  startDate: string;
  nextRenewalDate: string;
  paymentMethod: string;
}

export interface MessageItem {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  content: string;
  mediaUrl?: string;
  mediaType?: 'image' | 'video';
  isLockedMedia?: boolean;
  unlockPrice?: number;
  isUnlocked?: boolean;
  createdAt: string;
  read: boolean;
}

export interface Conversation {
  id: string;
  creatorId: string;
  creatorName: string;
  creatorAvatar: string;
  creatorUsername: string;
  subscriberId: string;
  subscriberName: string;
  subscriberAvatar: string;
  lastMessage: string;
  lastMessageAt: string;
  unreadCount: number;
}

export interface Transaction {
  id: string;
  date: string;
  subscriberId: string;
  subscriberName: string;
  creatorId: string;
  creatorName: string;
  description: string;
  grossAmount: number;
  platformFee: number;
  creatorShare: number;
  status: 'successful' | 'pending' | 'failed' | 'refunded' | 'disputed';
  paymentMethod: string;
}

export interface PayoutRecord {
  id: string;
  creatorId: string;
  creatorName: string;
  amount: number;
  status: 'pending' | 'processing' | 'approved' | 'completed' | 'on_hold' | 'rejected';
  requestedAt: string;
  processedAt?: string;
  payoutMethod: string;
  accountEnding: string;
  notes?: string;
}

export interface ModerationReport {
  id: string;
  reportId: string;
  reporterId: string;
  reporterName: string;
  targetType: 'post' | 'media' | 'message' | 'creator';
  targetId: string;
  creatorId: string;
  creatorName: string;
  reason: 'harassment' | 'impersonation' | 'copyright' | 'non_consensual' | 'minor_safety' | 'spam' | 'other';
  details: string;
  priority: 'high' | 'medium' | 'low';
  status: 'pending' | 'in_review' | 'resolved' | 'dismissed';
  actionTaken?: string;
  adminNotes?: string;
  createdAt: string;
  evidenceSnippet?: string;
  mediaUrl?: string;
}

export interface NotificationItem {
  id: string;
  type: 'post' | 'renewal' | 'reply' | 'message' | 'membership' | 'payout' | 'system';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  link?: string;
}

export interface AuditLogItem {
  id: string;
  actor: string;
  action: string;
  target: string;
  result: string;
  timestamp: string;
  details?: string;
}
