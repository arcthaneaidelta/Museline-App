import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import {
  Search,
  Send,
  Lock,
  CheckCircle2,
  Image,
  ShieldAlert,
  Sparkles,
  Paperclip,
} from 'lucide-react';

export const SubscriberMessagesPage: React.FC = () => {
  const {
    conversations,
    messages,
    sendMessage,
    unlockMediaMessage,
    openReportModal,
    creators,
  } = useStore();

  const [activeConvId, setActiveConvId] = useState<string>(
    conversations[0]?.id || 'conv_sofia_alex'
  );
  const [inputText, setInputText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const currentConv = conversations.find((c) => c.id === activeConvId) || conversations[0];
  const convMessages = messages.filter((m) => m.conversationId === activeConvId);

  const filteredConversations = conversations.filter((c) =>
    c.creatorName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSend = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputText.trim()) return;
    sendMessage(activeConvId, inputText.trim());
    setInputText('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 h-[calc(100vh-8.5rem)] flex flex-col animate-fade-in">
      <div className="flex-1 bg-canvas rounded-card border border-surface shadow-subtle overflow-hidden flex flex-col md:flex-row">
        {/* Left Panel: Conversations List */}
        <div className="w-full md:w-80 border-r border-surface flex flex-col shrink-0 bg-surface/20">
          {/* Header & Search */}
          <div className="p-4 border-b border-surface space-y-3">
            <h2 className="font-serif text-lg font-bold text-forest">Conversations</h2>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-charcoal-subtle absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search messages..."
                className="w-full pl-8 pr-3 py-1.5 rounded-input bg-surface border border-surface text-xs text-charcoal placeholder:text-charcoal-subtle focus:outline-none"
              />
            </div>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto divide-y divide-surface/60">
            {filteredConversations.map((conv) => {
              const isActive = conv.id === activeConvId;
              return (
                <button
                  key={conv.id}
                  onClick={() => setActiveConvId(conv.id)}
                  className={`w-full p-3.5 flex items-start gap-3 text-left transition-colors ${
                    isActive ? 'bg-surface font-medium' : 'hover:bg-surface/50'
                  }`}
                >
                  <img
                    src={conv.creatorAvatar}
                    alt={conv.creatorName}
                    className="w-10 h-10 rounded-full object-cover ring-1 ring-forest/15 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-forest truncate">
                        {conv.creatorName}
                      </span>
                      <span className="text-[10px] text-charcoal-subtle shrink-0">
                        {conv.lastMessageAt}
                      </span>
                    </div>
                    <p className="text-[11px] text-charcoal-muted truncate mt-0.5">
                      {conv.lastMessage}
                    </p>
                  </div>
                  {conv.unreadCount > 0 && (
                    <span className="w-2 h-2 rounded-full bg-champagne-dark mt-2 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Panel: Chat Thread */}
        <div className="flex-1 flex flex-col bg-canvas min-w-0">
          {currentConv ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-surface flex items-center justify-between bg-surface/30">
                <div className="flex items-center gap-3">
                  <img
                    src={currentConv.creatorAvatar}
                    alt=""
                    className="w-9 h-9 rounded-full object-cover ring-1 ring-champagne"
                  />
                  <div>
                    <span className="text-xs font-bold text-forest block">
                      {currentConv.creatorName}
                    </span>
                    <span className="text-[10px] text-charcoal-subtle">
                      @{currentConv.creatorUsername} · Verified Creator
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      openReportModal('message', currentConv.id, currentConv.creatorName)
                    }
                    className="p-1.5 rounded-full text-charcoal-subtle hover:text-clay hover:bg-surface transition-colors"
                    title="Report message"
                  >
                    <ShieldAlert className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Message History */}
              <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
                <div className="text-center my-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-surface text-[10px] text-charcoal-subtle font-editorial uppercase tracking-wider">
                    Encrypted Direct Patron Thread
                  </span>
                </div>

                {convMessages.map((msg) => {
                  const isMe = msg.senderId === 'user_alex';

                  return (
                    <div
                      key={msg.id}
                      className={`flex items-end gap-2.5 ${isMe ? 'justify-end' : 'justify-start'}`}
                    >
                      {!isMe && (
                        <img
                          src={msg.senderAvatar}
                          alt=""
                          className="w-7 h-7 rounded-full object-cover ring-1 ring-forest/20 shrink-0 mb-1"
                        />
                      )}

                      <div className={`max-w-md space-y-1.5 ${isMe ? 'items-end' : 'items-start'}`}>
                        {msg.content && (
                          <div
                            className={`p-3.5 rounded-card text-xs leading-relaxed ${
                              isMe
                                ? 'bg-forest text-canvas rounded-br-none'
                                : 'bg-surface text-charcoal rounded-bl-none border border-surface'
                            }`}
                          >
                            {msg.content}
                          </div>
                        )}

                        {/* Locked Media in Chat Demonstration (PRD 5.5) */}
                        {msg.mediaUrl && (
                          <div className="relative rounded-card overflow-hidden border border-surface shadow-subtle max-w-sm">
                            <img
                              src={msg.mediaUrl}
                              alt=""
                              className={`w-full aspect-[4/3] object-cover transition-all ${
                                msg.isLockedMedia && !msg.isUnlocked ? 'filter blur-md' : ''
                              }`}
                            />

                            {msg.isLockedMedia && !msg.isUnlocked && (
                              <div className="absolute inset-0 bg-charcoal/60 backdrop-blur-sm flex flex-col items-center justify-center p-4 text-center text-canvas space-y-2">
                                <Lock className="w-5 h-5 text-champagne" />
                                <div>
                                  <span className="text-xs font-bold block">
                                    Exclusive Proof Sheet Preview
                                  </span>
                                  <span className="text-[10px] text-canvas/70">
                                    Direct patron pay-per-view unlock
                                  </span>
                                </div>
                                <button
                                  onClick={() => unlockMediaMessage(msg.id, msg.unlockPrice || 8)}
                                  className="px-3 py-1.5 rounded-btn bg-champagne hover:bg-champagne-light text-forest-dark text-[11px] font-bold shadow-elevated transition-transform hover:scale-105"
                                >
                                  Unlock for ${msg.unlockPrice?.toFixed(2) || '8.00'}
                                </button>
                              </div>
                            )}

                            {msg.isUnlocked && (
                              <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-200 text-[10px] font-medium backdrop-blur-md flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                                <span>Unlocked</span>
                              </div>
                            )}
                          </div>
                        )}

                        <span className="text-[9px] text-charcoal-subtle block px-1">
                          {msg.createdAt}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Message Input Box */}
              <form
                onSubmit={handleSend}
                className="p-3 border-t border-surface bg-canvas flex items-center gap-2"
              >
                <button
                  type="button"
                  className="p-2 rounded-full text-charcoal-muted hover:bg-surface hover:text-charcoal transition-colors"
                  title="Attach file"
                >
                  <Paperclip className="w-4 h-4" />
                </button>
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={`Write a message to ${currentConv.creatorName}...`}
                  className="flex-1 py-2 px-3.5 rounded-input bg-surface text-xs text-charcoal placeholder:text-charcoal-subtle focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!inputText.trim()}
                  className="p-2 rounded-full bg-forest text-canvas disabled:opacity-40 hover:bg-forest-light transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center p-6 text-charcoal-muted text-xs">
              Select a conversation to begin messaging.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
