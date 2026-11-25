import React from 'react';
import { useDemo } from '../../context/DemoContext';
import { Bell, Check, Clock, Sparkles } from 'lucide-react';

export const NotificationCentrePage: React.FC = () => {
  const {
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    simulateAppointmentReminder,
    currentMember,
  } = useDemo();

  const memberNotifs = notifications.filter(
    (n) => !n.memberId || n.memberId === currentMember.id
  );

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest font-semibold text-[#747E68]">
            Communication Hub
          </span>
          <h1 className="font-serif text-3xl font-light text-[#243B32] mt-1">
            Notification Centre
          </h1>
          <p className="text-xs text-[#747E68]">
            Automated appointment reminders, payment receipts, and membership updates.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => simulateAppointmentReminder()}
            className="px-4 py-2 bg-[#EFECE3] hover:bg-[#E8DCD5] text-[#243B32] rounded-full text-xs font-semibold transition-colors flex items-center space-x-1"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C8A995]" />
            <span>Simulate 24h Reminder</span>
          </button>
          <button
            onClick={() => markAllNotificationsRead()}
            className="px-4 py-2 border border-[#EFECE3] hover:bg-[#F7F5EF] text-[#747E68] rounded-full text-xs font-medium transition-colors"
          >
            Mark All Read
          </button>
        </div>
      </div>

      {/* Notifications List */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EFECE3] shadow-sm space-y-3">
        {memberNotifs.length === 0 ? (
          <p className="text-center text-xs text-[#747E68] py-8">
            No notifications at this time.
          </p>
        ) : (
          memberNotifs.map((n) => (
            <div
              key={n.id}
              onClick={() => markNotificationRead(n.id)}
              className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start justify-between gap-4 ${
                n.read
                  ? 'bg-[#F7F5EF] border-[#EFECE3] opacity-80'
                  : 'bg-white border-[#D9C9A9] shadow-sm ring-1 ring-[#D9C9A9]/50'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                    n.read ? 'bg-[#EFECE3] text-[#747E68]' : 'bg-[#243B32] text-white'
                  }`}
                >
                  <Bell className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <p className="font-semibold text-xs text-[#243B32]">{n.title}</p>
                    {!n.read && (
                      <span className="w-2 h-2 rounded-full bg-[#C8A995]" />
                    )}
                  </div>
                  <p className="text-xs text-[#747E68] mt-0.5 leading-relaxed">
                    {n.message}
                  </p>
                </div>
              </div>
              <span className="text-[10px] text-[#A6B19E] shrink-0">
                {new Date(n.timestamp).toLocaleDateString()}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
