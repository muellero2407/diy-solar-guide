import { useMemo, useState } from 'react';
import { ArrowUpRight, Calculator, Check, ExternalLink } from 'lucide-react';
import { SOLARHANDEL_SETS, SOLARHANDEL24_BASE_URL } from '../data/guideContent';

type Orientation = 'sued' | 'so_sw' | 'ost_west' | 'fassade';
type ShadingLevel = 'keine' | 'leicht' | 'mittel';
type MountLocation = 'balkon' | 'flachdach' | 'garten' | 'fassade';
type HousingType = 'miete' | 'eigentum';
type PriorityType = 'leichtgewicht' | 'maximalertrag' | 'budget';
type BatteryOption = 0 | 5 | 10;

const MONTH_WEIGHTS = [
  { label: 'Jan', share: 0.032 },
  { label: 'Feb', share: 0.052 },
  { label: 'Mär', share: 0.088 },
  { label: 'Apr', share: 0.114 },
  { label: 'Mai', share: 0.132 },
  { label: 'Jun', share: 0.138 },
  { label: 'Jul', share: 0.136 },
  { label: 'Aug', share: 0.122 },
  { label: 'Sep', share: 0.092 },
  { label: 'Okt', share: 0.054 },
  { label: 'Nov', share: 0.024 },
  { label: 'Dez', share: 0.016 },
];

const MODULE_WP_OPTIONS = [
  { wp: 485, label: '485 Wp', modules: '1× 485 W' },
  { wp: 970, label: '970 Wp', modules: '2× 485 W' },
  { wp: 1455, label: '1.455 Wp', modules: '3× 485 W' },
  { wp: 1940, label: '1.940 Wp', modules: '4× 485 W' },
  { wp: 2000, label: '2.000 Wp', modules: 'Max-Limit' },
];

export function SectionToolsAndBuying() {
  // Yield Calculator State
  const [moduleWp, setModuleWp] = useState<number>(970);
  const [orientation, setOrientation] = useState<Orientation>('sued');
  const [tilt, setTilt] = useState<number>(20);
  const [shading, setShading] = useState<ShadingLevel>('keine');
  const [batteryKwh, setBatteryKwh] = useState<BatteryOption>(0);
  const [annualConsumptionKwh, setAnnualConsumptionKwh] = useState<number>(3200);
  const [electricityPrice, setElectricityPrice] = useState<number>(0.34);

  // Buying Decision Matrix State
  const [location, setLocation] = useState<MountLocation>('balkon');
  const [housing, setHousing] = useState<HousingType>('miete');
  const [priority, setPriority] = useState<PriorityType>('maximalertrag');

  const yieldCalc = useMemo(() => {
    // Realistic German PVGIS specific yield baseline: ~1020 kWh/kWp at South 30-35°
    const baseKwhPerKwp = 1020;

    const orientationFactor: Record<Orientation, number> = {
      sued: 1.0,
      so_sw: 0.94,
      ost_west: 0.83,
      fassade: 0.7,
    };

    // Tilt adjustment (relative to optimal 30°)
    const tiltFactor =
      orientation === 'fassade'
        ? 1.0
        : tilt === 30
          ? 1.0
          : tilt === 20
            ? 0.96
            : tilt === 15
              ? 0.93
              : tilt === 45
                ? 0.97
                : 0.72;

    const shadingFactor: Record<ShadingLevel, number> = {
      keine: 1.0,
      leicht: 0.85,
      mittel: 0.65,
    };

    // 800W Inverter clipping loss when moduleWp exceeds ~1000 Wp; DC battery captures midday peaks
    const ratio = moduleWp / 800;
    const baseClipping =
      ratio <= 1.25
        ? 0.98
        : orientation === 'ost_west'
          ? 0.93
          : Math.max(0.76, 1 - (ratio - 1.25) * 0.14);
    const clippingFactor =
      batteryKwh > 0 && ratio > 1.25 ? Math.min(0.97, baseClipping + 0.1) : baseClipping;

    const grossYieldKwh = Math.round(
      (moduleWp / 1000) *
        baseKwhPerKwp *
        orientationFactor[orientation] *
        tiltFactor *
        shadingFactor[shading] *
        clippingFactor
    );

    const safeConsumption = Math.max(400, annualConsumptionKwh || 0);

    // Direct self-consumption depends on household load vs. solar yield, boosted by battery storage
    const orientationBonus = orientation === 'ost_west' ? 0.07 : 0;
    const directShare = Math.min(
      0.86,
      Math.max(0.32, 0.35 + (safeConsumption / Math.max(grossYieldKwh * 4.5, 1)) * 0.45 + orientationBonus)
    );

    const effectiveShare =
      batteryKwh === 0
        ? directShare
        : batteryKwh === 5
          ? Math.min(0.9, Math.max(directShare, 0.83))
          : Math.min(0.95, Math.max(directShare, 0.9));

    // Account for ~7% round-trip storage loss on the battery-shifted share
    const storedFraction = Math.max(0, effectiveShare - directShare);
    const usableBeforeCap = Math.round(
      grossYieldKwh * (directShare + storedFraction * 0.93)
    );
    const usableKwh = Math.min(safeConsumption, usableBeforeCap);
    const effectiveSelfSharePct =
      grossYieldKwh > 0 ? Math.min(100, Math.round((usableKwh / grossYieldKwh) * 100)) : 0;
    const coveragePct =
      safeConsumption > 0 ? Math.min(100, Math.round((usableKwh / safeConsumption) * 100)) : 0;

    const annualSavingsEur = Math.round(usableKwh * electricityPrice);

    const baseSetCost =
      moduleWp <= 485 ? 249 : moduleWp <= 970 ? 349 : moduleWp <= 1455 ? 479 : 599;
    const batteryCost = batteryKwh === 5 ? 1150 : batteryKwh === 10 ? 1990 : 0;
    const estSetCost = baseSetCost + batteryCost;

    const paybackYears = annualSavingsEur > 0 ? (estSetCost / annualSavingsEur).toFixed(1) : '–';
    const co2SavedKg = Math.round(grossYieldKwh * 0.38);

    const monthlyKwh = MONTH_WEIGHTS.map((m) => ({
      label: m.label,
      kwh: Math.round(grossYieldKwh * m.share),
    }));

    const maxMonthKwh = Math.max(...monthlyKwh.map((m) => m.kwh), 1);

    return {
      grossYieldKwh,
      usableKwh,
      effectiveSelfSharePct,
      coveragePct,
      annualSavingsEur,
      estSetCost,
      paybackYears,
      co2SavedKg,
      monthlyKwh,
      maxMonthKwh,
    };
  }, [moduleWp, orientation, tilt, shading, batteryKwh, annualConsumptionKwh, electricityPrice]);

  const rankedSets = useMemo(() => {
    return [...SOLARHANDEL_SETS]
      .map((set) => {
        let score = 0;
        if (set.scenarios.location.includes(location)) score += 3;
        if (set.scenarios.housing.includes(housing)) score += 1;
        if (set.scenarios.priority.includes(priority)) score += 3;
        if (housing === 'miete' && priority === 'leichtgewicht' && set.weightPerModuleKg < 10) {
          score += 4;
        }
        return { ...set, matchScore: score };
      })
      .sort((a, b) => b.matchScore - a.matchScore);
  }, [location, housing, priority]);

  const topRecommendedSet = rankedSets[0];

  return (
    <section id="kaufberatung" className="py-16 lg:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-20">
        {/* Part 4A: Interactive Yield Calculator (PVGIS-Basis) */}
        <div className="space-y-8">
          <div className="max-w-3xl space-y-3">
            <div className="text-xs font-medium text-slate-500">
              04. Interaktive Tools &amp; Kaufberatung · Ertrags-Check &amp; Set-Berater
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Der Ertrags-Check: Wie viel Strom spart Ihr Balkonkraftwerk wirklich?
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Berechnen Sie auf Basis typischer deutscher Globalstrahlungsdaten (PVGIS-Methodik),
              wie viele Kilowattstunden pro Jahr entstehen, wie sich ein Speicher auswirkt und
              welchen Anteil Ihres Stromverbrauchs Sie selbst decken.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Controls */}
            <form
              onSubmit={(e) => e.preventDefault()}
              {...({
                toolname: 'calculate_balkonkraftwerk_yield',
                tooldescription:
                  'Berechnet Jahresertrag, Eigenverbrauch, Verbrauchsdeckung, Ersparnis und Amortisation eines Balkonkraftwerks (800 W Wechselrichter, 485–2000 Wp, optional 5/10 kWh Speicher).',
              } as Record<string, string>)}
              className="lg:col-span-5 bg-[#F8F9FA] border border-slate-200 rounded-xl p-6 space-y-5"
            >
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Calculator className="w-4 h-4 text-amber-700" aria-hidden="true" />
                <span>Anlagen-Parameter einstellen</span>
              </div>

              {/* Modulleistung in 485-W-Schritten oder 2000 Wp */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-slate-700">Modulleistung (485-W-Schritte)</span>
                  <span
                    className="font-semibold text-slate-900 tabular-nums whitespace-nowrap"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {moduleWp.toLocaleString('de-DE')} Wp · 800 W WR
                  </span>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
                  {MODULE_WP_OPTIONS.map((opt) => (
                    <button
                      key={opt.wp}
                      type="button"
                      onClick={() => setModuleWp(opt.wp)}
                      className={`py-2 px-1.5 text-center rounded-lg border tabular-nums transition-colors ${
                        moduleWp === opt.wp
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <span className="block text-xs font-semibold whitespace-nowrap">
                        {opt.label}
                      </span>
                      <span
                        className={`block text-[10px] whitespace-nowrap ${
                          moduleWp === opt.wp ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {opt.modules}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Ausrichtung */}
              <div className="space-y-2">
                <span className="text-xs font-medium text-slate-700 block">
                  Himmelsrichtung / Ausrichtung
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      { id: 'sued', label: 'Süd (optimal)' },
                      { id: 'so_sw', label: 'Süd-Ost / Süd-West' },
                      { id: 'ost_west', label: 'Ost / West kombiniert' },
                      { id: 'fassade', label: 'Fassade (90°)' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setOrientation(opt.id);
                        if (opt.id === 'fassade') setTilt(90);
                        else if (tilt === 90) setTilt(20);
                      }}
                      className={`py-2 px-3 text-xs font-medium rounded-lg border text-left transition-colors ${
                        orientation === opt.id
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Neigungswinkel mit 20° */}
              {orientation !== 'fassade' && (
                <div className="space-y-2">
                  <span className="text-xs font-medium text-slate-700 block">
                    Modulneigung
                  </span>
                  <div className="grid grid-cols-5 gap-1.5">
                    {[15, 20, 30, 45, 90].map((angle) => (
                      <button
                        key={angle}
                        type="button"
                        onClick={() => setTilt(angle)}
                        className={`py-2 px-1.5 text-xs font-medium rounded-lg border tabular-nums transition-colors ${
                          tilt === angle
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        {angle}°
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Verschattung */}
              <div className="space-y-2">
                <span className="text-xs font-medium text-slate-700 block">Verschattung</span>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: 'keine', label: 'Sonnig (frei)' },
                      { id: 'leicht', label: 'Leicht (Ränder)' },
                      { id: 'mittel', label: 'Teilverschattet' },
                    ] as const
                  ).map((sh) => (
                    <button
                      key={sh.id}
                      type="button"
                      onClick={() => setShading(sh.id)}
                      className={`py-2 px-2 text-xs font-medium rounded-lg border transition-colors ${
                        shading === sh.id
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {sh.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Batterieoption */}
              <div className="space-y-2">
                <span className="text-xs font-medium text-slate-700 block">
                  Batteriespeicher (optional)
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: 0, label: 'Ohne Speicher' },
                      { id: 5, label: '5 kWh Speicher' },
                      { id: 10, label: '10 kWh Speicher' },
                    ] as const
                  ).map((bat) => (
                    <button
                      key={bat.id}
                      type="button"
                      onClick={() => setBatteryKwh(bat.id)}
                      className={`py-2 px-2 text-xs font-medium rounded-lg border tabular-nums transition-colors whitespace-nowrap ${
                        batteryKwh === bat.id
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {bat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Jährlicher Stromverbrauch & Strompreis */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <label className="space-y-1.5 block">
                  <span className="text-xs font-medium text-slate-700 block">
                    Ihr Stromverbrauch (kWh/Jahr)
                  </span>
                  <div className="relative">
                    <input
                      type="number"
                      min={400}
                      max={15000}
                      step={100}
                      value={annualConsumptionKwh}
                      onChange={(e) => {
                        const val = parseInt(e.target.value, 10);
                        setAnnualConsumptionKwh(Number.isNaN(val) ? 0 : Math.max(0, val));
                      }}
                      className="w-full pr-14 pl-3 py-2 text-sm bg-white border border-slate-300 rounded-lg tabular-nums focus:outline-none focus:border-amber-600"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 pointer-events-none">
                      kWh
                    </span>
                  </div>
                </label>

                <label className="space-y-1.5 block">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-slate-700">Strompreis</span>
                    <span
                      className="font-semibold text-slate-900 tabular-nums"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {electricityPrice.toFixed(2).replace('.', ',')} €/kWh
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0.25"
                    max="0.48"
                    step="0.01"
                    value={electricityPrice}
                    onChange={(e) => setElectricityPrice(parseFloat(e.target.value))}
                    className="w-full accent-amber-600 mt-2.5"
                  />
                </label>
              </div>
            </form>

            {/* Results & Monthly PVGIS Chart */}
            <div className="lg:col-span-7 bg-[#F8F9FA] border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-b border-slate-200 pb-6">
                <div className="space-y-1">
                  <div className="text-xs text-slate-500">Jahresertrag</div>
                  <div
                    className="text-2xl font-bold text-slate-900 tabular-nums"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {yieldCalc.grossYieldKwh} kWh
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-xs text-slate-500">Ersparnis / Jahr</div>
                  <div
                    className="text-2xl font-bold text-amber-700 tabular-nums"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    ~{yieldCalc.annualSavingsEur} €
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-xs text-slate-500">Verbrauchsdeckung</div>
                  <div
                    className="text-2xl font-bold text-slate-900 tabular-nums"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {yieldCalc.coveragePct} %
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-xs text-slate-500">Amortisation</div>
                  <div
                    className="text-2xl font-bold text-slate-900 tabular-nums"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {yieldCalc.paybackYears} Jahre
                  </div>
                </div>
              </div>

              {/* Monthly Yield Bar Chart */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                  <span className="font-semibold text-slate-900">
                    Geschätzte Monatsverteilung (kWh)
                  </span>
                  <span className="tabular-nums">
                    Eigenverbrauch: {yieldCalc.usableKwh} kWh ({yieldCalc.effectiveSelfSharePct} %) ·{' '}
                    {yieldCalc.co2SavedKg} kg CO₂ · Richtpreis ~{yieldCalc.estSetCost.toLocaleString('de-DE')} €
                  </span>
                </div>

                <div
                  className="grid grid-cols-12 gap-1.5 sm:gap-2 items-end h-40 pt-4"
                  aria-label="Monatlicher Solarertrag in Kilowattstunden"
                >
                  {yieldCalc.monthlyKwh.map((m) => {
                    const heightPct = Math.max(8, Math.round((m.kwh / yieldCalc.maxMonthKwh) * 100));
                    return (
                      <div key={m.label} className="flex flex-col items-center gap-1.5 h-full justify-end">
                        <span
                          className="text-[10px] text-slate-600 tabular-nums"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {m.kwh}
                        </span>
                        <div className="w-full bg-slate-200 rounded-t-sm h-24 flex items-end overflow-hidden">
                          <div
                            className="w-full bg-amber-600 rounded-t-sm transition-all duration-200"
                            style={{ height: `${heightPct}%` }}
                          />
                        </div>
                        <span className="text-[11px] font-medium text-slate-600">{m.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* PVGIS Instructions */}
              <div className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-slate-600 leading-relaxed">
                  <strong>Profi-Tipp für Ihren exakten Wohnort:</strong> Im kostenlosen EU-Tool{' '}
                  <em>PVGIS</em> wählen Sie auf der Karte Ihren genauen Standort, stellen unter
                  „Installierte PV-Leistung“ z. B. <code className="font-mono">0.88</code> kWp und
                  Ihre Dachneigung ein – schon erhalten Sie eine wetterdatenbasierte
                  Standortprognose.
                </p>
                <a
                  href="https://re.jrc.ec.europa.eu/pvg_tools/de/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-800 hover:text-amber-700 whitespace-nowrap shrink-0 underline underline-offset-4"
                >
                  <span>EU-PVGIS öffnen</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Part 4B: Entscheidungsmatrix & Kaufberatung für Solarhandel24 */}
        <div className="space-y-8 pt-6 border-t border-slate-200">
          <div className="max-w-3xl space-y-3">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Entscheidungsmatrix: Welches Komplettset passt zu Ihrem Zuhause?
            </h3>
            <p className="text-base text-slate-600 leading-relaxed">
              Ein Balkon mit strengem Gewichtslimit braucht andere Hardware als ein sonniges
              Garagendach. Wählen Sie Ihre Situation und finden Sie direkt das passende Komplettset
              bei unserem Partnershop Solarhandel24.
            </p>
          </div>

          {/* Interactive 3-Filter Matrix */}
          <div className="bg-[#F8F9FA] border border-slate-200 rounded-xl p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-700 block">1. Wo wird montiert?</span>
              <div className="grid grid-cols-2 gap-1.5">
                {(
                  [
                    { id: 'balkon', label: 'Balkongeländer' },
                    { id: 'flachdach', label: 'Flachdach / Garage' },
                    { id: 'garten', label: 'Garten / Terrasse' },
                    { id: 'fassade', label: 'Hausfassade' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLocation(item.id)}
                    className={`py-2 px-3 text-xs font-medium rounded-lg border text-left transition-colors ${
                      location === item.id
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-700 block">2. Wohnsituation?</span>
              <div className="grid grid-cols-2 gap-1.5">
                {(
                  [
                    { id: 'miete', label: 'Mietwohnung' },
                    { id: 'eigentum', label: 'Eigentum / Haus' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setHousing(item.id)}
                    className={`py-2 px-3 text-xs font-medium rounded-lg border text-left transition-colors ${
                      housing === item.id
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-700 block">
                3. Ihre wichtigste Priorität?
              </span>
              <div className="grid grid-cols-1 gap-1.5">
                {(
                  [
                    { id: 'leichtgewicht', label: 'Geringes Gewicht (kein Bohren, Alt-Geländer)' },
                    { id: 'maximalertrag', label: 'Maximaler Ertrag & 30 J. Haltbarkeit' },
                    { id: 'budget', label: 'Bestes Preis-Leistungs-Verhältnis' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPriority(item.id)}
                    className={`py-2 px-3 text-xs font-medium rounded-lg border text-left transition-colors ${
                      priority === item.id
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Ranked Recommendations Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {rankedSets.map((set) => {
              const isBestMatch = set.id === topRecommendedSet.id;
              return (
                <article
                  key={set.id}
                  className={`rounded-xl p-6 sm:p-7 flex flex-col justify-between space-y-6 border transition-colors ${
                    isBestMatch
                      ? 'bg-amber-50/40 border-amber-500'
                      : 'bg-[#F8F9FA] border-slate-200'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-amber-800">
                        {isBestMatch ? 'Passende Empfehlung für Ihre Auswahl' : 'Alternative Option'}
                      </span>
                      <span
                        className="font-semibold text-slate-900 tabular-nums"
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        {set.priceRangeEur}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-xl font-bold text-slate-900">{set.name}</h4>
                      <p className="text-sm text-slate-600 mt-1">{set.subtitle}</p>
                    </div>

                    <dl className="grid grid-cols-2 gap-3 py-3 border-y border-slate-200 text-xs">
                      <div>
                        <dt className="text-slate-500">Modultyp</dt>
                        <dd className="font-medium text-slate-900 mt-0.5">{set.moduleType}</dd>
                      </div>
                      <div>
                        <dt className="text-slate-500">Gewicht je Modul</dt>
                        <dd
                          className="font-medium text-slate-900 mt-0.5 tabular-nums"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          ca. {set.weightPerModuleKg} kg
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-500">Halterung</dt>
                        <dd className="font-medium text-slate-900 mt-0.5">{set.mountingIncluded}</dd>
                      </div>
                      <div>
                        <dt className="text-slate-500">Typischer Ertrag</dt>
                        <dd
                          className="font-medium text-slate-900 mt-0.5 tabular-nums"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {set.estimatedAnnualKwh}
                        </dd>
                      </div>
                    </dl>

                    <ul className="space-y-1.5">
                      {set.idealFor.map((point) => (
                        <li key={point} className="flex items-start gap-2 text-sm text-slate-700">
                          <Check
                            className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={set.affiliateUrl}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2 w-full py-3 px-4 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                      isBestMatch
                        ? 'bg-amber-600 hover:bg-amber-700 text-white'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    <span>{set.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </article>
              );
            })}
          </div>

          {/* Final Conversion Callout */}
          <div className="bg-slate-900 text-white rounded-xl p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h4 className="text-2xl font-bold text-white">
                Bereit für Ihr eigenes Balkonkraftwerk?
              </h4>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Bei unserem Partner Solarhandel24 erhalten Sie vorkonfigurierte Komplettsets
                inklusive 800-Watt-Wechselrichter, passender Halterung und 0 % Mehrwertsteuer –
                direkt startklar für Ihre Steckdose.
              </p>
            </div>
            <a
              href={SOLARHANDEL24_BASE_URL}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-900 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>Alle Komplettsets bei Solarhandel24</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
