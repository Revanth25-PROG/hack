import { useMemo, useState } from 'react';
import {
  ArrowRight,
  MessageSquare,
  MessageSquarePlus,
  Search,
  Trash2,
} from 'lucide-react';
import { useApp } from '../store/useAppStore';
import type { Language } from '../types';
import { SdgBadge } from './SdgBadge';

export function HistoryPage() {
  const {
    conversations,
    openConversation,
    deleteConversation,
    startNewConversation,
  } = useApp();

  const [query, setQuery] = useState('');
  const [langFilter, setLangFilter] = useState<'all' | Language>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return conversations.filter((c) => {
      if (langFilter !== 'all' && c.language !== langFilter) return false;
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.messages.some((m) => m.content.toLowerCase().includes(q))
      );
    });
  }, [conversations, query, langFilter]);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-[#172B24]">
            Conversation History
          </h2>
          <p className="text-sm text-[#64748B] mt-1">
            Review and continue your previous EcoAssist AI environmental intelligence sessions.
          </p>
        </div>
        <button
          type="button"
          onClick={() => startNewConversation(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-medium cursor-pointer shrink-0"
        >
          <MessageSquarePlus className="w-4 h-4" />
          New Conversation
        </button>
      </div>

      {/* Filters */}
      <div className="eco-card p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search conversations..."
            className="w-full h-9 pl-9 pr-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-sm focus:outline-none focus:bg-white focus:border-[#16A34A]"
          />
        </div>
        <select
          value={langFilter}
          onChange={(e) => setLangFilter(e.target.value as 'all' | Language)}
          className="h-9 px-3 rounded-xl border border-[#E2E8F0] text-xs font-medium bg-white cursor-pointer"
        >
          <option value="all">All Languages</option>
          <option value="en">English</option>
          <option value="te">Telugu (తెలుగు)</option>
          <option value="hi">Hindi (हिन्दी)</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="eco-card p-12 text-center">
          <MessageSquare className="w-8 h-8 text-slate-300 mx-auto mb-3" />
          <h3 className="text-sm font-semibold text-[#172B24]">
            {conversations.length === 0 ? 'No conversations yet' : 'No matching conversations'}
          </h3>
          <p className="text-xs text-[#64748B] mt-1">
            {conversations.length === 0
              ? 'Start a chat with EcoAssist AI to save it automatically here.'
              : 'Try clearing your search or language filter.'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((c) => {
            const lastMsg = c.messages[c.messages.length - 1];
            return (
              <div
                key={c.id}
                className="eco-card eco-card-hover p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-[#172B24] truncate">{c.title}</span>
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-[10px] font-semibold uppercase text-[#64748B] shrink-0">
                      {c.language}
                    </span>
                  </div>
                  {lastMsg && (
                    <p className="text-xs text-[#64748B] mt-1 line-clamp-1">
                      {lastMsg.content.replace(/\*\*/g, '')}
                    </p>
                  )}
                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                    {c.sdgs.map((s) => (
                      <SdgBadge key={s} sdg={s} compact />
                    ))}
                    <span className="text-[11px] text-[#64748B] ml-1">
                      {c.messages.length} messages · Updated{' '}
                      {new Date(c.updatedAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => openConversation(c.id)}
                    className="h-9 px-3.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-xs font-semibold text-[#15803D] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    Continue <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteConversation(c.id)}
                    className="h-9 w-9 rounded-xl border border-slate-200 hover:bg-rose-50 hover:border-rose-200 text-slate-400 hover:text-rose-600 flex items-center justify-center cursor-pointer"
                    aria-label="Delete conversation"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
