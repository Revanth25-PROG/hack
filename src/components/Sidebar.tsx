import {
  BookOpen,
  Calculator,
  ChevronLeft,
  ChevronRight,
  Globe2,
  History,
  LayoutDashboard,
  Leaf,
  Lightbulb,
  MessageSquarePlus,
  Settings,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';
import { UI_COPY } from '../data/i18n';
import { useApp } from '../store/useAppStore';
import type { PageId } from '../types';

const NAV_ITEMS: { id: PageId; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', icon: LayoutDashboard },
  { id: 'assistant', icon: Sparkles },
  { id: 'sdgs', icon: Globe2 },
  { id: 'recommendations', icon: Lightbulb },
  { id: 'calculator', icon: Calculator },
  { id: 'sustainability', icon: TrendingUp },
  { id: 'history', icon: History },
  { id: 'sources', icon: BookOpen },
  { id: 'settings', icon: Settings },
];

export function Sidebar({
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen,
}: {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (v: boolean) => void;
}) {
  const { page, setPage, setSelectedSdg, startNewConversation, profile, language } = useApp();
  const copy = UI_COPY[language];

  const handleNav = (id: PageId) => {
    setPage(id);
    if (id === 'sdgs') setSelectedSdg(null);
    setMobileOpen(false);
  };

  const initials = profile.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const innerContent = (isMobile: boolean) => {
    const showText = isMobile || !collapsed;
    return (
      <div className="flex flex-col h-full bg-[#0F241C] text-white select-none">
        {/* Brand Header */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-white/10 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('overview')}
            className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#16A34A] to-[#84CC16] flex items-center justify-center shrink-0 shadow-sm">
              <Leaf className="w-5 h-5 text-[#0F241C]" strokeWidth={2.4} />
            </div>
            {showText && (
              <div className="min-w-0">
                <div className="text-[15px] font-semibold tracking-tight leading-tight truncate">
                  EcoAssist AI
                </div>
                <div className="text-[11px] text-emerald-200/70 truncate leading-tight">
                  {copy.tagline}
                </div>
              </div>
            )}
          </button>

          {isMobile ? (
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="p-1.5 rounded-lg text-emerald-100/80 hover:bg-white/10 cursor-pointer"
              aria-label="Close navigation"
            >
              <X className="w-5 h-5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setCollapsed(!collapsed)}
              className="hidden lg:flex p-1.5 rounded-lg text-emerald-100/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {collapsed ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
            </button>
          )}
        </div>

        {/* New Conversation Button */}
        <div className="p-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              startNewConversation(true);
              setMobileOpen(false);
            }}
            className={`w-full flex items-center justify-center gap-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-medium text-sm transition-colors cursor-pointer shadow-sm ${
              showText ? 'px-3.5 py-2.5' : 'p-2.5'
            }`}
            title={copy.newConversation}
          >
            <MessageSquarePlus className="w-4 h-4 shrink-0" />
            {showText && <span className="truncate">{copy.newConversation}</span>}
          </button>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 overflow-y-auto px-3 py-1 space-y-1">
          {NAV_ITEMS.map(({ id, icon: Icon }) => {
            const active = page === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleNav(id)}
                title={!showText ? copy.nav[id] : undefined}
                className={`relative w-full flex items-center gap-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  showText ? 'px-3 py-2.5' : 'justify-center p-2.5'
                } ${
                  active
                    ? 'bg-[#1A3B2E] text-white shadow-inner'
                    : 'text-emerald-100/75 hover:bg-white/5 hover:text-white'
                }`}
              >
                {active && (
                  <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-[#84CC16]" />
                )}
                <Icon
                  className={`w-[18px] h-[18px] shrink-0 ${
                    active ? 'text-[#84CC16]' : 'text-emerald-200/70'
                  }`}
                />
                {showText && <span className="truncate">{copy.nav[id]}</span>}
              </button>
            );
          })}
        </nav>

        {/* User Profile Footer */}
        <div className="p-3 border-t border-white/10 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('settings')}
            className={`w-full flex items-center gap-2.5 rounded-xl p-2 hover:bg-white/5 transition-colors text-left cursor-pointer ${
              !showText ? 'justify-center' : ''
            }`}
          >
            <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-xs font-semibold text-emerald-200 shrink-0">
              {initials || 'EA'}
            </div>
            {showText && (
              <div className="min-w-0 flex-1">
                <div className="text-sm font-medium text-white truncate leading-tight">
                  {profile.name}
                </div>
                <div className="text-[11px] text-emerald-200/65 truncate leading-tight">
                  {profile.location}
                </div>
              </div>
            )}
          </button>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside
        className={`hidden lg:block fixed inset-y-0 left-0 z-30 border-r border-white/5 transition-[width] duration-200 ease-out ${
          collapsed ? 'w-[72px]' : 'w-[256px]'
        }`}
      >
        {innerContent(false)}
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-[1px]"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-[272px] max-w-[82vw] h-full shadow-2xl">
            {innerContent(true)}
          </aside>
        </div>
      )}
    </>
  );
}
