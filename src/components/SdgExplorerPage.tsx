import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Lightbulb,
  Target,
} from 'lucide-react';
import { KNOWLEDGE_SOURCES } from '../data/knowledgeSources';
import { RECOMMENDATIONS } from '../data/recommendations';
import { SDG_LIST, SDG_MAP } from '../data/sdgs';
import { useApp } from '../store/useAppStore';
import { getSdgIcon, SdgBadge } from './SdgBadge';

export function SdgExplorerPage() {
  const {
    selectedSdg,
    setSelectedSdg,
    globalSearch,
    visibleActivities,
    setPage,
    completedRecIds,
    toggleCompleteRec,
  } = useApp();

  if (selectedSdg !== null) {
    const sdg = SDG_MAP[selectedSdg];
    const relatedRecs = RECOMMENDATIONS.filter((r) => r.sdgs.includes(sdg.number));
    const relatedSources = KNOWLEDGE_SOURCES.filter((s) => s.sdgs.includes(sdg.number));
    const relatedActivities = visibleActivities.filter((a) => a.sdgs.includes(sdg.number));

    return (
      <div className="space-y-6 animate-fade-in">
        <button
          type="button"
          onClick={() => setSelectedSdg(null)}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#15803D] hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to all 6 supported SDGs
        </button>

        {/* Hero Banner */}
        <div
          className="rounded-2xl border p-6 sm:p-7 bg-white shadow-sm"
          style={{ borderColor: sdg.borderColor }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 text-white shadow-sm"
              style={{ backgroundColor: sdg.color }}
            >
              {getSdgIcon(sdg.number, 'w-8 h-8')}
            </div>
            <div className="min-w-0">
              <div
                className="text-xs font-semibold uppercase tracking-wider"
                style={{ color: sdg.textColor }}
              >
                United Nations Sustainable Development Goal {sdg.number}
              </div>
              <h2 className="text-2xl font-semibold text-[#172B24] mt-0.5">{sdg.title}</h2>
              <p className="text-sm text-[#64748B] mt-2 max-w-3xl leading-relaxed">
                {sdg.officialDescription}
              </p>
            </div>
          </div>

          <div className="mt-5 pt-5 border-t border-slate-100">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-[#64748B] mb-1.5">
              Environmental Relevance
            </h3>
            <p className="text-sm text-[#172B24] leading-relaxed max-w-4xl">
              {sdg.environmentalRelevance}
            </p>
          </div>
        </div>

        {/* Official UN Targets */}
        <div className="eco-card p-6">
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-4 h-4 text-[#15803D]" />
            <h3 className="text-base font-semibold text-[#172B24]">Official UN Targets</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sdg.targets.map((t) => (
              <div
                key={t.code}
                className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-100"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span
                    className="px-2 py-0.5 rounded-md text-xs font-semibold text-white"
                    style={{ backgroundColor: sdg.color }}
                  >
                    Target {t.code}
                  </span>
                  <span className="text-sm font-semibold text-[#172B24]">{t.title}</span>
                </div>
                <p className="text-xs text-[#64748B] leading-relaxed">{t.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Topics & Example Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="eco-card p-5">
            <h3 className="text-sm font-semibold text-[#172B24] mb-3">
              Related Environmental Topics
            </h3>
            <div className="flex flex-wrap gap-2">
              {sdg.topics.map((topic) => (
                <span
                  key={topic}
                  className="px-3 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-medium text-[#172B24]"
                >
                  {topic}
                </span>
              ))}
            </div>
            <h4 className="text-sm font-semibold text-[#172B24] mt-5 mb-2.5">Example Actions</h4>
            <ul className="space-y-2">
              {sdg.exampleActions.map((a) => (
                <li key={a} className="flex items-start gap-2 text-xs text-[#172B24]">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="eco-card p-5">
            <h3 className="text-sm font-semibold text-[#172B24] mb-3">
              Your Activity Linked to SDG {sdg.number}
            </h3>
            {relatedActivities.length === 0 ? (
              <div className="py-8 text-center rounded-xl bg-[#F8FAFC] border border-dashed border-slate-200">
                <p className="text-xs text-[#64748B]">No logged activities for SDG {sdg.number} yet.</p>
                <button
                  type="button"
                  onClick={() => setPage('recommendations')}
                  className="mt-2 text-xs font-medium text-[#15803D] hover:underline cursor-pointer"
                >
                  Browse recommendations →
                </button>
              </div>
            ) : (
              <div className="space-y-2.5">
                {relatedActivities.map((act) => (
                  <div
                    key={act.id}
                    className="p-3 rounded-xl bg-emerald-50/50 border border-emerald-100 flex items-start justify-between gap-3"
                  >
                    <div>
                      <div className="text-xs font-semibold text-[#172B24]">{act.title}</div>
                      <div className="text-[11px] text-[#64748B] mt-0.5">
                        {act.source === 'estimated' ? 'Estimated' : 'User-reported'} ·{' '}
                        {new Date(act.completedAt).toLocaleDateString()}
                      </div>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Recommended Actions & Knowledge Sources */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="eco-card p-5">
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb className="w-4 h-4 text-[#15803D]" />
              <h3 className="text-sm font-semibold text-[#172B24]">Recommended Actions</h3>
            </div>
            <div className="space-y-2.5">
              {relatedRecs.map((rec) => {
                const done = completedRecIds.includes(rec.id);
                return (
                  <div
                    key={rec.id}
                    className="p-3.5 rounded-xl border border-slate-100 bg-[#F8FAFC] flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#172B24]">{rec.title}</div>
                      <p className="text-[11px] text-[#64748B] mt-1">{rec.expectedBenefit.label}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleCompleteRec(rec)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-medium shrink-0 cursor-pointer border transition ${
                        done
                          ? 'bg-[#15803D] text-white border-[#15803D]'
                          : 'bg-white text-[#15803D] border-emerald-200 hover:bg-emerald-50'
                      }`}
                    >
                      {done ? 'Completed' : 'Mark done'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="eco-card p-5">
            <div className="flex items-center gap-2 mb-3">
              <BookOpen className="w-4 h-4 text-[#15803D]" />
              <h3 className="text-sm font-semibold text-[#172B24]">Related Knowledge Sources</h3>
            </div>
            <div className="space-y-2.5">
              {relatedSources.map((src) => (
                <a
                  key={src.id}
                  href={src.url}
                  target="_blank"
                  rel="noreferrer"
                  className="block p-3.5 rounded-xl border border-slate-100 bg-[#F8FAFC] hover:border-emerald-200 transition"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-xs font-semibold text-[#172B24] leading-snug">
                      {src.title}
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                  </div>
                  <div className="text-[11px] text-[#64748B] mt-1">
                    {src.organization} · {src.year}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const query = globalSearch.trim().toLowerCase();
  const filtered = SDG_LIST.filter(
    (s) =>
      !query ||
      `sdg ${s.number}`.includes(query) ||
      s.title.toLowerCase().includes(query) ||
      s.officialDescription.toLowerCase().includes(query) ||
      s.topics.some((t) => t.toLowerCase().includes(query)),
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-[#172B24]">
          UN SDG Explorer
        </h2>
        <p className="text-sm text-[#64748B] mt-1 max-w-2xl">
          Explore the six United Nations Sustainable Development Goals supported by EcoAssist AI,
          using official UN target descriptions and verified environmental references.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((sdg) => {
          const actionCount = visibleActivities.filter((a) => a.sdgs.includes(sdg.number)).length;
          return (
            <div
              key={sdg.number}
              className="eco-card eco-card-hover p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-sm shrink-0"
                    style={{ backgroundColor: sdg.color }}
                  >
                    {getSdgIcon(sdg.number, 'w-6 h-6')}
                  </div>
                  <SdgBadge sdg={sdg.number} compact />
                </div>

                <div className="text-[11px] font-semibold uppercase tracking-wide text-[#64748B]">
                  Goal {sdg.number}
                </div>
                <h3 className="text-lg font-semibold text-[#172B24] mt-0.5 leading-snug">
                  {sdg.title}
                </h3>
                <p className="text-xs text-[#64748B] mt-2 leading-relaxed line-clamp-3">
                  {sdg.officialDescription}
                </p>

                <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5">
                  <div className="text-[11px] font-medium text-[#172B24]">
                    Key Targets ({sdg.targets.length})
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {sdg.targets.map((t) => (
                      <span
                        key={t.code}
                        className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-50 border border-slate-200 text-[#172B24]"
                      >
                        {t.code}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between pt-3 border-t border-slate-100">
                <span className="text-[11px] text-[#64748B]">
                  {actionCount} {actionCount === 1 ? 'logged action' : 'logged actions'}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedSdg(sdg.number)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D] hover:underline cursor-pointer"
                >
                  Explore <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
