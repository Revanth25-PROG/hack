import { useState } from 'react';
import { Check, Download, RotateCcw } from 'lucide-react';
import { LANGUAGE_OPTIONS } from '../data/i18n';
import { SDG_LIST } from '../data/sdgs';
import { useApp } from '../store/useAppStore';
import type { Language, Recommendation, SdgNumber, UserProfile } from '../types';

const INTEREST_OPTIONS: Recommendation['category'][] = [
  'Water',
  'Energy',
  'Waste',
  'Mobility',
  'Food & Consumption',
  'Education',
  'Climate',
];

export function SettingsPage() {
  const {
    profile,
    updateProfile,
    language,
    setLanguage,
    demoMode,
    setDemoMode,
    exportAllData,
    resetAllData,
  } = useApp();

  const [savedNotice, setSavedNotice] = useState(false);

  const triggerSaved = () => {
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  };

  const toggleInterest = (cat: Recommendation['category']) => {
    const next = profile.interests.includes(cat)
      ? profile.interests.filter((c) => c !== cat)
      : [...profile.interests, cat];
    updateProfile({ interests: next });
    triggerSaved();
  };

  const toggleGoal = (sdg: SdgNumber) => {
    const next = profile.selectedGoals.includes(sdg)
      ? profile.selectedGoals.filter((s) => s !== sdg)
      : [...profile.selectedGoals, sdg];
    updateProfile({ selectedGoals: next });
    triggerSaved();
  };

  return (
    <div className="space-y-6 max-w-4xl animate-fade-in">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-[#172B24]">Settings</h2>
          <p className="text-sm text-[#64748B] mt-1">
            Preferences are stored locally in your browser and voluntarily tailor your
            recommendations.
          </p>
        </div>
        {savedNotice && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-medium text-[#15803D]">
            <Check className="w-3.5 h-3.5" /> Saved
          </span>
        )}
      </div>

      {/* Profile & Household */}
      <div className="eco-card p-6 space-y-4">
        <h3 className="text-base font-semibold text-[#172B24]">Profile &amp; Household Info</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-[#172B24] mb-1.5">Display Name</label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => {
                updateProfile({ name: e.target.value });
                triggerSaved();
              }}
              className="w-full h-10 px-3 rounded-xl border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#16A34A]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#172B24] mb-1.5">Location</label>
            <input
              type="text"
              value={profile.location}
              onChange={(e) => {
                updateProfile({ location: e.target.value });
                triggerSaved();
              }}
              className="w-full h-10 px-3 rounded-xl border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#16A34A]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#172B24] mb-1.5">Home Type</label>
            <select
              value={profile.homeType}
              onChange={(e) => {
                updateProfile({ homeType: e.target.value as UserProfile['homeType'] });
                triggerSaved();
              }}
              className="w-full h-10 px-3 rounded-xl border border-[#E2E8F0] text-sm bg-white focus:outline-none focus:border-[#16A34A]"
            >
              <option value="Apartment">Apartment</option>
              <option value="Independent House">Independent House</option>
              <option value="Student Hostel">Student Hostel</option>
              <option value="Shared Flat">Shared Flat</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#172B24] mb-1.5">
              Household Size
            </label>
            <input
              type="number"
              min={1}
              max={20}
              value={profile.householdSize}
              onChange={(e) => {
                updateProfile({ householdSize: Math.max(1, Number(e.target.value) || 1) });
                triggerSaved();
              }}
              className="w-full h-10 px-3 rounded-xl border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#16A34A]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#172B24] mb-1.5">
              Default Electricity Tariff (₹/kWh)
            </label>
            <input
              type="number"
              min={0}
              step={0.5}
              value={profile.electricityTariffInr}
              onChange={(e) => {
                updateProfile({ electricityTariffInr: Math.max(0, Number(e.target.value) || 0) });
                triggerSaved();
              }}
              className="w-full h-10 px-3 rounded-xl border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#16A34A]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#172B24] mb-1.5">
              Preferred Language
            </label>
            <select
              value={language}
              onChange={(e) => {
                setLanguage(e.target.value as Language);
                triggerSaved();
              }}
              className="w-full h-10 px-3 rounded-xl border border-[#E2E8F0] text-sm bg-white focus:outline-none focus:border-[#16A34A]"
            >
              {LANGUAGE_OPTIONS.map((o) => (
                <option key={o.code} value={o.code}>
                  {o.label} ({o.nativeLabel})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Interests & SDG Goals */}
      <div className="eco-card p-6 space-y-5">
        <div>
          <h3 className="text-base font-semibold text-[#172B24] mb-2">Sustainability Interests</h3>
          <div className="flex flex-wrap gap-2">
            {INTEREST_OPTIONS.map((cat) => {
              const active = profile.interests.includes(cat);
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => toggleInterest(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition cursor-pointer ${
                    active
                      ? 'bg-[#15803D] border-[#15803D] text-white'
                      : 'bg-white border-[#E2E8F0] text-[#64748B] hover:border-emerald-300'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="text-base font-semibold text-[#172B24] mb-2">Selected UN SDG Goals</h3>
          <div className="flex flex-wrap gap-2">
            {SDG_LIST.map((s) => {
              const active = profile.selectedGoals.includes(s.number);
              return (
                <button
                  key={s.number}
                  type="button"
                  onClick={() => toggleGoal(s.number)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition cursor-pointer ${
                    active
                      ? 'text-white border-transparent'
                      : 'bg-white border-[#E2E8F0] text-[#64748B] hover:border-emerald-300'
                  }`}
                  style={active ? { backgroundColor: s.color } : undefined}
                >
                  SDG {s.number} · {s.shortTitle}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Data Transparency & Controls */}
      <div className="eco-card p-6 space-y-4">
        <h3 className="text-base font-semibold text-[#172B24]">Data &amp; Privacy Controls</h3>

        <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-[#F8FAFC] border border-slate-100">
          <div>
            <div className="text-sm font-medium text-[#172B24]">
              Preview Sample / Demo Data when account is empty
            </div>
            <div className="text-xs text-[#64748B] mt-0.5">
              When off, new accounts show honest zero metrics until you log real actions.
            </div>
          </div>
          <button
            type="button"
            onClick={() => setDemoMode(!demoMode)}
            className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer shrink-0 ${
              demoMode ? 'bg-[#15803D]' : 'bg-slate-300'
            }`}
            aria-label="Toggle sample data"
          >
            <span
              className={`block w-4 h-4 rounded-full bg-white shadow transition-transform ${
                demoMode ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <button
            type="button"
            onClick={exportAllData}
            className="h-10 px-4 rounded-xl border border-[#E2E8F0] bg-white hover:bg-slate-50 text-xs font-semibold text-[#172B24] inline-flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Export My Data (JSON)
          </button>
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Reset all local EcoAssist AI data back to a fresh account?')) {
                resetAllData();
              }
            }}
            className="h-10 px-4 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-xs font-semibold text-rose-700 inline-flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Reset Local Account Data
          </button>
        </div>
      </div>
    </div>
  );
}
