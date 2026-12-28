import { useMemo, useState } from 'react';
import { BookOpen, ExternalLink, Search, ShieldCheck } from 'lucide-react';
import { KNOWLEDGE_SOURCES } from '../data/knowledgeSources';
import { useApp } from '../store/useAppStore';
import type { KnowledgeSource } from '../types';
import { SdgBadge } from './SdgBadge';

const SOURCE_CATS: ('All' | KnowledgeSource['category'])[] = [
  'All',
  'Policy & SDGs',
  'Climate Science',
  'Water & Sanitation',
  'Clean Energy',
  'Circular Economy',
  'Urban Sustainability',
  'Education',
];

export function KnowledgeSourcesPage() {
  const { globalSearch, setPage, setSelectedSdg } = useApp();
  const [cat, setCat] = useState<'All' | KnowledgeSource['category']>('All');
  const [localQuery, setLocalQuery] = useState('');

  const filtered = useMemo(() => {
    const q = (localQuery || globalSearch).trim().toLowerCase();
    return KNOWLEDGE_SOURCES.filter((s) => {
      if (cat !== 'All' && s.category !== cat) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.organization.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q)
      );
    });
  }, [cat, localQuery, globalSearch]);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-[#172B24]">
          Knowledge Sources
        </h2>
        <p className="text-sm text-[#64748B] mt-1 max-w-2xl">
          Authoritative institutional references powering EcoAssist AI’s evidence-based answers,
          SDG target definitions, and impact estimation factors.
        </p>
      </div>

      <div className="eco-card p-4 space-y-3">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
            placeholder="Search agencies, reports, topics..."
            className="w-full h-9 pl-9 pr-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-sm focus:outline-none focus:bg-white focus:border-[#16A34A]"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {SOURCE_CATS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition cursor-pointer ${
                cat === c
                  ? 'bg-[#15803D] text-white'
                  : 'bg-[#F8FAFC] text-[#64748B] border border-slate-200 hover:text-[#172B24]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map((s) => (
          <div key={s.id} className="eco-card eco-card-hover p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-medium text-[#15803D]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {s.evidenceLevel}
                </div>
                <span className="text-xs text-[#64748B] font-medium">{s.year}</span>
              </div>

              <h3 className="text-sm font-semibold text-[#172B24] mt-3 leading-snug">{s.title}</h3>
              <p className="text-xs font-medium text-[#15803D] mt-1">{s.organization}</p>
              <p className="text-xs text-[#64748B] mt-2 leading-relaxed">{s.summary}</p>

              <ul className="mt-3 space-y-1.5 text-[11px] text-[#172B24] bg-[#F8FAFC] p-3 rounded-xl border border-slate-100">
                {s.keyDataPoints.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <BookOpen className="w-3.5 h-3.5 text-[#16A34A] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1">
                {s.sdgs.map((sdg) => (
                  <SdgBadge
                    key={sdg}
                    sdg={sdg}
                    compact
                    onClick={() => {
                      setSelectedSdg(sdg);
                      setPage('sdgs');
                    }}
                  />
                ))}
              </div>
              <a
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#15803D] hover:underline shrink-0"
              >
                Open source <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
