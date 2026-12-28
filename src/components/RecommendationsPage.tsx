import { useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Info,
  Sparkles,
} from 'lucide-react';
import { RECOMMENDATIONS } from '../data/recommendations';
import { useApp } from '../store/useAppStore';
import type { Difficulty, Recommendation } from '../types';
import { SdgBadge } from './SdgBadge';

const CATEGORIES: ('All' | Recommendation['category'])[] = [
  'All',
  'Water',
  'Energy',
  'Waste',
  'Mobility',
  'Food & Consumption',
  'Education',
  'Climate',
];

const DIFFICULTIES: ('All' | Difficulty)[] = ['All', 'Easy', 'Moderate', 'Advanced'];

export function RecommendationsPage() {
  const {
    profile,
    globalSearch,
    completedRecIds,
    savedRecIds,
    toggleCompleteRec,
    toggleSaveRec,
    setPage,
    setSelectedSdg,
  } = useApp();

  const [category, setCategory] = useState<'All' | Recommendation['category']>('All');
  const [difficulty, setDifficulty] = useState<'All' | Difficulty>('All');
  const [onlySaved, setOnlySaved] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const ranked = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    return RECOMMENDATIONS.map((rec) => {
      const interestBoost = profile.interests.includes(rec.category) ? 14 : 0;
      const goalBoost = rec.sdgs.some((s) => profile.selectedGoals.includes(s)) ? 10 : 0;
      const evidenceBoost = rec.evidenceLevel === 'High' ? 6 : 2;
      const score = rec.impactScore * 0.45 + rec.feasibilityScore * 0.35 + interestBoost + goalBoost + evidenceBoost;
      return { rec, score };
    })
      .filter(({ rec }) => {
        if (category !== 'All' && rec.category !== category) return false;
        if (difficulty !== 'All' && rec.difficulty !== difficulty) return false;
        if (onlySaved && !savedRecIds.includes(rec.id)) return false;
        if (
          q &&
          !rec.title.toLowerCase().includes(q) &&
          !rec.explanation.toLowerCase().includes(q) &&
          !rec.category.toLowerCase().includes(q)
        ) {
          return false;
        }
        return true;
      })
      .sort((a, b) => b.score - a.score);
  }, [profile.interests, profile.selectedGoals, category, difficulty, onlySaved, savedRecIds, globalSearch]);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-[#172B24]">
            Personalized Recommendations
          </h2>
          <p className="text-sm text-[#64748B] mt-1">
            Prioritized by impact, feasibility, evidence level, and your selected goals ({profile.homeType},{' '}
            {profile.householdSize} people).
          </p>
        </div>

        <button
          type="button"
          onClick={() => setPage('settings')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E2E8F0] bg-white hover:border-emerald-300 text-xs font-medium text-[#172B24] cursor-pointer shrink-0"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#15803D]" />
          Update Preferences
        </button>
      </div>

      {/* Filters */}
      <div className="eco-card p-4 flex flex-wrap items-center gap-3 justify-between">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition cursor-pointer ${
                category === c
                  ? 'bg-[#15803D] text-white'
                  : 'bg-[#F8FAFC] text-[#64748B] hover:text-[#172B24] border border-slate-200'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as 'All' | Difficulty)}
            className="h-8 px-2.5 rounded-lg border border-[#E2E8F0] text-xs font-medium bg-white text-[#172B24] cursor-pointer"
          >
            {DIFFICULTIES.map((d) => (
              <option key={d} value={d}>
                {d === 'All' ? 'All Difficulties' : d}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setOnlySaved((v) => !v)}
            className={`h-8 px-3 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition ${
              onlySaved
                ? 'bg-emerald-50 border-emerald-300 text-[#15803D]'
                : 'bg-white border-[#E2E8F0] text-[#64748B] hover:text-[#172B24]'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            Saved ({savedRecIds.length})
          </button>
        </div>
      </div>

      {/* Cards Grid */}
      {ranked.length === 0 ? (
        <div className="eco-card p-10 text-center">
          <p className="text-sm text-[#64748B]">No recommendations match the current filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {ranked.map(({ rec }) => {
            const done = completedRecIds.includes(rec.id);
            const saved = savedRecIds.includes(rec.id);
            const expanded = expandedId === rec.id;
            const matchesGoal = rec.sdgs.some((s) => profile.selectedGoals.includes(s));

            return (
              <div
                key={rec.id}
                className={`eco-card p-5 flex flex-col justify-between transition ${
                  done ? 'border-emerald-300 bg-emerald-50/20' : 'eco-card-hover'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 text-[#172B24] text-[11px] font-medium">
                        {rec.category}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[#64748B] text-[11px] font-medium">
                        {rec.difficulty}
                      </span>
                      {matchesGoal && (
                        <span className="px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-[#15803D] text-[11px] font-medium">
                          Matches your goals
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleSaveRec(rec.id)}
                      className={`p-1.5 rounded-lg border transition cursor-pointer shrink-0 ${
                        saved
                          ? 'bg-emerald-50 border-emerald-200 text-[#15803D]'
                          : 'bg-white border-slate-200 text-slate-400 hover:text-[#172B24]'
                      }`}
                      aria-label={saved ? 'Unsave recommendation' : 'Save recommendation'}
                    >
                      <Bookmark className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} />
                    </button>
                  </div>

                  <h3 className="text-base font-semibold text-[#172B24] mt-3 leading-snug">
                    {rec.title}
                  </h3>
                  <p className="text-xs text-[#64748B] mt-1.5 leading-relaxed">
                    {rec.explanation}
                  </p>

                  {/* Why relevant */}
                  <div className="mt-3 p-2.5 rounded-xl bg-[#F8FAFC] border border-slate-100 text-[11px] text-[#172B24] flex items-start gap-2">
                    <Info className="w-3.5 h-3.5 text-[#15803D] shrink-0 mt-0.5" />
                    <span>
                      <strong>Why relevant:</strong> {rec.whyRelevant}
                    </span>
                  </div>

                  {/* Benefit & Cost */}
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    <div className="p-2.5 rounded-xl bg-emerald-50/60 border border-emerald-100">
                      <div className="text-[10px] font-semibold uppercase tracking-wide text-[#15803D]">
                        Estimated Benefit
                      </div>
                      <div className="font-medium text-[#172B24] mt-0.5">
                        {rec.expectedBenefit.label}
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                      <div className="text-[10px] font-semibold uppercase tracking-wide text-[#64748B]">
                        Estimated Cost
                      </div>
                      <div className="font-medium text-[#172B24] mt-0.5">{rec.estimatedCost}</div>
                    </div>
                  </div>
                  <p className="text-[10px] text-[#64748B] mt-1.5 leading-snug">
                    {rec.expectedBenefit.disclaimer}
                  </p>

                  {/* SDGs */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {rec.sdgs.map((s) => (
                      <SdgBadge
                        key={s}
                        sdg={s}
                        compact
                        onClick={() => {
                          setSelectedSdg(s);
                          setPage('sdgs');
                        }}
                      />
                    ))}
                  </div>

                  {/* Expandable Action Steps */}
                  <div className="mt-3 pt-3 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setExpandedId(expanded ? null : rec.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#15803D] hover:underline cursor-pointer"
                    >
                      {expanded ? 'Hide action steps' : `View ${rec.actionSteps.length} action steps`}
                      {expanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                    {expanded && (
                      <ol className="mt-2.5 space-y-1.5 text-xs text-[#172B24]">
                        {rec.actionSteps.map((step, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="w-4 h-4 rounded-full bg-emerald-100 text-[#15803D] text-[10px] font-semibold flex items-center justify-center shrink-0 mt-0.5">
                              {idx + 1}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    )}
                  </div>
                </div>

                {/* Footer Action */}
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div className="text-[11px] text-[#64748B]">
                    Evidence: <span className="font-medium text-[#172B24]">{rec.evidenceLevel}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleCompleteRec(rec)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                      done
                        ? 'bg-[#15803D] text-white hover:bg-[#166534]'
                        : 'bg-white border border-[#15803D] text-[#15803D] hover:bg-emerald-50'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {done ? 'Completed (Undo)' : 'Mark as completed'}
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
