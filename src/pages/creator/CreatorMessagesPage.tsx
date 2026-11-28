import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { MessageSquare, Send, Paperclip, Sparkles, User, Clock } from 'lucide-react';

export const CreatorMessagesPage: React.FC = () => {
  const { conversations, messages, sendMessage, showToast } = useStore();
  const [activeConvId, setActiveConvId] = useState<string>(conversations[0]?.id || 'conv_sofia_alex');
  const [inputText, setInputText] = useState('');

  const currentConv = conversations.find((c) => c.id === activeConvId) || conversations[0];
  const convMessages = messages.filter((m) => m.conversationId === activeConvId);

  const quickReplies = [
    'Thank you so much for supporting my darkroom journey!',
    'The 80mm Planar f/2.8 lens was used for that portrait.',
    'I will be publishing the full RAW lighting diagrams this Friday.',
  ];

  const handleSend = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputText.trim()) return;
    sendMessage(activeConvId, inputText.trim());
    setInputText('');
  };

  const handleQuickReply = (text: string) => {
    sendMessage(activeConvId, text);
    showToast('Quick reply sent to subscriber', 'success');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 h-[calc(100vh-8.5rem)] flex flex-col animate-fade-in">
      <div className="flex-1 bg-canvas rounded-card border border-surface shadow-subtle overflow-hidden flex flex-col md:flex-row">
        {/* Left Panel */}
        <div className="w-full md:w-80 border-r border-surface flex flex-col shrink-0 bg-surface/20">
          <div className="p-4 border-b border-surface">
            <h2 className="font-serif text-lg font-bold text-forest">Patron Inquiries</h2>
            <span className="text-[10px] text-charcoal-subtle uppercase tracking-wider font-editorial">
              Priority Subscriber Inbox
            </span>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-surface/60">
            {conversations.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveConvId(c.id)}
                className={`w-full p-3.5 flex items-start gap-3 text-left transition-colors ${
                  c.id === activeConvId ? 'bg-surface font-medium' : 'hover:bg-surface/50'
                }`}
              >
                <img
                  src={c.subscriberAvatar}
                  alt=""
                  className="w-10 h-10 rounded-full object-cover ring-1 ring-forest/20 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-forest truncate">{c.subscriberName}</span>
                    <span className="text-[10px] text-charcoal-subtle">{c.lastMessageAt}</span>
                  </div>
                  <p className="text-[11px] text-charcoal-muted truncate mt-0.5">{c.lastMessage}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right Panel: Chat Thread + Quick Replies */}
        <div className="flex-1 flex flex-col min-w-0 bg-canvas">
          {currentConv ? (
            <>
              {/* Header */}
              <div className="p-4 border-b border-surface flex items-center justify-between bg-surface/30">
                <div className="flex items-center gap-3">
                  <img
                    src={currentConv.subscriberAvatar}
                    alt=""
                    className="w-9 h-9 rounded-full object-cover ring-1 ring-forest/20"
                  />
                  <div>
                    <span className="text-xs font-bold text-forest block">
                      {currentConv.subscriberName}
                    </span>
                    <span className="text-[10px] text-emerald-800 font-semibold">
                      Active Insider Subscriber ($12/mo)
                    </span>
                  </div>
                </div>
              </div>

              {/* Message History */}
              <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
                {convMessages.map((msg) => {
                  const isCreator = msg.senderId === 'creator_sofia';
                  return (
                    <div
                      key={msg.id}
                      className={`flex items-end gap-2.5 ${isCreator ? 'justify-end' : 'justify-start'}`}
                    >
                      {!isCreator && (
                        <img
                          src={msg.senderAvatar}
                          alt=""
                          className="w-7 h-7 rounded-full object-cover shrink-0 mb-1"
                        />
                      )}
                      <div className="max-w-md space-y-1">
                        <div
                          className={`p-3.5 rounded-card text-xs leading-relaxed ${
                            isCreator
                              ? 'bg-forest text-canvas rounded-br-none'
                              : 'bg-surface text-charcoal rounded-bl-none border border-surface'
                          }`}
                        >
                          {msg.content}
                        </div>
                        <span className="text-[9px] text-charcoal-subtle block px-1">
                          {msg.createdAt}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Quick Replies Bar */}
              <div className="p-2 border-t border-surface/70 bg-surface/30 flex items-center gap-2 overflow-x-auto scrollbar-none">
                <span className="text-[10px] font-editorial uppercase tracking-wider text-charcoal-subtle px-1 shrink-0 font-semibold">
                  Quick Replies:
                </span>
                {quickReplies.map((qr, i) => (
                  <button
                    key={i}
                    onClick={() => handleQuickReply(qr)}
                    className="px-2.5 py-1 rounded-full bg-canvas border border-surface hover:border-forest/30 text-[10px] text-charcoal truncate shrink-0 max-w-[200px]"
                  >
                    {qr}
                  </button>
                ))}
              </div>

              {/* Input Form */}
              <form
                onSubmit={handleSend}
                className="p-3 border-t border-surface bg-canvas flex items-center gap-2"
              >
                <button
                  type="button"
                  className="p-2 rounded-full text-charcoal-muted hover:bg-surface"
                  title="Attach asset"
                >
                  <Paperclip className="w-4 h-4" />
                </button>
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={`Reply to ${currentConv.subscriberName}...`}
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
            <div className="flex-1 flex items-center justify-center p-6 text-xs text-charcoal-muted">
              Select an inquiry to view the conversation.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
