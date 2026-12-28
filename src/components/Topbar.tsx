import { useState, useRef, useEffect } from 'react';
import {
  Bell,
  ChevronRight,
  Globe,
  Menu,
  Search,
  Settings,
  User,
  X,
} from 'lucide-react';
import { LANGUAGE_OPTIONS, UI_COPY } from '../data/i18n';
import { useApp } from '../store/useAppStore';
import type { Language } from '../types';

export function Topbar({ onOpenMobileMenu }: { onOpenMobileMenu: () => void }) {
  const {
    page,
    setPage,
    language,
    setLanguage,
    globalSearch,
    setGlobalSearch,
    profile,
    notifications,
    markAllNotificationsRead,
  } = useApp();

  const [notifOpen, setNotifOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const copy = UI_COPY[language];

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const initials = profile.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="sticky top-0 z-20 h-16 bg-white/95 backdrop-blur border-b border-[#E2E8F0] px-4 sm:px-6 flex items-center justify-between gap-3">
      {/* Left: Mobile menu + Breadcrumb */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 -ml-2 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
          aria-label="Open navigation"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-xs text-[#64748B] truncate">
            <span className="hidden sm:inline">EcoAssist AI</span>
            <ChevronRight className="w-3.5 h-3.5 hidden sm:inline shrink-0" />
            <span className="text-[#15803D] font-medium truncate">{copy.nav[page]}</span>
          </div>
          <h1 className="text-[15px] sm:text-base font-semibold text-[#172B24] truncate leading-tight">
            {copy.nav[page]}
          </h1>
        </div>
      </div>

      {/* Center: Global Search */}
      <div className="hidden md:flex items-center relative flex-1 max-w-sm mx-4">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
        <input
          type="text"
          value={globalSearch}
          onChange={(e) => setGlobalSearch(e.target.value)}
          placeholder={copy.searchPlaceholder}
          className="w-full h-9 pl-9 pr-8 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-sm text-[#172B24] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#16A34A] focus:ring-2 focus:ring-emerald-100 transition"
        />
        {globalSearch && (
          <button
            type="button"
            onClick={() => setGlobalSearch('')}
            className="absolute right-2.5 text-slate-400 hover:text-slate-600 cursor-pointer"
            aria-label="Clear search"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Right: Language, Notifications, Profile */}
      <div className="flex items-center gap-2 shrink-0">
        {/* Language Selector */}
        <div className="relative flex items-center">
          <Globe className="w-4 h-4 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as Language)}
            aria-label="Select language"
            className="h-9 pl-8 pr-3 rounded-xl border border-[#E2E8F0] bg-white text-xs sm:text-sm font-medium leading-none text-[#172B24] hover:border-emerald-300 focus:outline-none focus:border-[#16A34A] cursor-pointer"
          >
            {LANGUAGE_OPTIONS.map((opt) => (
              <option key={opt.code} value={opt.code}>
                {opt.nativeLabel}
              </option>
            ))}
          </select>
        </div>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={() => setNotifOpen((v) => !v)}
            className="relative w-9 h-9 rounded-xl border border-[#E2E8F0] bg-white hover:bg-slate-50 flex items-center justify-center text-slate-600 cursor-pointer"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#16A34A] ring-2 ring-white" />
            )}
          </button>
          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] bg-white border border-[#E2E8F0] rounded-2xl shadow-xl overflow-hidden z-40">
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
                <span className="text-sm font-semibold text-[#172B24]">Notifications</span>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    className="text-xs font-medium text-[#15803D] hover:underline cursor-pointer"
                  >
                    Mark all read
                  </button>
                )}
              </div>
              <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`px-4 py-3 ${n.read ? 'bg-white' : 'bg-emerald-50/50'}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#172B24]">{n.title}</span>
                      <span className="text-[11px] text-slate-400 shrink-0">{n.time}</span>
                    </div>
                    <p className="text-xs text-[#64748B] mt-1 leading-relaxed">{n.message}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Menu */}
        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="flex items-center gap-2 h-9 pl-1 pr-2 rounded-xl border border-[#E2E8F0] bg-white hover:bg-slate-50 cursor-pointer"
          >
            <span className="w-7 h-7 rounded-lg bg-[#15803D] text-white text-xs font-semibold flex items-center justify-center">
              {initials || 'EA'}
            </span>
            <span className="hidden sm:inline text-sm font-medium text-[#172B24] max-w-[100px] truncate">
              {profile.name}
            </span>
          </button>
          {menuOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white border border-[#E2E8F0] rounded-2xl shadow-xl py-1.5 z-40">
              <div className="px-3.5 py-2 border-b border-slate-100">
                <div className="text-sm font-semibold text-[#172B24] truncate">
                  {profile.name}
                </div>
                <div className="text-xs text-[#64748B] truncate">{profile.role}</div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setPage('sustainability');
                  setMenuOpen(false);
                }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-sm text-[#172B24] hover:bg-slate-50 cursor-pointer"
              >
                <User className="w-4 h-4 text-slate-500" />
                My Sustainability
              </button>
              <button
                type="button"
                onClick={() => {
                  setPage('settings');
                  setMenuOpen(false);
                }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-sm text-[#172B24] hover:bg-slate-50 cursor-pointer"
              >
                <Settings className="w-4 h-4 text-slate-500" />
                Settings
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
