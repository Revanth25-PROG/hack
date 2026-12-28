import { useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Plus,
  Trash2,
} from 'lucide-react';
import { RECOMMENDATIONS } from '../data/recommendations';
import { SDG_LIST } from '../data/sdgs';
import { useApp } from '../store/useAppStore';
import type { Recommendation, SdgNumber } from '../types';
import { SdgBadge } from './SdgBadge';

export function SustainabilityPage() {
  const {
    activities,
    visibleActivities,
    totals,
    addActivity,
    removeActivity,
    savedRecIds,
    toggleSaveRec,
    toggleCompleteRec,
    completedRecIds,
  } = useApp();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Recommendation['category']>('Water');
  const [sdg, setSdg] = useState<SdgNumber>(6);

  const savedRecs = RECOMMENDATIONS.filter((r) => savedRecIds.includes(r.id));

  const handleLogCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addActivity({
      title: title.trim(),
      category,
      sdgs: [sdg],
      source: 'user-reported',
      note: 'Manually logged sustainability action.',
    });
    setTitle('');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-[#172B24]">
          My Sustainability Journey
        </h2>
        <p className="text-sm text-[#64748B] mt-1">
          Track user-reported actions, saved recommendations, and estimated savings over time.
        </p>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="eco-card p-4">
          <div className="text-xs text-[#64748B]">Actions logged</div>
          <div className="text-2xl font-semibold text-[#172B24] mt-1">{totals.actionsCount}</div>
          <div className="text-[11px] text-[#64748B] mt-0.5">
            {totals.isSampleData ? 'Sample data' : 'Real user entries'}
          </div>
        </div>
        <div className="eco-card p-4">
          <div className="text-xs text-[#64748B]">Est. CO₂ savings</div>
          <div className="text-2xl font-semibold text-[#15803D] mt-1">
            {totals.co2Kg.toFixed(1)} kg
          </div>
          <div className="text-[11px] text-[#64748B] mt-0.5">Estimated</div>
        </div>
        <div className="eco-card p-4">
          <div className="text-xs text-[#64748B]">Est. water saved</div>
          <div className="text-2xl font-semibold text-cyan-700 mt-1">
            {totals.waterLiters.toLocaleString()} L
          </div>
          <div className="text-[11px] text-[#64748B] mt-0.5">Estimated</div>
        </div>
        <div className="eco-card p-4">
          <div className="text-xs text-[#64748B]">Est. energy saved</div>
          <div className="text-2xl font-semibold text-amber-700 mt-1">
            {totals.energyKwh.toFixed(1)} kWh
          </div>
          <div className="text-[11px] text-[#64748B] mt-0.5">Estimated</div>
        </div>
      </div>

      {/* Log Custom Action */}
      <form onSubmit={handleLogCustom} className="eco-card p-5">
        <h3 className="text-sm font-semibold text-[#172B24] mb-3">
          Log a User-Reported Action
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Fixed leaking bathroom tap, cycled to college, composted kitchen scraps"
            className="md:col-span-6 h-10 px-3 rounded-xl border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#16A34A]"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as Recommendation['category'])}
            className="md:col-span-2 h-10 px-3 rounded-xl border border-[#E2E8F0] text-xs font-medium bg-white"
          >
            {['Water', 'Energy', 'Waste', 'Mobility', 'Food & Consumption', 'Education', 'Climate'].map(
              (c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ),
            )}
          </select>
          <select
            value={sdg}
            onChange={(e) => setSdg(Number(e.target.value) as SdgNumber)}
            className="md:col-span-2 h-10 px-3 rounded-xl border border-[#E2E8F0] text-xs font-medium bg-white"
          >
            {SDG_LIST.map((s) => (
              <option key={s.number} value={s.number}>
                SDG {s.number} · {s.shortTitle}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="md:col-span-2 h-10 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Log Action
          </button>
        </div>
      </form>

      {/* Activity Timeline & Saved Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="eco-card p-5 lg:col-span-7">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-[#172B24]">Activity Log</h3>
            {totals.isSampleData && (
              <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800">
                Sample data shown
              </span>
            )}
          </div>
          {visibleActivities.length === 0 ? (
            <div className="py-10 text-center text-xs text-[#64748B]">
              No activities logged yet. Use the form above or mark a recommendation complete.
            </div>
          ) : (
            <div className="space-y-2.5">
              {visibleActivities.map((act) => {
                const isReal = activities.some((a) => a.id === act.id);
                return (
                  <div
                    key={act.id}
                    className="p-3.5 rounded-xl border border-slate-100 bg-[#F8FAFC] flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                        <span className="text-xs font-semibold text-[#172B24] truncate">
                          {act.title}
                        </span>
                      </div>
                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px] text-[#64748B]">
                        <span className="px-1.5 py-0.5 rounded bg-white border border-slate-200">
                          {act.source === 'estimated' ? 'Estimated' : 'User-reported'}
                        </span>
                        <span>{new Date(act.completedAt).toLocaleDateString()}</span>
                        {act.co2Kg ? <span>· {act.co2Kg} kg CO₂</span> : null}
                        {act.waterLiters ? <span>· {act.waterLiters} L</span> : null}
                        {act.energyKwh ? <span>· {act.energyKwh} kWh</span> : null}
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1">
                        {act.sdgs.map((s) => (
                          <SdgBadge key={s} sdg={s} compact />
                        ))}
                      </div>
                    </div>
                    {isReal && (
                      <button
                        type="button"
                        onClick={() => removeActivity(act.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer shrink-0"
                        aria-label="Remove activity"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="eco-card p-5 lg:col-span-5">
          <div className="flex items-center gap-2 mb-3">
            <Bookmark className="w-4 h-4 text-[#15803D]" />
            <h3 className="text-sm font-semibold text-[#172B24]">
              Saved Recommendations ({savedRecs.length})
            </h3>
          </div>
          {savedRecs.length === 0 ? (
            <div className="py-10 text-center text-xs text-[#64748B]">
              Bookmark recommendations you want to try later.
            </div>
          ) : (
            <div className="space-y-2.5">
              {savedRecs.map((rec) => {
                const done = completedRecIds.includes(rec.id);
                return (
                  <div
                    key={rec.id}
                    className="p-3.5 rounded-xl border border-slate-100 bg-[#F8FAFC]"
                  >
                    <div className="text-xs font-semibold text-[#172B24]">{rec.title}</div>
                    <div className="text-[11px] text-[#64748B] mt-1">
                      {rec.expectedBenefit.label}
                    </div>
                    <div className="mt-2.5 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleCompleteRec(rec)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-medium cursor-pointer border ${
                          done
                            ? 'bg-[#15803D] text-white border-[#15803D]'
                            : 'bg-white text-[#15803D] border-emerald-200 hover:bg-emerald-50'
                        }`}
                      >
                        {done ? 'Completed' : 'Mark complete'}
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleSaveRec(rec.id)}
                        className="px-2.5 py-1 rounded-lg text-[11px] text-slate-500 hover:text-rose-600 cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
