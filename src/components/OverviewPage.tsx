import { useMemo } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Droplets,
  FlaskConical,
  Leaf,
  MessageSquare,
  Sparkles,
  Zap,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { UI_COPY } from '../data/i18n';
import { RECOMMENDATIONS } from '../data/recommendations';
import { SDG_LIST } from '../data/sdgs';
import { useApp } from '../store/useAppStore';
import { SdgBadge } from './SdgBadge';

export function OverviewPage() {
  const {
    profile,
    language,
    totals,
    demoMode,
    setDemoMode,
    activities,
    visibleActivities,
    conversations,
    openConversation,
    setPage,
    setSelectedSdg,
    startNewConversation,
    completedRecIds,
  } = useApp();

  const copy = UI_COPY[language];

  // Build weekly activity chart from real/visible activities
  const weeklyData = useMemo(() => {
    const days: { label: string; key: string; actions: number; co2: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      const label = d.toLocaleDateString('en-US', { weekday: 'short' });
      days.push({ label, key, actions: 0, co2: 0 });
    }
    for (const act of visibleActivities) {
      const key = act.completedAt.slice(0, 10);
      const slot = days.find((d) => d.key === key);
      if (slot) {
        slot.actions += 1;
        slot.co2 += act.co2Kg ?? 0;
      }
    }
    return days.map((d) => ({ ...d, co2: Math.round(d.co2 * 10) / 10 }));
  }, [visibleActivities]);

  // Build cumulative trend chart from visible activities
  const trendData = useMemo(() => {
    if (visibleActivities.length === 0) {
      return [
        { period: 'Wk 1', co2: 0, energy: 0 },
        { period: 'Wk 2', co2: 0, energy: 0 },
        { period: 'Wk 3', co2: 0, energy: 0 },
        { period: 'Wk 4', co2: 0, energy: 0 },
      ];
    }
    const sorted = [...visibleActivities].sort(
      (a, b) => new Date(a.completedAt).getTime() - new Date(b.completedAt).getTime(),
    );
    let runCo2 = 0;
    let runEnergy = 0;
    return sorted.map((act, idx) => {
      runCo2 += act.co2Kg ?? 0;
      runEnergy += act.energyKwh ?? 0;
      const dateStr = new Date(act.completedAt).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      });
      return {
        period: dateStr || `#${idx + 1}`,
        co2: Math.round(runCo2 * 10) / 10,
        energy: Math.round(runEnergy * 10) / 10,
      };
    });
  }, [visibleActivities]);

  const sdgCounts = useMemo(() => {
    const map: Record<number, number> = {};
    for (const s of SDG_LIST) map[s.number] = 0;
    for (const act of visibleActivities) {
      for (const sdg of act.sdgs) {
        map[sdg] = (map[sdg] ?? 0) + 1;
      }
    }
    return map;
  }, [visibleActivities]);

  const topRecommendations = useMemo(
    () => RECOMMENDATIONS.filter((r) => !completedRecIds.includes(r.id)).slice(0, 3),
    [completedRecIds],
  );

  const badges = [
    {
      title: 'First Step',
      desc: 'Log 1 sustainability action',
      earned: totals.actionsCount >= 1,
    },
    {
      title: 'Water Steward',
      desc: 'Save 100+ L estimated water',
      earned: totals.waterLiters >= 100,
    },
    {
      title: 'Clean Energy Starter',
      desc: 'Save 10+ kWh estimated energy',
      earned: totals.energyKwh >= 10,
    },
    {
      title: 'Curious Learner',
      desc: 'Start 1 AI Assistant chat',
      earned: conversations.length >= 1,
    },
  ];

  const kpis = [
    {
      label: 'Estimated CO₂ savings',
      value: `${totals.co2Kg.toFixed(1)} kg`,
      sub: totals.isSampleData ? 'Sample demo estimate' : 'Estimated from logged actions',
      icon: Leaf,
      iconBg: 'bg-emerald-50 text-[#15803D]',
    },
    {
      label: 'Water saved',
      value: `${totals.waterLiters.toLocaleString()} L`,
      sub: totals.isSampleData ? 'Sample demo estimate' : 'Estimated & user-reported',
      icon: Droplets,
      iconBg: 'bg-cyan-50 text-cyan-700',
    },
    {
      label: 'Energy saved',
      value: `${totals.energyKwh.toFixed(1)} kWh`,
      sub: totals.isSampleData ? 'Sample demo estimate' : 'Estimated from logged actions',
      icon: Zap,
      iconBg: 'bg-amber-50 text-amber-700',
    },
    {
      label: 'Actions completed',
      value: `${totals.actionsCount}`,
      sub: totals.isSampleData ? 'Sample demo entries' : 'User-reported & completed',
      icon: CheckCircle2,
      iconBg: 'bg-lime-50 text-lime-700',
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Greeting */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-[#172B24]">
            {copy.greetingMorning}, {profile.name}
          </h2>
          <p className="text-sm text-[#64748B] mt-1">{copy.greetingSubtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {activities.length === 0 && (
            <button
              type="button"
              onClick={() => setDemoMode(!demoMode)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                demoMode
                  ? 'bg-amber-50 border-amber-200 text-amber-800 hover:bg-amber-100'
                  : 'bg-white border-[#E2E8F0] text-[#64748B] hover:border-emerald-300 hover:text-[#172B24]'
              }`}
            >
              <FlaskConical className="w-3.5 h-3.5" />
              {demoMode ? 'Showing Sample Data (Hide)' : 'Preview Sample Data'}
            </button>
          )}
          <button
            type="button"
            onClick={() => startNewConversation(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-medium shadow-sm transition-colors cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            Ask EcoAssist AI
          </button>
        </div>
      </div>

      {/* Honest Data Notice */}
      {totals.isSampleData && (
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-2.5 text-xs text-amber-900 flex items-center justify-between gap-3">
          <span>
            <strong>Sample / Demo Data active:</strong> These figures illustrate how EcoAssist AI
            tracks estimated impact. Log your own action in Recommendations or the Calculator to
            replace sample figures with real tracking.
          </span>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="eco-card eco-card-hover p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#64748B]">{kpi.label}</p>
                  <p className="text-2xl font-semibold text-[#172B24] mt-1.5 tracking-tight">
                    {kpi.value}
                  </p>
                </div>
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${kpi.iconBg}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-3 flex items-center gap-1.5 text-[11px] text-[#64748B]">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    totals.isSampleData ? 'bg-amber-500' : 'bg-[#16A34A]'
                  }`}
                />
                <span>{kpi.sub}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Impact Trend Chart */}
        <div className="eco-card p-5 lg:col-span-7">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="text-sm font-semibold text-[#172B24]">
                Cumulative Environmental Impact Trend
              </h3>
              <p className="text-xs text-[#64748B]">
                Estimated CO₂ (kg) &amp; energy (kWh){' '}
                {totals.isSampleData ? '· Sample data' : '· Your logged actions'}
              </p>
            </div>
          </div>
          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                <defs>
                  <linearGradient id="co2Grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#16A34A" stopOpacity={0.22} />
                    <stop offset="95%" stopColor="#16A34A" stopOpacity={0.01} />
                  </linearGradient>
                  <linearGradient id="energyGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#84CC16" stopOpacity={0.24} />
                    <stop offset="95%" stopColor="#84CC16" stopOpacity={0.01} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="period" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #E2E8F0',
                    fontSize: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="co2"
                  name="Est. CO₂ (kg)"
                  stroke="#15803D"
                  strokeWidth={2}
                  fill="url(#co2Grad)"
                />
                <Area
                  type="monotone"
                  dataKey="energy"
                  name="Est. Energy (kWh)"
                  stroke="#84CC16"
                  strokeWidth={2}
                  fill="url(#energyGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weekly Activity Chart */}
        <div className="eco-card p-5 lg:col-span-5">
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-[#172B24]">Weekly Sustainability Activity</h3>
            <p className="text-xs text-[#64748B]">Actions logged over the last 7 days</p>
          </div>
          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #E2E8F0',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="actions" name="Actions" fill="#16A34A" radius={[6, 6, 0, 0]} maxBarSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* SDG Progress + Recommended Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="eco-card p-5 lg:col-span-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-[#172B24]">SDG Progress Visualization</h3>
              <p className="text-xs text-[#64748B]">Activities linked to supported UN SDGs</p>
            </div>
            <button
              type="button"
              onClick={() => setPage('sdgs')}
              className="text-xs font-medium text-[#15803D] hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              Explore <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3.5">
            {SDG_LIST.map((sdg) => {
              const count = sdgCounts[sdg.number] ?? 0;
              const pct = Math.min(100, count * 25);
              return (
                <button
                  key={sdg.number}
                  type="button"
                  onClick={() => {
                    setSelectedSdg(sdg.number);
                    setPage('sdgs');
                  }}
                  className="w-full text-left group cursor-pointer"
                >
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-medium text-[#172B24] group-hover:text-[#15803D] transition-colors">
                      SDG {sdg.number} · {sdg.shortTitle}
                    </span>
                    <span className="text-[#64748B]">
                      {count} {count === 1 ? 'action' : 'actions'}
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${pct}%`, backgroundColor: sdg.color }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="eco-card p-5 lg:col-span-6 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-[#172B24]">Recommended Next Actions</h3>
              <p className="text-xs text-[#64748B]">High-feasibility actions tailored to your goals</p>
            </div>
            <button
              type="button"
              onClick={() => setPage('recommendations')}
              className="text-xs font-medium text-[#15803D] hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              View all <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="space-y-3 flex-1">
            {topRecommendations.map((rec) => (
              <div
                key={rec.id}
                className="p-3.5 rounded-xl border border-slate-100 bg-[#F8FAFC] hover:border-emerald-200 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="text-sm font-medium text-[#172B24] leading-snug">
                    {rec.title}
                  </div>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600 shrink-0">
                    {rec.difficulty}
                  </span>
                </div>
                <p className="text-xs text-[#64748B] mt-1">{rec.expectedBenefit.label}</p>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {rec.sdgs.map((s) => (
                    <SdgBadge key={s} sdg={s} compact />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row: Recent Activities, Recent AI Chats, Achievement Badges */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="eco-card p-5">
          <div className="flex items-center justify-between mb-3.5">
            <h3 className="text-sm font-semibold text-[#172B24]">Recent Activities</h3>
            <button
              type="button"
              onClick={() => setPage('sustainability')}
              className="text-xs font-medium text-[#15803D] hover:underline cursor-pointer"
            >
              Manage
            </button>
          </div>
          {visibleActivities.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-xs text-[#64748B]">No activities logged yet.</p>
              <button
                type="button"
                onClick={() => setPage('recommendations')}
                className="mt-2.5 text-xs font-medium text-[#15803D] hover:underline cursor-pointer"
              >
                Complete your first action →
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {visibleActivities.slice(0, 4).map((act) => (
                <div key={act.id} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A] mt-0.5 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-[#172B24] truncate">{act.title}</p>
                    <p className="text-[11px] text-[#64748B]">
                      {act.source === 'estimated' ? 'Estimated' : 'User-reported'} ·{' '}
                      {new Date(act.completedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="eco-card p-5">
          <div className="flex items-center justify-between mb-3.5">
            <h3 className="text-sm font-semibold text-[#172B24]">Recent AI Conversations</h3>
            <button
              type="button"
              onClick={() => setPage('history')}
              className="text-xs font-medium text-[#15803D] hover:underline cursor-pointer"
            >
              History
            </button>
          </div>
          {conversations.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-xs text-[#64748B]">No conversations yet.</p>
              <button
                type="button"
                onClick={() => startNewConversation(true)}
                className="mt-2.5 text-xs font-medium text-[#15803D] hover:underline cursor-pointer"
              >
                Ask a sustainability question →
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              {conversations.slice(0, 4).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => openConversation(c.id)}
                  className="w-full text-left p-2.5 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition flex items-start gap-2.5 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 text-[#15803D] mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#172B24] truncate">{c.title}</p>
                    <p className="text-[11px] text-[#64748B]">
                      {c.messages.length} msgs · {c.language.toUpperCase()}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="eco-card p-5">
          <h3 className="text-sm font-semibold text-[#172B24] mb-3.5">Achievement Badges</h3>
          <div className="grid grid-cols-2 gap-2.5">
            {badges.map((b) => (
              <div
                key={b.title}
                className={`p-3 rounded-xl border transition ${
                  b.earned
                    ? 'bg-emerald-50/70 border-emerald-200 text-[#172B24]'
                    : 'bg-slate-50/70 border-slate-100 text-slate-400'
                }`}
              >
                <Award
                  className={`w-4 h-4 mb-1.5 ${
                    b.earned ? 'text-[#15803D]' : 'text-slate-300'
                  }`}
                />
                <div className="text-xs font-semibold leading-tight">{b.title}</div>
                <div className="text-[10px] mt-0.5 leading-snug opacity-80">{b.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
