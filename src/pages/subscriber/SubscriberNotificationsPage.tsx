import React from 'react';
import { useStore } from '../../store/useStore';
import { Bell, Check, Sparkles, CreditCard, MessageSquare, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const SubscriberNotificationsPage: React.FC = () => {
  const { notifications, markNotificationAsRead, markAllNotificationsAsRead } = useStore();
  const navigate = useNavigate();

  const handleOpenNotification = (notif: typeof notifications[0]) => {
    markNotificationAsRead(notif.id);
    if (notif.link) {
      navigate(notif.link);
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'post':
        return <Sparkles className="w-4 h-4 text-champagne" />;
      case 'renewal':
        return <CreditCard className="w-4 h-4 text-forest" />;
      case 'message':
        return <MessageSquare className="w-4 h-4 text-clay" />;
      default:
        return <Shield className="w-4 h-4 text-charcoal-subtle" />;
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6 animate-fade-in">
      <div className="flex items-center justify-between border-b border-surface pb-4">
        <div>
          <h1 className="font-serif text-2xl font-bold text-forest">Notification Center</h1>
          <span className="text-xs text-charcoal-muted">
            Stay updated with your patron circles and subscription milestones.
          </span>
        </div>
        <button
          onClick={markAllNotificationsAsRead}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-btn bg-surface hover:bg-surface/80 text-xs font-semibold text-charcoal transition-colors"
        >
          <Check className="w-3.5 h-3.5" />
          <span>Mark All Read</span>
        </button>
      </div>

      <div className="space-y-3">
        {notifications.map((notif) => (
          <div
            key={notif.id}
            onClick={() => handleOpenNotification(notif)}
            className={`p-4 rounded-card border transition-all cursor-pointer flex items-start gap-3.5 ${
              notif.read
                ? 'bg-canvas border-surface opacity-85'
                : 'bg-surface/60 border-forest/20 shadow-subtle'
            }`}
          >
            <div className="p-2 rounded-xl bg-canvas border border-surface shrink-0">
              {getIcon(notif.type)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-xs font-bold text-forest truncate">{notif.title}</h4>
                <span className="text-[10px] text-charcoal-subtle shrink-0">
                  {notif.createdAt}
                </span>
              </div>
              <p className="text-xs text-charcoal-muted mt-0.5 leading-relaxed">
                {notif.message}
              </p>
            </div>
            {!notif.read && (
              <span className="w-2 h-2 rounded-full bg-champagne-dark shrink-0 mt-2" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
