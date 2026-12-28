import { useMemo, useState } from 'react';
import {
  Check,
  CloudSun,
  Droplets,
  PlusCircle,
  Zap,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../store/useAppStore';

type Tab = 'water' | 'energy' | 'carbon';

// Transparent reference factors (documented inside the UI)
const FACTORS = {
  indiaGridKgPerKwh: 0.727, // CEA India CO2 Baseline Database v20 (weighted avg)
  lpgKgPerCylinder: 42.5, // ~14.2 kg LPG cylinder * ~2.99 kg CO2/kg LPG
  petrolKgPerLiter: 2.31, // Standard gasoline combustion factor
  carKgPerKm: 0.17, // Typical small/medium petrol passenger car
  wasteKgPerKgLandfill: 0.58, // Illustrative mixed waste factor
};

export function CalculatorPage() {
  const { profile, addActivity } = useApp();
  const [tab, setTab] = useState<Tab>('water');
  const [loggedMsg, setLoggedMsg] = useState<string | null>(null);

  // Water calculator state
  const [dailyLitersPerPerson, setDailyLitersPerPerson] = useState(135);
  const [householdMembers, setHouseholdMembers] = useState(profile.householdSize);
  const [waterReductionPct, setWaterReductionPct] = useState(15);

  // Energy calculator state
  const [monthlyKwh, setMonthlyKwh] = useState(280);
  const [energyReductionPct, setEnergyReductionPct] = useState(15);
  const [tariff, setTariff] = useState(profile.electricityTariffInr);

  // Carbon calculator state
  const [carbonKwh, setCarbonKwh] = useState(280);
  const [lpgCylindersPerMonth, setLpgCylindersPerMonth] = useState(0.8);
  const [carKmPerWeek, setCarKmPerWeek] = useState(80);
  const [wasteKgPerWeek, setWasteKgPerWeek] = useState(8);

  const waterCalc = useMemo(() => {
    const baselineDaily = dailyLitersPerPerson * householdMembers;
    const dailySaved = (baselineDaily * waterReductionPct) / 100;
    const monthlySaved = dailySaved * 30;
    const yearlySaved = dailySaved * 365;
    return {
      baselineDaily: Math.round(baselineDaily),
      dailySaved: Math.round(dailySaved),
      monthlySaved: Math.round(monthlySaved),
      yearlySaved: Math.round(yearlySaved),
    };
  }, [dailyLitersPerPerson, householdMembers, waterReductionPct]);

  const energyCalc = useMemo(() => {
    const monthlySavedKwh = (monthlyKwh * energyReductionPct) / 100;
    const yearlySavedKwh = monthlySavedKwh * 12;
    const monthlyCostSaved = tariff > 0 ? monthlySavedKwh * tariff : 0;
    const monthlyCo2Saved = monthlySavedKwh * FACTORS.indiaGridKgPerKwh;
    return {
      monthlySavedKwh: Math.round(monthlySavedKwh * 10) / 10,
      yearlySavedKwh: Math.round(yearlySavedKwh),
      monthlyCostSaved: Math.round(monthlyCostSaved),
      monthlyCo2Saved: Math.round(monthlyCo2Saved * 10) / 10,
    };
  }, [monthlyKwh, energyReductionPct, tariff]);

  const carbonCalc = useMemo(() => {
    const electricityCo2 = carbonKwh * FACTORS.indiaGridKgPerKwh;
    const lpgCo2 = lpgCylindersPerMonth * FACTORS.lpgKgPerCylinder;
    const transportCo2 = carKmPerWeek * 4.33 * FACTORS.carKgPerKm;
    const wasteCo2 = wasteKgPerWeek * 4.33 * FACTORS.wasteKgPerKgLandfill;
    const totalMonthly = electricityCo2 + lpgCo2 + transportCo2 + wasteCo2;
    return {
      electricityCo2: Math.round(electricityCo2 * 10) / 10,
      lpgCo2: Math.round(lpgCo2 * 10) / 10,
      transportCo2: Math.round(transportCo2 * 10) / 10,
      wasteCo2: Math.round(wasteCo2 * 10) / 10,
      totalMonthly: Math.round(totalMonthly * 10) / 10,
      totalYearlyTons: Math.round(((totalMonthly * 12) / 1000) * 100) / 100,
    };
  }, [carbonKwh, lpgCylindersPerMonth, carKmPerWeek, wasteKgPerWeek]);

  const showLogged = (msg: string) => {
    setLoggedMsg(msg);
    window.setTimeout(() => setLoggedMsg(null), 3000);
  };

  const logWaterEstimate = () => {
    addActivity({
      title: `Water target log (${waterReductionPct}% reduction · ${householdMembers} people)`,
      category: 'Calculator Log',
      sdgs: [6],
      source: 'estimated',
      waterLiters: waterCalc.monthlySaved,
      note: 'Estimated monthly savings logged from Water Calculator.',
    });
    showLogged('Logged water savings estimate to My Sustainability');
  };

  const logEnergyEstimate = () => {
    addActivity({
      title: `Energy target log (${energyReductionPct}% reduction of ${monthlyKwh} kWh)`,
      category: 'Calculator Log',
      sdgs: [7, 13],
      source: 'estimated',
      energyKwh: energyCalc.monthlySavedKwh,
      co2Kg: energyCalc.monthlyCo2Saved,
      note: `Estimated monthly savings using CEA India factor (${FACTORS.indiaGridKgPerKwh} kg CO₂/kWh).`,
    });
    showLogged('Logged energy savings estimate to My Sustainability');
  };

  const carbonChartData = [
    { name: 'Electricity', value: carbonCalc.electricityCo2, color: '#D97706' },
    { name: 'Transport', value: carbonCalc.transportCo2, color: '#EA580C' },
    { name: 'Cooking LPG', value: carbonCalc.lpgCo2, color: '#0284C7' },
    { name: 'Waste', value: carbonCalc.wasteCo2, color: '#15803D' },
  ];

  const tabs: { id: Tab; label: string; icon: typeof Droplets }[] = [
    { id: 'water', label: 'Water Calculator', icon: Droplets },
    { id: 'energy', label: 'Energy Calculator', icon: Zap },
    { id: 'carbon', label: 'Carbon Calculator', icon: CloudSun },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-[#172B24]">
            Environmental Impact Calculator
          </h2>
          <p className="text-sm text-[#64748B] mt-1">
            Interactive estimates using transparent, documented reference factors. All outputs are
            labelled as estimates.
          </p>
        </div>

        {loggedMsg && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-medium text-[#15803D]">
            <Check className="w-3.5 h-3.5" />
            {loggedMsg}
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border transition cursor-pointer ${
              tab === id
                ? 'bg-[#15803D] border-[#15803D] text-white shadow-sm'
                : 'bg-white border-[#E2E8F0] text-[#64748B] hover:border-emerald-300 hover:text-[#172B24]'
            }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>

      {/* A. Water Calculator */}
      {tab === 'water' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="eco-card p-6 lg:col-span-6 space-y-5">
            <h3 className="text-base font-semibold text-[#172B24]">Water Usage Inputs</h3>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label className="font-medium text-[#172B24]">
                  Daily water usage per person (L/day)
                </label>
                <span className="font-semibold text-[#15803D]">{dailyLitersPerPerson} L</span>
              </div>
              <input
                type="range"
                min={50}
                max={300}
                step={5}
                value={dailyLitersPerPerson}
                onChange={(e) => setDailyLitersPerPerson(Number(e.target.value))}
                className="w-full accent-[#15803D]"
              />
              <div className="text-[11px] text-[#64748B] mt-1">
                Reference: Urban India standard norm is ~135 L/person/day.
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#172B24] mb-1.5">
                Household members
              </label>
              <input
                type="number"
                min={1}
                max={20}
                value={householdMembers}
                onChange={(e) => setHouseholdMembers(Math.max(1, Number(e.target.value) || 1))}
                className="w-full h-10 px-3 rounded-xl border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#16A34A]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label className="font-medium text-[#172B24]">Target reduction percentage</label>
                <span className="font-semibold text-[#15803D]">{waterReductionPct}%</span>
              </div>
              <input
                type="range"
                min={5}
                max={50}
                step={1}
                value={waterReductionPct}
                onChange={(e) => setWaterReductionPct(Number(e.target.value))}
                className="w-full accent-[#15803D]"
              />
            </div>
          </div>

          <div className="eco-card p-6 lg:col-span-6 flex flex-col justify-between">
            <div>
              <h3 className="text-base font-semibold text-[#172B24]">
                Estimated Water Savings (SDG 6)
              </h3>
              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="p-4 rounded-xl bg-cyan-50/70 border border-cyan-200">
                  <div className="text-[11px] font-medium text-cyan-800">Daily savings (est.)</div>
                  <div className="text-2xl font-semibold text-[#172B24] mt-1">
                    {waterCalc.dailySaved.toLocaleString()} L
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200">
                  <div className="text-[11px] font-medium text-[#15803D]">
                    Monthly savings (est.)
                  </div>
                  <div className="text-2xl font-semibold text-[#172B24] mt-1">
                    {waterCalc.monthlySaved.toLocaleString()} L
                  </div>
                </div>
              </div>
              <div className="mt-4 p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-100 text-xs text-[#64748B] space-y-1">
                <div>
                  Baseline household demand:{' '}
                  <strong className="text-[#172B24]">
                    {waterCalc.baselineDaily.toLocaleString()} L/day
                  </strong>
                </div>
                <div>
                  Annualized estimated savings:{' '}
                  <strong className="text-[#172B24]">
                    {waterCalc.yearlySaved.toLocaleString()} L/year
                  </strong>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={logWaterEstimate}
              className="mt-5 w-full h-10 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-medium inline-flex items-center justify-center gap-2 cursor-pointer transition"
            >
              <PlusCircle className="w-4 h-4" />
              Log monthly estimate to My Sustainability
            </button>
          </div>
        </div>
      )}

      {/* B. Energy Calculator */}
      {tab === 'energy' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="eco-card p-6 lg:col-span-6 space-y-5">
            <h3 className="text-base font-semibold text-[#172B24]">Electricity Inputs</h3>

            <div>
              <label className="block text-xs font-medium text-[#172B24] mb-1.5">
                Monthly electricity consumption (kWh / units)
              </label>
              <input
                type="number"
                min={0}
                value={monthlyKwh}
                onChange={(e) => setMonthlyKwh(Math.max(0, Number(e.target.value) || 0))}
                className="w-full h-10 px-3 rounded-xl border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#16A34A]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label className="font-medium text-[#172B24]">Target reduction percentage</label>
                <span className="font-semibold text-[#15803D]">{energyReductionPct}%</span>
              </div>
              <input
                type="range"
                min={5}
                max={60}
                step={1}
                value={energyReductionPct}
                onChange={(e) => setEnergyReductionPct(Number(e.target.value))}
                className="w-full accent-[#15803D]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#172B24] mb-1.5">
                Electricity tariff (₹ per kWh, optional)
              </label>
              <input
                type="number"
                min={0}
                step={0.5}
                value={tariff}
                onChange={(e) => setTariff(Math.max(0, Number(e.target.value) || 0))}
                className="w-full h-10 px-3 rounded-xl border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#16A34A]"
              />
              <div className="text-[11px] text-[#64748B] mt-1">
                Cost savings are calculated only when a positive tariff is entered.
              </div>
            </div>
          </div>

          <div className="eco-card p-6 lg:col-span-6 flex flex-col justify-between">
            <div>
              <h3 className="text-base font-semibold text-[#172B24]">
                Estimated Energy Savings (SDG 7)
              </h3>
              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200">
                  <div className="text-[11px] font-medium text-amber-800">Energy saved / month</div>
                  <div className="text-2xl font-semibold text-[#172B24] mt-1">
                    {energyCalc.monthlySavedKwh} kWh
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200">
                  <div className="text-[11px] font-medium text-[#15803D]">
                    Est. bill savings / mo
                  </div>
                  <div className="text-2xl font-semibold text-[#172B24] mt-1">
                    {tariff > 0 ? `₹${energyCalc.monthlyCostSaved.toLocaleString()}` : '—'}
                  </div>
                </div>
              </div>
              <div className="mt-4 p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-100 text-xs text-[#64748B] space-y-1">
                <div>
                  Est. CO₂ avoided per month:{' '}
                  <strong className="text-[#172B24]">{energyCalc.monthlyCo2Saved} kg CO₂</strong>{' '}
                  (using CEA India factor ~{FACTORS.indiaGridKgPerKwh} kg/kWh)
                </div>
                <div>
                  Annualized energy saved:{' '}
                  <strong className="text-[#172B24]">
                    {energyCalc.yearlySavedKwh.toLocaleString()} kWh/year
                  </strong>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={logEnergyEstimate}
              className="mt-5 w-full h-10 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-medium inline-flex items-center justify-center gap-2 cursor-pointer transition"
            >
              <PlusCircle className="w-4 h-4" />
              Log monthly estimate to My Sustainability
            </button>
          </div>
        </div>
      )}

      {/* C. Carbon Calculator */}
      {tab === 'carbon' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="eco-card p-6 lg:col-span-6 space-y-4">
            <h3 className="text-base font-semibold text-[#172B24]">Household Activity Inputs</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#172B24] mb-1.5">
                  Grid electricity (kWh / month)
                </label>
                <input
                  type="number"
                  min={0}
                  value={carbonKwh}
                  onChange={(e) => setCarbonKwh(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full h-10 px-3 rounded-xl border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#16A34A]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#172B24] mb-1.5">
                  LPG cylinders (14.2 kg / month)
                </label>
                <input
                  type="number"
                  min={0}
                  step={0.1}
                  value={lpgCylindersPerMonth}
                  onChange={(e) => setLpgCylindersPerMonth(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full h-10 px-3 rounded-xl border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#16A34A]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#172B24] mb-1.5">
                  Personal car distance (km / week)
                </label>
                <input
                  type="number"
                  min={0}
                  value={carKmPerWeek}
                  onChange={(e) => setCarKmPerWeek(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full h-10 px-3 rounded-xl border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#16A34A]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#172B24] mb-1.5">
                  Unsegregated waste (kg / week)
                </label>
                <input
                  type="number"
                  min={0}
                  value={wasteKgPerWeek}
                  onChange={(e) => setWasteKgPerWeek(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full h-10 px-3 rounded-xl border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#16A34A]"
                />
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-100 text-[11px] text-[#64748B] leading-relaxed">
              <strong className="text-[#172B24]">Reference factors used (illustrative):</strong>{' '}
              Electricity {FACTORS.indiaGridKgPerKwh} kg CO₂/kWh (CEA India v20), LPG{' '}
              {FACTORS.lpgKgPerCylinder} kg CO₂/cylinder, Petrol car {FACTORS.carKgPerKm} kg CO₂/km,
              Mixed waste {FACTORS.wasteKgPerKgLandfill} kg CO₂e/kg.
            </div>
          </div>

          <div className="eco-card p-6 lg:col-span-6">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-base font-semibold text-[#172B24]">
                  Estimated Carbon Footprint (SDG 13)
                </h3>
                <p className="text-xs text-[#64748B]">Monthly breakdown by source (kg CO₂e)</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-semibold text-[#15803D]">
                  {carbonCalc.totalMonthly} kg
                </div>
                <div className="text-[11px] text-[#64748B]">
                  ~{carbonCalc.totalYearlyTons} tCO₂e / year (est.)
                </div>
              </div>
            </div>

            <div className="h-[220px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={carbonChartData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '12px',
                      border: '1px solid #E2E8F0',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="value" name="Est. kg CO₂e / mo" radius={[6, 6, 0, 0]} maxBarSize={44}>
                    {carbonChartData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
