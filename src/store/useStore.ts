import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  PersonaRole,
  UserPersona,
  Creator,
  Post,
  Subscription,
  Conversation,
  MessageItem,
  Transaction,
  PayoutRecord,
  ModerationReport,
  NotificationItem,
  AuditLogItem,
  CreatorTier,
} from '../types';
import {
  INITIAL_PERSONAS,
  INITIAL_CREATORS,
  INITIAL_POSTS,
  INITIAL_SUBSCRIPTIONS,
  INITIAL_CONVERSATIONS,
  INITIAL_MESSAGES,
  INITIAL_TRANSACTIONS,
  INITIAL_PAYOUTS,
  INITIAL_MODERATION,
  INITIAL_NOTIFICATIONS,
  INITIAL_AUDIT_LOGS,
} from '../data/seedData';

interface AppState {
  // Current Persona
  currentPersonaRole: PersonaRole;
  personas: Record<string, UserPersona>;
  
  // Data collections
  creators: Creator[];
  posts: Post[];
  subscriptions: Subscription[];
  conversations: Conversation[];
  messages: MessageItem[];
  transactions: Transaction[];
  payouts: PayoutRecord[];
  moderationReports: ModerationReport[];
  notifications: NotificationItem[];
  auditLogs: AuditLogItem[];
  
  // Subscriber preferences
  likedPostIds: string[];
  bookmarkedPostIds: string[];
  followedCreatorIds: string[];
  blockedCreatorIds: string[];
  unlockedMediaMessageIds: string[];

  // Global UI State
  isGlobalSearchOpen: boolean;
  activeCheckoutTier: { creator: Creator; tier: CreatorTier } | null;
  activeReportTarget: { targetType: 'post' | 'media' | 'message' | 'creator'; targetId: string; creatorName: string } | null;
  activeToast: { id: string; type: 'success' | 'error' | 'info' | 'warning'; message: string } | null;

  // Actions
  setPersonaRole: (role: PersonaRole) => void;
  resetDemoData: () => void;
  
  // UI Controls
  openGlobalSearch: () => void;
  closeGlobalSearch: () => void;
  openCheckout: (creator: Creator, tier: CreatorTier) => void;
  closeCheckout: () => void;
  openReportModal: (targetType: 'post' | 'media' | 'message' | 'creator', targetId: string, creatorName: string) => void;
  closeReportModal: () => void;
  showToast: (message: string, type?: 'success' | 'error' | 'info' | 'warning') => void;
  dismissToast: () => void;

  // Subscriber Actions
  toggleFollow: (creatorId: string) => void;
  toggleLike: (postId: string) => void;
  toggleBookmark: (postId: string) => void;
  addComment: (postId: string, text: string) => void;
  subscribeToCreator: (creatorId: string, tierId: string, paymentMethod: string, shouldFail?: boolean) => { success: boolean; error?: string };
  cancelSubscription: (subscriptionId: string) => void;
  reactivateSubscription: (subscriptionId: string) => void;
  sendMessage: (conversationId: string, content: string, mediaUrl?: string) => void;
  unlockMediaMessage: (messageId: string, price: number) => void;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  toggleBlockCreator: (creatorId: string) => void;

  // Creator Actions
  createPost: (postData: Omit<Post, 'id' | 'likesCount' | 'commentsCount' | 'viewsCount' | 'publishedAt'>) => void;
  deletePost: (postId: string) => void;
  archivePost: (postId: string) => void;
  requestPayout: (amount: number, payoutMethod: string) => { success: boolean; error?: string };
  updateCreatorTiers: (creatorId: string, tiers: CreatorTier[]) => void;
  updateCreatorProfile: (creatorId: string, updates: Partial<Creator>) => void;

  // Admin Actions
  updateModerationStatus: (reportId: string, status: 'resolved' | 'dismissed', actionTaken?: string, adminNotes?: string) => void;
  removeContentByAdmin: (targetType: string, targetId: string, reportId: string) => void;
  updatePayoutStatus: (payoutId: string, status: 'approved' | 'completed' | 'on_hold' | 'rejected', notes?: string) => void;
  toggleUserSuspension: (userId: string) => void;
  submitModerationReport: (report: Omit<ModerationReport, 'id' | 'reportId' | 'status' | 'createdAt'>) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      currentPersonaRole: 'subscriber',
      personas: INITIAL_PERSONAS,
      creators: INITIAL_CREATORS,
      posts: INITIAL_POSTS,
      subscriptions: INITIAL_SUBSCRIPTIONS,
      conversations: INITIAL_CONVERSATIONS,
      messages: INITIAL_MESSAGES,
      transactions: INITIAL_TRANSACTIONS,
      payouts: INITIAL_PAYOUTS,
      moderationReports: INITIAL_MODERATION,
      notifications: INITIAL_NOTIFICATIONS,
      auditLogs: INITIAL_AUDIT_LOGS,

      likedPostIds: ['post_sofia_1', 'post_mateo_1'],
      bookmarkedPostIds: ['post_mateo_1'],
      followedCreatorIds: ['creator_sofia', 'creator_mateo', 'creator_elena'],
      blockedCreatorIds: [],
      unlockedMediaMessageIds: [],

      isGlobalSearchOpen: false,
      activeCheckoutTier: null,
      activeReportTarget: null,
      activeToast: null,

      setPersonaRole: (role) => {
        set({ currentPersonaRole: role });
        get().showToast(`Switched to ${INITIAL_PERSONAS[role].name} (${role.toUpperCase()})`, 'info');
      },

      resetDemoData: () => {
        set({
          currentPersonaRole: 'subscriber',
          personas: INITIAL_PERSONAS,
          creators: INITIAL_CREATORS,
          posts: INITIAL_POSTS,
          subscriptions: INITIAL_SUBSCRIPTIONS,
          conversations: INITIAL_CONVERSATIONS,
          messages: INITIAL_MESSAGES,
          transactions: INITIAL_TRANSACTIONS,
          payouts: INITIAL_PAYOUTS,
          moderationReports: INITIAL_MODERATION,
          notifications: INITIAL_NOTIFICATIONS,
          auditLogs: INITIAL_AUDIT_LOGS,
          likedPostIds: ['post_sofia_1', 'post_mateo_1'],
          bookmarkedPostIds: ['post_mateo_1'],
          followedCreatorIds: ['creator_sofia', 'creator_mateo', 'creator_elena'],
          blockedCreatorIds: [],
          unlockedMediaMessageIds: [],
        });
        get().showToast('Demo environment reset to initial state', 'success');
      },

      openGlobalSearch: () => set({ isGlobalSearchOpen: true }),
      closeGlobalSearch: () => set({ isGlobalSearchOpen: false }),

      openCheckout: (creator, tier) => set({ activeCheckoutTier: { creator, tier } }),
      closeCheckout: () => set({ activeCheckoutTier: null }),

      openReportModal: (targetType, targetId, creatorName) =>
        set({ activeReportTarget: { targetType, targetId, creatorName } }),
      closeReportModal: () => set({ activeReportTarget: null }),

      showToast: (message, type = 'info') => {
        const id = 'toast_' + Date.now();
        set({ activeToast: { id, type, message } });
        setTimeout(() => {
          if (get().activeToast?.id === id) {
            set({ activeToast: null });
          }
        }, 3600);
      },
      dismissToast: () => set({ activeToast: null }),

      toggleFollow: (creatorId) => {
        const followed = get().followedCreatorIds.includes(creatorId);
        const updated = followed
          ? get().followedCreatorIds.filter((id) => id !== creatorId)
          : [...get().followedCreatorIds, creatorId];
        
        // Update creator follower count
        const updatedCreators = get().creators.map((c) =>
          c.id === creatorId ? { ...c, followerCount: c.followerCount + (followed ? -1 : 1) } : c
        );

        set({ followedCreatorIds: updated, creators: updatedCreators });
        get().showToast(followed ? 'Unfollowed creator' : 'Now following creator', 'info');
      },

      toggleLike: (postId) => {
        const liked = get().likedPostIds.includes(postId);
        const updated = liked
          ? get().likedPostIds.filter((id) => id !== postId)
          : [...get().likedPostIds, postId];

        const updatedPosts = get().posts.map((p) =>
          p.id === postId ? { ...p, likesCount: p.likesCount + (liked ? -1 : 1) } : p
        );

        set({ likedPostIds: updated, posts: updatedPosts });
      },

      toggleBookmark: (postId) => {
        const bookmarked = get().bookmarkedPostIds.includes(postId);
        const updated = bookmarked
          ? get().bookmarkedPostIds.filter((id) => id !== postId)
          : [...get().bookmarkedPostIds, postId];
        set({ bookmarkedPostIds: updated });
        get().showToast(bookmarked ? 'Removed from saved collection' : 'Saved to personal collection', 'info');
      },

      addComment: (postId, text) => {
        if (!text.trim()) return;
        const currentPersona = get().personas[get().currentPersonaRole];
        const updatedPosts = get().posts.map((p) =>
          p.id === postId ? { ...p, commentsCount: p.commentsCount + 1 } : p
        );
        set({ posts: updatedPosts });
        get().showToast(`Comment posted as ${currentPersona.name}`, 'success');
      },

      subscribeToCreator: (creatorId, tierId, paymentMethod, shouldFail = false) => {
        const creator = get().creators.find((c) => c.id === creatorId);
        const tier = creator?.tiers.find((t) => t.id === tierId);

        if (!creator || !tier) {
          return { success: false, error: 'Creator or membership tier not found' };
        }

        const now = new Date();
        const dateStr = now.toISOString().replace('T', ' ').substring(0, 16);
        const txnId = 'txn_' + Math.floor(1000 + Math.random() * 9000);

        // Simulated payment failure branch
        if (shouldFail || paymentMethod.includes('Decline') || paymentMethod.includes('Failure')) {
          const failedTxn: Transaction = {
            id: txnId,
            date: dateStr,
            subscriberId: 'user_alex',
            subscriberName: 'Alex Morgan',
            creatorId: creator.id,
            creatorName: creator.name,
            description: `Membership Payment Declined — ${tier.name}`,
            grossAmount: tier.price,
            platformFee: 0,
            creatorShare: 0,
            status: 'failed',
            paymentMethod: paymentMethod || 'Visa •• 9999 (Simulated Failure)',
          };

          set((state) => ({ transactions: [failedTxn, ...state.transactions] }));
          return {
            success: false,
            error: 'Simulated Payment Declined: Card issuer reported insufficient demo funds. Please retry with a valid demo card.',
          };
        }

        // Successful subscription processing
        const subId = 'sub_' + Date.now();
        const nextMonth = new Date(now);
        nextMonth.setMonth(nextMonth.getMonth() + 1);
        const renewalDateStr = nextMonth.toISOString().split('T')[0];

        const newSubscription: Subscription = {
          id: subId,
          subscriberId: 'user_alex',
          creatorId: creator.id,
          tierId: tier.id,
          tierName: tier.name,
          price: tier.price,
          status: 'active',
          startDate: now.toISOString().split('T')[0],
          nextRenewalDate: renewalDateStr,
          paymentMethod: paymentMethod || 'Mastercard ending in 4022',
        };

        const platformFee = Number((tier.price * 0.15).toFixed(2));
        const creatorShare = Number((tier.price - platformFee).toFixed(2));

        const newTxn: Transaction = {
          id: txnId,
          date: dateStr,
          subscriberId: 'user_alex',
          subscriberName: 'Alex Morgan',
          creatorId: creator.id,
          creatorName: creator.name,
          description: `Monthly Membership — ${tier.name}`,
          grossAmount: tier.price,
          platformFee,
          creatorShare,
          status: 'successful',
          paymentMethod: paymentMethod || 'Mastercard •• 4022',
        };

        // Update creator metrics
        const updatedCreators = get().creators.map((c) => {
          if (c.id === creator.id) {
            return {
              ...c,
              subscriberCount: c.subscriberCount + 1,
              stats: {
                ...c.stats,
                mrr: c.stats.mrr + tier.price,
                lifetimeEarnings: c.stats.lifetimeEarnings + creatorShare,
                availableBalance: c.stats.availableBalance + creatorShare,
                activeSubscribers: c.stats.activeSubscribers + 1,
              },
            };
          }
          return c;
        });

        // Automatically unlock previously locked posts of this creator for this tier!
        const updatedPosts = get().posts.map((p) => {
          if (p.creatorId === creator.id) {
            return { ...p, isLocked: false };
          }
          return p;
        });

        // Notification for subscriber
        const newNotif: NotificationItem = {
          id: 'notif_' + Date.now(),
          type: 'membership',
          title: `Welcome to ${creator.name}'s ${tier.name}`,
          message: `Your subscription is active. All exclusive monograph posts, scans and creator messages are unlocked.`,
          read: false,
          createdAt: 'Just now',
          link: `/creator/${creator.username}`,
        };

        set((state) => ({
          subscriptions: [newSubscription, ...state.subscriptions.filter((s) => s.creatorId !== creator.id)],
          transactions: [newTxn, ...state.transactions],
          creators: updatedCreators,
          posts: updatedPosts,
          notifications: [newNotif, ...state.notifications],
          activeCheckoutTier: null,
        }));

        get().showToast(`Successfully joined ${creator.name}'s ${tier.name}!`, 'success');
        return { success: true };
      },

      cancelSubscription: (subscriptionId) => {
        const sub = get().subscriptions.find((s) => s.id === subscriptionId);
        if (!sub) return;

        const updatedSubscriptions = get().subscriptions.map((s) =>
          s.id === subscriptionId ? { ...s, status: 'cancelled' as const } : s
        );

        // Update creator stats
        const updatedCreators = get().creators.map((c) => {
          if (c.id === sub.creatorId) {
            return {
              ...c,
              subscriberCount: Math.max(0, c.subscriberCount - 1),
              stats: {
                ...c.stats,
                mrr: Math.max(0, c.stats.mrr - sub.price),
                activeSubscribers: Math.max(0, c.stats.activeSubscribers - 1),
              },
            };
          }
          return c;
        });

        set({ subscriptions: updatedSubscriptions, creators: updatedCreators });
        get().showToast('Membership cancelled. Access remains active until the end of your billing cycle.', 'info');
      },

      reactivateSubscription: (subscriptionId) => {
        const sub = get().subscriptions.find((s) => s.id === subscriptionId);
        if (!sub) return;

        const updatedSubscriptions = get().subscriptions.map((s) =>
          s.id === subscriptionId ? { ...s, status: 'active' as const } : s
        );

        const updatedCreators = get().creators.map((c) => {
          if (c.id === sub.creatorId) {
            return {
              ...c,
              subscriberCount: c.subscriberCount + 1,
              stats: {
                ...c.stats,
                mrr: c.stats.mrr + sub.price,
                activeSubscribers: c.stats.activeSubscribers + 1,
              },
            };
          }
          return c;
        });

        set({ subscriptions: updatedSubscriptions, creators: updatedCreators });
        get().showToast('Membership reactivated!', 'success');
      },

      sendMessage: (conversationId, content, mediaUrl) => {
        if (!content.trim() && !mediaUrl) return;

        const currentRole = get().currentPersonaRole;
        const currentPersona = get().personas[currentRole];
        const newMsgId = 'msg_' + Date.now();

        const newMsg: MessageItem = {
          id: newMsgId,
          conversationId,
          senderId: currentPersona.id,
          senderName: currentPersona.name,
          senderAvatar: currentPersona.avatar,
          content,
          mediaUrl,
          createdAt: 'Just now',
          read: true,
        };

        const updatedConversations = get().conversations.map((c) =>
          c.id === conversationId
            ? { ...c, lastMessage: content || 'Shared media attachment', lastMessageAt: 'Just now', unreadCount: 0 }
            : c
        );

        set((state) => ({
          messages: [...state.messages, newMsg],
          conversations: updatedConversations,
        }));

        // If Alex sends message to Sofia, trigger realistic simulated reply after 1.8s
        if (currentRole === 'subscriber' && conversationId === 'conv_sofia_alex') {
          setTimeout(() => {
            const replyMsgId = 'msg_reply_' + Date.now();
            const replyMsg: MessageItem = {
              id: replyMsgId,
              conversationId: 'conv_sofia_alex',
              senderId: 'creator_sofia',
              senderName: 'Sofia Bennett',
              senderAvatar: INITIAL_CREATORS[0].avatar,
              content: 'Thank you for reaching out Alex! That lighting setup uses a 6x6 bleached muslin overhead with natural late sunlight skimming across.',
              createdAt: 'Just now',
              read: false,
            };

            set((state) => ({
              messages: [...state.messages, replyMsg],
              conversations: state.conversations.map((c) =>
                c.id === 'conv_sofia_alex'
                  ? { ...c, lastMessage: replyMsg.content, lastMessageAt: 'Just now', unreadCount: c.unreadCount + 1 }
                  : c
              ),
              notifications: [
                {
                  id: 'notif_' + Date.now(),
                  type: 'message',
                  title: 'New reply from Sofia Bennett',
                  message: 'Sofia replied to your message.',
                  read: false,
                  createdAt: 'Just now',
                  link: '/app/messages',
                },
                ...state.notifications,
              ],
            }));
          }, 1800);
        }
      },

      unlockMediaMessage: (messageId, price) => {
        const txnId = 'txn_' + Math.floor(1000 + Math.random() * 9000);
        const now = new Date().toISOString().replace('T', ' ').substring(0, 16);
        const platformFee = Number((price * 0.15).toFixed(2));
        const creatorShare = Number((price - platformFee).toFixed(2));

        const newTxn: Transaction = {
          id: txnId,
          date: now,
          subscriberId: 'user_alex',
          subscriberName: 'Alex Morgan',
          creatorId: 'creator_sofia',
          creatorName: 'Sofia Bennett',
          description: 'Direct Message Exclusive Media Unlock',
          grossAmount: price,
          platformFee,
          creatorShare,
          status: 'successful',
          paymentMethod: 'Mastercard •• 4022',
        };

        const updatedMessages = get().messages.map((m) =>
          m.id === messageId ? { ...m, isUnlocked: true } : m
        );

        set((state) => ({
          messages: updatedMessages,
          transactions: [newTxn, ...state.transactions],
          unlockedMediaMessageIds: [...state.unlockedMediaMessageIds, messageId],
        }));

        get().showToast(`Unlocked media preview ($${price.toFixed(2)})!`, 'success');
      },

      markNotificationAsRead: (id) => {
        set((state) => ({
          notifications: state.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
        }));
      },

      markAllNotificationsAsRead: () => {
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, read: true })),
        }));
        get().showToast('All notifications marked as read', 'info');
      },

      toggleBlockCreator: (creatorId) => {
        const blocked = get().blockedCreatorIds.includes(creatorId);
        const updated = blocked
          ? get().blockedCreatorIds.filter((id) => id !== creatorId)
          : [...get().blockedCreatorIds, creatorId];
        set({ blockedCreatorIds: updated });
        get().showToast(blocked ? 'Account unblocked' : 'Account blocked and hidden from your feed', 'info');
      },

      createPost: (postData) => {
        const newPost: Post = {
          ...postData,
          id: 'post_' + Date.now(),
          likesCount: 0,
          commentsCount: 0,
          viewsCount: 1,
          publishedAt: 'Just now',
        };

        set((state) => ({
          posts: [newPost, ...state.posts],
        }));
        get().showToast('Post published successfully!', 'success');
      },

      deletePost: (postId) => {
        set((state) => ({
          posts: state.posts.filter((p) => p.id !== postId),
        }));
        get().showToast('Post deleted', 'info');
      },

      archivePost: (postId) => {
        set((state) => ({
          posts: state.posts.map((p) =>
            p.id === postId ? { ...p, status: p.status === 'archived' ? 'published' : 'archived' } : p
          ),
        }));
        get().showToast('Post archive status updated', 'info');
      },

      requestPayout: (amount, payoutMethod) => {
        const sofia = get().creators.find((c) => c.id === 'creator_sofia');
        if (!sofia) return { success: false, error: 'Creator not found' };

        if (amount <= 0) {
          return { success: false, error: 'Please enter an amount greater than zero' };
        }
        if (amount > sofia.stats.availableBalance) {
          return { success: false, error: `Requested amount exceeds available balance ($${sofia.stats.availableBalance.toFixed(2)})` };
        }

        const payoutId = 'payout_' + Math.floor(1000 + Math.random() * 9000);
        const now = new Date().toISOString().replace('T', ' ').substring(0, 16);

        const newPayout: PayoutRecord = {
          id: payoutId,
          creatorId: sofia.id,
          creatorName: sofia.name,
          amount,
          status: 'pending',
          requestedAt: now,
          payoutMethod: payoutMethod || 'Direct Wire · Millennium BCP',
          accountEnding: '•• 4910',
          notes: 'Payout requested via Creator Studio dashboard.',
        };

        const updatedCreators = get().creators.map((c) => {
          if (c.id === 'creator_sofia') {
            return {
              ...c,
              stats: {
                ...c.stats,
                availableBalance: Number((c.stats.availableBalance - amount).toFixed(2)),
                pendingPayout: Number((c.stats.pendingPayout + amount).toFixed(2)),
              },
            };
          }
          return c;
        });

        set((state) => ({
          payouts: [newPayout, ...state.payouts],
          creators: updatedCreators,
          auditLogs: [
            {
              id: 'log_' + Date.now(),
              actor: 'Sofia Bennett (Creator)',
              action: 'Requested Payout Disbursement',
              target: `$${amount.toFixed(2)} to Millennium BCP (•• 4910)`,
              result: 'Disbursement queued in Admin Payout Approval ledger',
              timestamp: now,
            },
            ...state.auditLogs,
          ],
        }));

        get().showToast(`Payout request for $${amount.toFixed(2)} submitted for admin review!`, 'success');
        return { success: true };
      },

      updateCreatorTiers: (creatorId, tiers) => {
        set((state) => ({
          creators: state.creators.map((c) => (c.id === creatorId ? { ...c, tiers } : c)),
        }));
        get().showToast('Membership plan tiers updated!', 'success');
      },

      updateCreatorProfile: (creatorId, updates) => {
        set((state) => ({
          creators: state.creators.map((c) => (c.id === creatorId ? { ...c, ...updates } : c)),
        }));
        get().showToast('Creator profile settings saved', 'success');
      },

      updateModerationStatus: (reportId, status, actionTaken, adminNotes) => {
        const report = get().moderationReports.find((r) => r.id === reportId);
        const now = new Date().toISOString().replace('T', ' ').substring(0, 16);

        set((state) => ({
          moderationReports: state.moderationReports.map((r) =>
            r.id === reportId ? { ...r, status, actionTaken, adminNotes } : r
          ),
          auditLogs: [
            {
              id: 'log_' + Date.now(),
              actor: 'Platform Administrator (admin@museline.demo)',
              action: `Moderation Decision: ${status.toUpperCase()}`,
              target: report ? `${report.reportId} (${report.reason})` : reportId,
              result: actionTaken || `Case marked as ${status}`,
              timestamp: now,
              details: adminNotes,
            },
            ...state.auditLogs,
          ],
        }));

        get().showToast(`Report ${status === 'resolved' ? 'resolved' : 'dismissed'}`, 'success');
      },

      removeContentByAdmin: (targetType, targetId, reportId) => {
        const now = new Date().toISOString().replace('T', ' ').substring(0, 16);

        if (targetType === 'post') {
          set((state) => ({
            posts: state.posts.filter((p) => p.id !== targetId),
          }));
        }

        get().updateModerationStatus(reportId, 'resolved', `Content removed by Administrator`, 'Content violated platform standards');
        get().showToast('Reported content removed and audit log updated', 'warning');
      },

      updatePayoutStatus: (payoutId, status, notes) => {
        const payout = get().payouts.find((p) => p.id === payoutId);
        if (!payout) return;

        const now = new Date().toISOString().replace('T', ' ').substring(0, 16);

        // If approved or completed, clear the pending balance on the creator's stats
        const updatedCreators = get().creators.map((c) => {
          if (c.id === payout.creatorId) {
            if (status === 'completed' || status === 'approved') {
              return {
                ...c,
                stats: {
                  ...c.stats,
                  pendingPayout: Math.max(0, c.stats.pendingPayout - payout.amount),
                },
              };
            } else if (status === 'rejected') {
              // Restore available balance if rejected
              return {
                ...c,
                stats: {
                  ...c.stats,
                  availableBalance: c.stats.availableBalance + payout.amount,
                  pendingPayout: Math.max(0, c.stats.pendingPayout - payout.amount),
                },
              };
            }
          }
          return c;
        });

        set((state) => ({
          payouts: state.payouts.map((p) =>
            p.id === payoutId ? { ...p, status, processedAt: now, notes: notes || p.notes } : p
          ),
          creators: updatedCreators,
          auditLogs: [
            {
              id: 'log_' + Date.now(),
              actor: 'Platform Administrator (admin@museline.demo)',
              action: `Payout ${status.toUpperCase()}`,
              target: `${payout.creatorName} — $${payout.amount.toFixed(2)} (${payout.id})`,
              result: `Disbursement status set to ${status}`,
              timestamp: now,
              details: notes,
            },
            ...state.auditLogs,
          ],
        }));

        get().showToast(`Payout ${status.toUpperCase()} successfully`, 'success');
      },

      toggleUserSuspension: (userId) => {
        const personaKey = Object.keys(get().personas).find((k) => get().personas[k].id === userId);
        if (personaKey) {
          const current = get().personas[personaKey].status;
          const newStatus = current === 'suspended' ? 'active' : 'suspended';
          set((state) => ({
            personas: {
              ...state.personas,
              [personaKey]: { ...state.personas[personaKey], status: newStatus },
            },
            auditLogs: [
              {
                id: 'log_' + Date.now(),
                actor: 'Platform Administrator',
                action: newStatus === 'suspended' ? 'Suspended Account' : 'Restored Account',
                target: state.personas[personaKey].name,
                result: `Status changed to ${newStatus}`,
                timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
              },
              ...state.auditLogs,
            ],
          }));
          get().showToast(`User account status: ${newStatus.toUpperCase()}`, 'info');
        }
      },

      submitModerationReport: (report) => {
        const reportCount = get().moderationReports.length + 1;
        const reportId = `REP-2024-0${890 + reportCount}`;
        const newReport: ModerationReport = {
          ...report,
          id: 'mod_' + Date.now(),
          reportId,
          status: 'pending',
          createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
        };

        set((state) => ({
          moderationReports: [newReport, ...state.moderationReports],
          activeReportTarget: null,
        }));
        get().showToast(`Report ${reportId} submitted to moderation queue`, 'success');
      },
    }),
    {
      name: 'museline_storage_v1',
      partialize: (state) => ({
        currentPersonaRole: state.currentPersonaRole,
        creators: state.creators,
        posts: state.posts,
        subscriptions: state.subscriptions,
        conversations: state.conversations,
        messages: state.messages,
        transactions: state.transactions,
        payouts: state.payouts,
        moderationReports: state.moderationReports,
        notifications: state.notifications,
        auditLogs: state.auditLogs,
        likedPostIds: state.likedPostIds,
        bookmarkedPostIds: state.bookmarkedPostIds,
        followedCreatorIds: state.followedCreatorIds,
        blockedCreatorIds: state.blockedCreatorIds,
        unlockedMediaMessageIds: state.unlockedMediaMessageIds,
      }),
    }
  )
);
