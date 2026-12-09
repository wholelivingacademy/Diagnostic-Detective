import React, { useState } from 'react';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Droplets,
  Flame,
  Microscope,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  calculateOsmoticWaterShift,
  calculateOxygenCarryingCapacity,
} from '../../engine/logic';

export type LabModuleId =
  | 'blood-cell-lab'
  | 'blood-comparison'
  | 'oxygen-journey'
  | 'hemoglobin-builder'
  | 'cellular-energy-lab'
  | 'o2-simulator'
  | 'inflammation-surgical-lab'
  | 'insulin-osmosis-lab';

interface BiomedicalLabViewProps {
  initialLabId?: LabModuleId;
  activeCaseId?: string;
}

const LAB_TABS: { id: LabModuleId; label: string; caseTag: string }[] = [
  { id: 'blood-cell-lab', label: 'Blood Cell Lab', caseTag: 'Case 001' },
  { id: 'blood-comparison', label: 'Blood Comparison', caseTag: 'Case 001' },
  { id: 'oxygen-journey', label: 'Oxygen Journey', caseTag: 'Case 001' },
  { id: 'hemoglobin-builder', label: 'Hemoglobin Builder', caseTag: 'Case 001' },
  { id: 'cellular-energy-lab', label: 'Cellular Energy', caseTag: 'Case 001' },
  { id: 'o2-simulator', label: 'O2 Transport Sim', caseTag: 'Case 001' },
  { id: 'inflammation-surgical-lab', label: 'Inflammation & Team', caseTag: 'Case 002' },
  { id: 'insulin-osmosis-lab', label: 'Insulin & Osmosis', caseTag: 'Case 003' },
];

export const BiomedicalLabView: React.FC<BiomedicalLabViewProps> = ({
  initialLabId,
  activeCaseId,
}) => {
  const defaultTab: LabModuleId =
    initialLabId ??
    (activeCaseId === 'case-002'
      ? 'inflammation-surgical-lab'
      : activeCaseId === 'case-003'
        ? 'insulin-osmosis-lab'
        : 'blood-cell-lab');

  const [activeTab, setActiveTab] = useState<LabModuleId>(defaultTab);

  // Blood cell lab state
  const [selectedCellType, setSelectedCellType] = useState<'erythrocyte' | 'leukocyte' | 'platelet'>('erythrocyte');
  const [quizTarget, setQuizTarget] = useState<'erythrocyte' | 'leukocyte' | 'platelet'>('erythrocyte');
  const [quizMessage, setQuizMessage] = useState<string>('');

  // Blood comparison state
  const [comparisonZoom, setComparisonZoom] = useState<'400x' | '1000x'>('400x');

  // Oxygen journey state
  const [o2Step, setO2Step] = useState(0);

  // Hemoglobin builder state
  const [hasAlpha, setHasAlpha] = useState(true);
  const [hasBeta, setHasBeta] = useState(true);
  const [hemeCount, setHemeCount] = useState(4);
  const [ironMode, setIronMode] = useState<'adequate' | 'deficient'>('adequate');

  // Cellular energy lab state
  const [o2Supply, setO2Supply] = useState<'adequate' | 'limited'>('adequate');

  // Oxygen transport simulator state (Case 001 defaults to Maya's 9.8 g/dL & 98%)
  const [simHb, setSimHb] = useState(9.8);
  const [simSpo2, setSimSpo2] = useState(98);

  // Case 002 Inflammation & Surgical team state
  const [inflammationStep, setInflammationStep] = useState(0);
  const [selectedRole, setSelectedRole] = useState('surgeon');

  // Case 003 Insulin & Osmosis state
  const [insulinState, setInsulinState] = useState<'normal' | 'autoimmune'>('autoimmune');
  const [simGlucose, setSimGlucose] = useState(342);

  const o2Model = calculateOxygenCarryingCapacity(simHb, simSpo2);
  const osmoticModel = calculateOsmoticWaterShift(simGlucose);

  const OXYGEN_STATIONS = [
    {
      name: '1. Alveoli (Air Sacs)',
      po2: 'PO2 ≈ 104 mmHg',
      summary: 'Inhaled oxygen reaches the respiratory membrane. Alveolar ventilation is normal in Maya.',
    },
    {
      name: '2. Pulmonary Capillaries',
      po2: 'O2 binds Fe²⁺ on Hemoglobin',
      summary: 'Oxygen diffuses across the 0.5 µm membrane. Available hemoglobin fills to 98% saturation.',
    },
    {
      name: '3. Pulmonary Veins → Left Heart',
      po2: 'Left Atrium & Left Ventricle',
      summary: 'Oxygenated blood enters the left ventricle. In anemia, heart rate increases to raise cardiac output.',
    },
    {
      name: '4. Systemic Arteries → Tissue Capillaries',
      po2: 'CaO2 depends on [Hb] × SpO2',
      summary: 'Because total hemoglobin is 9.8 g/dL instead of ~14 g/dL, each deciliter carries ~30% less oxygen.',
    },
    {
      name: '5. Active Muscle Mitochondria',
      po2: 'Electron Transport Chain',
      summary: 'Reduced O2 delivery limits oxidative phosphorylation during 800m sprints, causing early muscle fatigue.',
    },
  ];

  const INFLAMMATION_STEPS = [
    {
      title: '1. Luminal Obstruction',
      detail: 'A small fecalith or swollen lymphoid follicle blocks the narrow appendiceal opening into the cecum.',
    },
    {
      title: '2. Pressure & Venous Congestion',
      detail: 'Continued mucus secretion raises intraluminal pressure, compressing thin-walled veins and stretching visceral nerves (T10 periumbilical ache).',
    },
    {
      title: '3. Bacterial Growth & Immune Alarm',
      detail: 'Resident macrophages release cytokines (IL-1, IL-6, TNF-α), raising body temperature and triggering bone marrow neutrophil release (leukocytosis).',
    },
    {
      title: '4. Parietal Peritoneal Irritation',
      detail: 'Inflammation reaches the outer wall and contacts the RLQ parietal peritoneum, creating sharp localized somatic tenderness.',
    },
  ];

  const SURGICAL_TEAM = [
    {
      id: 'surgeon',
      role: 'General / Pediatric Surgeon',
      duty: 'Evaluates physical exam, imaging, and surgical necessity; performs safe operative or non-operative management and guides recovery.',
    },
    {
      id: 'anesthesiologist',
      role: 'Anesthesiologist',
      duty: 'Maintains pain control, airway safety, oxygenation, blood pressure, and fluid balance throughout perioperative care.',
    },
    {
      id: 'nurse',
      role: 'Perioperative & Scrub Nurses',
      duty: 'Verify safety checklists, maintain sterile fields, coordinate instruments, and monitor patient comfort before and after surgery.',
    },
    {
      id: 'radiologist',
      role: 'Diagnostic Radiologist',
      duty: 'Interprets graded-compression ultrasound or cross-sectional imaging to localize pathology while minimizing radiation exposure.',
    },
  ];

  const effectiveIronSites = ironMode === 'adequate' ? (hasAlpha && hasBeta ? hemeCount : Math.min(hemeCount, 2)) : Math.min(hemeCount, 1);

  return (
    <div className="space-y-6">
      {/* Module Switcher */}
      <div
        role="tablist"
        aria-label="Biomedical laboratory modules"
        className="grid gap-1.5 rounded-xl border border-slate-800 bg-[#0F172A] p-2 sm:grid-cols-2 lg:grid-cols-4"
      >
        {LAB_TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center justify-between whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium focus-visible:outline-2 focus-visible:outline-teal-400 ${
                active
                  ? 'bg-teal-600 text-white'
                  : 'bg-slate-900/60 text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <span>{tab.label}</span>
              <span className="ml-2 opacity-75">{tab.caseTag}</span>
            </button>
          );
        })}
      </div>

      {/* 1. Blood Cell Laboratory */}
      {activeTab === 'blood-cell-lab' && (
        <section className="grid gap-6 rounded-xl border border-slate-800 bg-[#0F172A] p-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="font-mono-tabular text-xs text-teal-300">
                  SCHEMATIC MICROSCOPY SPECIMEN · 1000× OIL IMMERSION
                </p>
                <h3 className="mt-1 text-lg font-semibold text-slate-50">
                  Blood Cell Identification Lab
                </h3>
              </div>
              <Microscope className="h-5 w-5 text-teal-400" aria-hidden="true" />
            </div>

            <div className="mt-4 rounded-xl border border-slate-800 bg-[#070E1A] p-4">
              <svg viewBox="0 0 500 280" className="h-auto w-full" role="img" aria-label="Schematic microscope field showing erythrocytes, a leukocyte, and platelets">
                <circle cx="250" cy="140" r="130" fill="#111C30" stroke="#334155" strokeWidth="3" />
                {/* Erythrocytes */}
                {[
                  [175, 115],
                  [220, 190],
                  [310, 100],
                  [335, 175],
                  [195, 155],
                ].map(([cx, cy], idx) => (
                  <g
                    key={idx}
                    role="button"
                    tabIndex={0}
                    aria-label="Select Erythrocyte"
                    onClick={() => {
                      setSelectedCellType('erythrocyte');
                      setQuizMessage(
                        quizTarget === 'erythrocyte'
                          ? 'Correct! Biconcave red discs lacking nuclei are erythrocytes (red blood cells).'
                          : 'That is an erythrocyte (red blood cell). Try finding the requested cell type.'
                      );
                    }}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={cx}
                      cy={cy}
                      r="20"
                      fill="#DC2626"
                      stroke={selectedCellType === 'erythrocyte' ? '#FDE68A' : '#991B1B'}
                      strokeWidth={selectedCellType === 'erythrocyte' ? 3 : 1.5}
                    />
                    <circle cx={cx} cy={cy} r="7" fill="#EF4444" fillOpacity="0.55" />
                  </g>
                ))}

                {/* Neutrophil Leukocyte */}
                <g
                  role="button"
                  tabIndex={0}
                  aria-label="Select Leukocyte"
                  onClick={() => {
                    setSelectedCellType('leukocyte');
                    setQuizMessage(
                      quizTarget === 'leukocyte'
                        ? 'Correct! The larger cell with a multi-lobed purple nucleus is a neutrophil leukocyte.'
                        : 'That is a leukocyte (white blood cell). Look for the target structure.'
                    );
                  }}
                  className="cursor-pointer"
                >
                  <circle
                    cx="268"
                    cy="142"
                    r="30"
                    fill="#E2E8F0"
                    fillOpacity="0.9"
                    stroke={selectedCellType === 'leukocyte' ? '#FBBF24' : '#818CF8'}
                    strokeWidth={selectedCellType === 'leukocyte' ? 3.5 : 2}
                  />
                  <path
                    d="M254,138 C254,126 266,126 266,136 C268,144 278,130 282,138 C286,146 274,158 265,154 C258,150 254,146 254,138 Z"
                    fill="#6D28D9"
                  />
                </g>

                {/* Platelets */}
                {[
                  [165, 195],
                  [305, 215],
                  [235, 84],
                ].map(([cx, cy], idx) => (
                  <g
                    key={idx}
                    role="button"
                    tabIndex={0}
                    aria-label="Select Platelet"
                    onClick={() => {
                      setSelectedCellType('platelet');
                      setQuizMessage(
                        quizTarget === 'platelet'
                          ? 'Correct! These tiny irregular cytoplasmic fragments are platelets (thrombocytes).'
                          : 'That is a platelet fragment. Keep scanning the slide!'
                      );
                    }}
                    className="cursor-pointer"
                  >
                    <polygon
                      points={`${cx},${cy - 6} ${cx + 7},${cy} ${cx + 2},${cy + 6} ${cx - 6},${cy + 3}`}
                      fill="#A78BFA"
                      stroke={selectedCellType === 'platelet' ? '#FDE68A' : '#DDD6FE'}
                      strokeWidth="1.5"
                    />
                  </g>
                ))}
              </svg>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-400">Identification Challenge — Click on the slide:</span>
              {(['erythrocyte', 'leukocyte', 'platelet'] as const).map((target) => (
                <button
                  key={target}
                  type="button"
                  onClick={() => {
                    setQuizTarget(target);
                    setQuizMessage(`Locate and click a ${target} on the microscope slide above.`);
                  }}
                  className={`rounded-md border px-3 py-1.5 text-xs font-medium capitalize ${
                    quizTarget === target
                      ? 'border-amber-400/60 bg-amber-500/15 text-amber-200'
                      : 'border-slate-700 bg-slate-900 text-slate-300'
                  }`}
                >
                  Find {target}
                </button>
              ))}
            </div>
            {quizMessage && (
              <p className="mt-2 text-sm text-teal-200" role="status">
                {quizMessage}
              </p>
            )}
          </div>

          <div className="lg:col-span-5 space-y-4">
            <h4 className="text-base font-semibold text-slate-100">Specimen Inspector</h4>
            <div className="flex gap-2">
              {(['erythrocyte', 'leukocyte', 'platelet'] as const).map((cell) => (
                <button
                  key={cell}
                  type="button"
                  onClick={() => setSelectedCellType(cell)}
                  className={`rounded-lg border px-3 py-2 text-xs font-medium capitalize ${
                    selectedCellType === cell
                      ? 'border-teal-400 bg-teal-500/15 text-teal-100'
                      : 'border-slate-700 bg-slate-900 text-slate-300'
                  }`}
                >
                  {cell}
                </button>
              ))}
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 text-sm leading-relaxed text-slate-200">
              {selectedCellType === 'erythrocyte' && (
                <>
                  <p className="font-semibold text-rose-300">Erythrocyte (Red Blood Cell)</p>
                  <p className="mt-2">
                    ~7.5 µm biconcave disc lacking a nucleus. Packed with hemoglobin to bind oxygen in pulmonary capillaries and deliver it to exercising tissues.
                  </p>
                </>
              )}
              {selectedCellType === 'leukocyte' && (
                <>
                  <p className="font-semibold text-indigo-300">Leukocyte (White Blood Cell — Neutrophil)</p>
                  <p className="mt-2">
                    Larger nucleated immune defender (~12–15 µm). Normal in Maya (Case 001: 6.5 × 10⁹/L) and elevated in Jordan (Case 002: 14.2 × 10⁹/L) due to acute appendiceal inflammation.
                  </p>
                </>
              )}
              {selectedCellType === 'platelet' && (
                <>
                  <p className="font-semibold text-purple-300">Platelet (Thrombocyte Fragment)</p>
                  <p className="mt-2">
                    2–3 µm membrane-bound fragments derived from bone marrow megakaryocytes; initiate hemostasis and clot formation at sites of vascular injury.
                  </p>
                </>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 2. Blood Comparison */}
      {activeTab === 'blood-comparison' && (
        <section className="rounded-xl border border-slate-800 bg-[#0F172A] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono-tabular text-xs text-teal-300">
                SCHEMATIC MORPHOLOGY COMPARISON · {comparisonZoom}
              </p>
              <h3 className="mt-1 text-lg font-semibold text-slate-50">
                Normocytic vs. Microcytic Hypochromic Erythrocytes
              </h3>
            </div>
            <div className="flex rounded-lg border border-slate-800 bg-slate-900 p-1">
              {(['400x', '1000x'] as const).map((z) => (
                <button
                  key={z}
                  type="button"
                  onClick={() => setComparisonZoom(z)}
                  className={`rounded-md px-3 py-1 text-xs font-medium ${
                    comparisonZoom === z ? 'bg-teal-600 text-white' : 'text-slate-300'
                  }`}
                >
                  {z}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-slate-800 bg-[#08101E] p-5">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-slate-100">Reference Normocytic Specimen</h4>
                <span className="font-mono-tabular text-xs text-emerald-300">MCV ~88 fL · Hb ~14 g/dL</span>
              </div>
              <svg viewBox="0 0 320 170" className="mt-3 h-auto w-full" role="img" aria-label="Normal size and hemoglobin-rich red blood cells">
                {[
                  [65, 65],
                  [135, 55],
                  [205, 72],
                  [265, 58],
                  [95, 122],
                  [170, 125],
                  [245, 120],
                ].map(([x, y], i) => (
                  <g key={i} transform={comparisonZoom === '1000x' ? `translate(${x},${y}) scale(1.18)` : `translate(${x},${y})`}>
                    <circle r="22" fill="#DC2626" stroke="#991B1B" strokeWidth="1.5" />
                    <circle r="7" fill="#FCA5A5" fillOpacity="0.35" />
                  </g>
                ))}
              </svg>
              <p className="mt-3 text-sm text-slate-300">
                Uniform ~7.5 µm diameter with rich hemoglobin coloration and small central pallor (approx. one-third of cell diameter).
              </p>
            </div>

            <div className="rounded-xl border border-amber-500/30 bg-[#08101E] p-5">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-amber-200">Maya’s Specimen (Simulated)</h4>
                <span className="font-mono-tabular text-xs text-amber-300">MCV 72 fL · Hb 9.8 g/dL</span>
              </div>
              <svg viewBox="0 0 320 170" className="mt-3 h-auto w-full" role="img" aria-label="Smaller paler microcytic hypochromic red blood cells">
                {[
                  [60, 62],
                  [125, 54],
                  [195, 72],
                  [258, 56],
                  [88, 120],
                  [162, 122],
                  [235, 118],
                ].map(([x, y], i) => (
                  <g key={i} transform={comparisonZoom === '1000x' ? `translate(${x},${y}) scale(1.18)` : `translate(${x},${y})`}>
                    <circle r="15" fill="#F87171" fillOpacity="0.72" stroke="#EF4444" strokeWidth="1.5" />
                    <circle r="9" fill="#FFF1F2" fillOpacity="0.78" />
                  </g>
                ))}
              </svg>
              <p className="mt-3 text-sm text-slate-300">
                Visibly smaller diameter (microcytic) with expanded pale centers (hypochromic) due to reduced intracellular hemoglobin.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 3. Oxygen Journey */}
      {activeTab === 'oxygen-journey' && (
        <section className="rounded-xl border border-slate-800 bg-[#0F172A] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono-tabular text-xs text-teal-300">INTERACTIVE PATHWAY TRACE</p>
              <h3 className="mt-1 text-lg font-semibold text-slate-50">
                The Oxygen Journey: Alveoli to Muscle Mitochondria
              </h3>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setO2Step((s) => Math.max(0, s - 1))}
                disabled={o2Step === 0}
                className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 disabled:opacity-40"
              >
                Previous Step
              </button>
              <button
                type="button"
                onClick={() => setO2Step((s) => (s + 1) % OXYGEN_STATIONS.length)}
                className="rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-teal-500"
              >
                Next Station
              </button>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-5">
            {OXYGEN_STATIONS.map((station, idx) => (
              <button
                key={station.name}
                type="button"
                onClick={() => setO2Step(idx)}
                className={`rounded-xl border p-3 text-left transition-colors ${
                  o2Step === idx
                    ? 'border-teal-400 bg-teal-500/15 text-slate-50'
                    : 'border-slate-800 bg-[#08101E] text-slate-300 hover:border-slate-600'
                }`}
              >
                <p className="text-xs font-semibold">{station.name}</p>
                <p className="mt-1 font-mono-tabular text-[11px] text-teal-300">{station.po2}</p>
              </button>
            ))}
          </div>

          <div className="mt-5 rounded-xl border border-slate-800 bg-[#08101E] p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
              <Activity className="h-4 w-4" aria-hidden="true" />
              <span>Active Station: {OXYGEN_STATIONS[o2Step].name}</span>
            </div>
            <p className="mt-2 text-base leading-relaxed text-slate-100">
              {OXYGEN_STATIONS[o2Step].summary}
            </p>
          </div>
        </section>
      )}

      {/* 4. Hemoglobin Builder */}
      {activeTab === 'hemoglobin-builder' && (
        <section className="grid gap-6 rounded-xl border border-slate-800 bg-[#0F172A] p-6 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-4">
            <p className="font-mono-tabular text-xs text-teal-300">MOLECULAR ASSEMBLY · SIMPLIFIED SCHEMATIC</p>
            <h3 className="text-lg font-semibold text-slate-50">Hemoglobin Tetramer Builder</h3>
            <p className="text-sm text-slate-300">
              Assemble adult hemoglobin (HbA) from two alpha chains, two beta chains, four heme rings, and ferrous iron (Fe²⁺).
            </p>

            <div className="space-y-3 pt-2">
              <label className="flex items-center gap-3 rounded-lg border border-slate-800 bg-[#08101E] p-3 text-sm">
                <input
                  type="checkbox"
                  checked={hasAlpha}
                  onChange={(e) => setHasAlpha(e.target.checked)}
                  className="h-4 w-4 accent-teal-500"
                />
                <span>2 Alpha (α) Globin Polypeptide Subunits</span>
              </label>
              <label className="flex items-center gap-3 rounded-lg border border-slate-800 bg-[#08101E] p-3 text-sm">
                <input
                  type="checkbox"
                  checked={hasBeta}
                  onChange={(e) => setHasBeta(e.target.checked)}
                  className="h-4 w-4 accent-teal-500"
                />
                <span>2 Beta (β) Globin Polypeptide Subunits</span>
              </label>

              <div className="rounded-lg border border-slate-800 bg-[#08101E] p-3">
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="heme-slider">Porphyrin Heme Rings Assembled</label>
                  <span className="font-mono-tabular text-teal-300">{hemeCount} / 4</span>
                </div>
                <input
                  id="heme-slider"
                  type="range"
                  min={0}
                  max={4}
                  value={hemeCount}
                  onChange={(e) => setHemeCount(Number(e.target.value))}
                  className="mt-2 w-full accent-teal-500"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setIronMode('adequate')}
                  className={`flex-1 rounded-lg border px-3 py-2 text-xs font-medium ${
                    ironMode === 'adequate'
                      ? 'border-teal-400 bg-teal-500/20 text-teal-100'
                      : 'border-slate-700 bg-slate-900 text-slate-300'
                  }`}
                >
                  Adequate Fe²⁺ Stores
                </button>
                <button
                  type="button"
                  onClick={() => setIronMode('deficient')}
                  className={`flex-1 rounded-lg border px-3 py-2 text-xs font-medium ${
                    ironMode === 'deficient'
                      ? 'border-amber-400 bg-amber-500/20 text-amber-100'
                      : 'border-slate-700 bg-slate-900 text-slate-300'
                  }`}
                >
                  Iron-Deficient (Ferritin 5 ng/mL)
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col items-center justify-center rounded-xl border border-slate-800 bg-[#08101E] p-5">
            <svg viewBox="0 0 280 220" className="h-48 w-auto" role="img" aria-label="Schematic hemoglobin tetramer with four heme binding sites">
              {/* Alpha 1 & 2 */}
              {hasAlpha && (
                <>
                  <circle cx="95" cy="70" r="38" fill="#0F766E" fillOpacity="0.55" stroke="#2DD4BF" strokeWidth="2" />
                  <circle cx="185" cy="150" r="38" fill="#0F766E" fillOpacity="0.55" stroke="#2DD4BF" strokeWidth="2" />
                </>
              )}
              {/* Beta 1 & 2 */}
              {hasBeta && (
                <>
                  <circle cx="185" cy="70" r="38" fill="#1D4ED8" fillOpacity="0.45" stroke="#60A5FA" strokeWidth="2" />
                  <circle cx="95" cy="150" r="38" fill="#1D4ED8" fillOpacity="0.45" stroke="#60A5FA" strokeWidth="2" />
                </>
              )}
              {/* 4 Heme pockets */}
              {[
                [95, 70],
                [185, 70],
                [95, 150],
                [185, 150],
              ].map(([x, y], idx) => {
                const hasRing = idx < hemeCount;
                const hasFe = idx < effectiveIronSites;
                return (
                  <g key={idx}>
                    {hasRing && (
                      <rect
                        x={x - 14}
                        y={y - 14}
                        width="28"
                        height="28"
                        rx="6"
                        fill={hasFe ? '#B45309' : '#334155'}
                        stroke={hasFe ? '#FBBF24' : '#64748B'}
                        strokeWidth="2"
                      />
                    )}
                    {hasFe && (
                      <>
                        <circle cx={x} cy={y} r="6" fill="#F59E0B" />
                        <text x={x - 7} y={y + 22} className="fill-sky-300 text-[9px] font-mono">O2</text>
                      </>
                    )}
                  </g>
                );
              })}
            </svg>
            <div className="mt-3 text-center">
              <p className="font-mono-tabular text-lg font-semibold text-slate-100">
                Active O2 Binding Capacity: {effectiveIronSites} / 4 O2 molecules
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {ironMode === 'deficient'
                  ? 'Without sufficient Fe²⁺, heme rings cannot complete assembly—limiting total hemoglobin production in bone marrow.'
                  : 'Complete tetramer with 4 Fe²⁺ heme sites carries 4 O2 molecules cooperatively.'}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 5. Cellular Energy Lab */}
      {activeTab === 'cellular-energy-lab' && (
        <section className="rounded-xl border border-slate-800 bg-[#0F172A] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono-tabular text-xs text-teal-300">MITOCHONDRIAL BIOENERGETICS</p>
              <h3 className="mt-1 text-lg font-semibold text-slate-50">
                Cellular Energy Lab: Aerobic vs. Oxygen-Independent ATP Production
              </h3>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setO2Supply('adequate')}
                className={`rounded-lg border px-3 py-2 text-xs font-medium ${
                  o2Supply === 'adequate'
                    ? 'border-teal-400 bg-teal-500/20 text-teal-100'
                    : 'border-slate-700 bg-slate-900 text-slate-300'
                }`}
              >
                Adequate O2 Delivery
              </button>
              <button
                type="button"
                onClick={() => setO2Supply('limited')}
                className={`rounded-lg border px-3 py-2 text-xs font-medium ${
                  o2Supply === 'limited'
                    ? 'border-amber-400 bg-amber-500/20 text-amber-100'
                    : 'border-slate-700 bg-slate-900 text-slate-300'
                }`}
              >
                Reduced O2 Delivery (Maya Exertion)
              </button>
            </div>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-slate-800 bg-[#08101E] p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-teal-300">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Aerobic Oxidative Phosphorylation</span>
              </div>
              <p className="mt-2 font-mono-tabular text-3xl font-bold text-slate-50">
                {o2Supply === 'adequate' ? '~30–32 ATP' : 'Constrained'}
              </p>
              <p className="mt-2 text-sm text-slate-300">
                {o2Supply === 'adequate'
                  ? 'Oxygen serves as the terminal electron acceptor in mitochondrial Complex IV, powering sustained ATP generation per glucose.'
                  : 'Lower capillary oxygen delivery reduces electron transport turnover during high-intensity track intervals.'}
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#08101E] p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-amber-300">
                <Flame className="h-4 w-4" aria-hidden="true" />
                <span>Oxygen-Independent Pathway (Glycolysis)</span>
              </div>
              <p className="mt-2 font-mono-tabular text-3xl font-bold text-slate-50">
                2 ATP <span className="text-sm font-normal text-slate-400">/ glucose</span>
              </p>
              <p className="mt-2 text-sm text-slate-300">
                Cells retain oxygen-independent cytosolic glycolysis as a rapid backup. Relying heavily on it produces far less ATP per glucose and accelerates lactate &amp; proton buildup—manifesting as heavy legs and early fatigue.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 6. Oxygen Transport Simulator */}
      {activeTab === 'o2-simulator' && (
        <section className="grid gap-6 rounded-xl border border-slate-800 bg-[#0F172A] p-6 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-5">
            <div>
              <p className="font-mono-tabular text-xs text-teal-300">
                SIMPLIFIED EDUCATIONAL MODEL · CaO2 = (Hb × 1.34 × SpO2) + 0.3
              </p>
              <h3 className="mt-1 text-lg font-semibold text-slate-50">
                Oxygen Transport &amp; Saturation Simulator
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setSimHb(14.5);
                  setSimSpo2(98);
                }}
                className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-teal-400"
              >
                Preset: Typical Athlete (14.5 g/dL, 98%)
              </button>
              <button
                type="button"
                onClick={() => {
                  setSimHb(9.8);
                  setSimSpo2(98);
                }}
                className="rounded-lg border border-amber-500/40 bg-amber-500/15 px-3 py-1.5 text-xs font-medium text-amber-200 hover:bg-amber-500/25"
              >
                Preset: Maya’s Lab Profile (9.8 g/dL, 98%)
              </button>
            </div>

            <div className="rounded-lg border border-slate-800 bg-[#08101E] p-4">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="hb-slider" className="font-medium text-slate-200">
                  Hemoglobin Concentration [Hb]
                </label>
                <span className="font-mono-tabular text-base font-semibold text-amber-300">
                  {simHb.toFixed(1)} g/dL
                </span>
              </div>
              <input
                id="hb-slider"
                type="range"
                min={5}
                max={18}
                step={0.1}
                value={simHb}
                onChange={(e) => setSimHb(Number(e.target.value))}
                className="mt-2 w-full accent-amber-500"
              />
            </div>

            <div className="rounded-lg border border-slate-800 bg-[#08101E] p-4">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="spo2-slider" className="font-medium text-slate-200">
                  Oxygen Saturation (SpO2)
                </label>
                <span className="font-mono-tabular text-base font-semibold text-teal-300">
                  {simSpo2}%
                </span>
              </div>
              <input
                id="spo2-slider"
                type="range"
                min={70}
                max={100}
                step={1}
                value={simSpo2}
                onChange={(e) => setSimSpo2(Number(e.target.value))}
                className="mt-2 w-full accent-teal-500"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between rounded-xl border border-slate-800 bg-[#08101E] p-5">
            <div>
              <p className="text-xs font-semibold text-slate-400">
                CALCULATED TOTAL ARTERIAL OXYGEN CONTENT
              </p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-mono-tabular text-4xl font-bold text-slate-50">
                  {o2Model.totalO2Content}
                </span>
                <span className="font-mono-tabular text-sm text-slate-400">mL O2 / dL blood</span>
              </div>
              <p className="mt-1 font-mono-tabular text-xs text-teal-300">
                {o2Model.percentOfTypical}% of typical baseline (~19.3 mL O2/dL) · Dissolved plasma O2: {o2Model.dissolvedO2} mL/dL
              </p>

              {/* Visual Bar */}
              <div className="mt-5 h-5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className={`h-full transition-all ${
                    o2Model.percentOfTypical < 75 ? 'bg-amber-500' : 'bg-teal-500'
                  }`}
                  style={{ width: `${Math.min(100, o2Model.percentOfTypical)}%` }}
                />
              </div>
            </div>

            <div className="mt-5 rounded-lg border border-slate-800 bg-slate-900/70 p-4">
              <p className="text-sm leading-relaxed text-slate-200">{o2Model.clinicalSummary}</p>
            </div>
          </div>
        </section>
      )}

      {/* 7. Case 002 Inflammation & Surgical Team Lab */}
      {activeTab === 'inflammation-surgical-lab' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-xl border border-slate-800 bg-[#0F172A] p-6">
            <p className="font-mono-tabular text-xs text-teal-300">CASE 002 · PATHOPHYSIOLOGY</p>
            <h3 className="mt-1 text-lg font-semibold text-slate-50">
              Appendiceal Inflammation Cascade
            </h3>
            <div className="mt-4 space-y-2.5">
              {INFLAMMATION_STEPS.map((st, idx) => (
                <button
                  key={st.title}
                  type="button"
                  onClick={() => setInflammationStep(idx)}
                  className={`w-full rounded-lg border p-3.5 text-left transition-colors ${
                    inflammationStep === idx
                      ? 'border-amber-400/60 bg-amber-500/10 text-slate-50'
                      : 'border-slate-800 bg-[#08101E] text-slate-300 hover:border-slate-600'
                  }`}
                >
                  <p className="text-sm font-semibold">{st.title}</p>
                  {inflammationStep === idx && (
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-200">{st.detail}</p>
                  )}
                </button>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-slate-800 bg-[#0F172A] p-6">
            <div className="flex items-center gap-2 text-xs text-teal-300">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>MULTIDISCIPLINARY CARE &amp; PATIENT SAFETY</span>
            </div>
            <h3 className="mt-1 text-lg font-semibold text-slate-50">
              Surgical Care Team &amp; Responsibilities
            </h3>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {SURGICAL_TEAM.map((member) => (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => setSelectedRole(member.id)}
                  className={`rounded-lg border p-3 text-left text-xs font-medium transition-colors ${
                    selectedRole === member.id
                      ? 'border-teal-400 bg-teal-500/15 text-teal-100'
                      : 'border-slate-800 bg-[#08101E] text-slate-300'
                  }`}
                >
                  {member.role}
                </button>
              ))}
            </div>
            <div className="mt-4 rounded-xl border border-slate-800 bg-[#08101E] p-4">
              <p className="text-sm font-semibold text-slate-100">
                {SURGICAL_TEAM.find((r) => r.id === selectedRole)?.role}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {SURGICAL_TEAM.find((r) => r.id === selectedRole)?.duty}
              </p>
              <p className="mt-3 text-xs text-amber-300">
                Safety note: Suspected appendicitis always requires prompt professional medical evaluation.
              </p>
            </div>
          </section>
        </div>
      )}

      {/* 8. Case 003 Insulin Signaling & Osmotic Diuresis Lab */}
      {activeTab === 'insulin-osmosis-lab' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-xl border border-slate-800 bg-[#0F172A] p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-mono-tabular text-xs text-teal-300">CASE 003 · CELL SIGNALING</p>
                <h3 className="mt-1 text-lg font-semibold text-slate-50">
                  Insulin Receptor &amp; GLUT4 Model
                </h3>
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setInsulinState('normal')}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
                    insulinState === 'normal'
                      ? 'border-teal-400 bg-teal-500/20 text-teal-100'
                      : 'border-slate-700 bg-slate-900 text-slate-300'
                  }`}
                >
                  Normal Beta Cells
                </button>
                <button
                  type="button"
                  onClick={() => setInsulinState('autoimmune')}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
                    insulinState === 'autoimmune'
                      ? 'border-amber-400 bg-amber-500/20 text-amber-100'
                      : 'border-slate-700 bg-slate-900 text-slate-300'
                  }`}
                >
                  Beta-Cell Loss (Elias)
                </button>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-slate-800 bg-[#08101E] p-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-200">
                <span className="rounded border border-slate-700 px-2 py-1">
                  {insulinState === 'normal' ? 'Insulin Present' : 'Insulin Absent'}
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                <span className="rounded border border-slate-700 px-2 py-1">
                  {insulinState === 'normal' ? 'Receptor Activated' : 'Receptor Idle'}
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                <span
                  className={`rounded border px-2 py-1 ${
                    insulinState === 'normal'
                      ? 'border-teal-500/40 text-teal-200'
                      : 'border-amber-500/40 text-amber-200'
                  }`}
                >
                  {insulinState === 'normal'
                    ? 'GLUT4 Moves to Membrane → Glucose Enters Cell'
                    : 'GLUT4 Trapped Inside → Hyperglycemia & Starvation'}
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {insulinState === 'normal'
                  ? 'Insulin binds muscle and adipose receptors, triggering PI3K/Akt signaling to dock GLUT4 channels at the cell membrane so glucose enters for ATP and glycogen storage.'
                  : 'Positive islet autoantibodies reflect destruction of beta cells. Without insulin, glucose accumulates outside cells in the bloodstream while tissues burn fat and muscle reserves.'}
              </p>
            </div>
          </section>

          <section className="rounded-xl border border-slate-800 bg-[#0F172A] p-6">
            <div className="flex items-center gap-2 text-xs text-teal-300">
              <Droplets className="h-4 w-4" aria-hidden="true" />
              <span>SIMPLIFIED RENAL OSMOSIS MODEL</span>
            </div>
            <h3 className="mt-1 text-lg font-semibold text-slate-50">
              Blood Glucose &amp; Osmotic Water Loss
            </h3>

            <div className="mt-4 rounded-lg border border-slate-800 bg-[#08101E] p-4">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="glucose-slider">Plasma Glucose Concentration</label>
                <span className="font-mono-tabular text-base font-semibold text-amber-300">
                  {simGlucose} mg/dL
                </span>
              </div>
              <input
                id="glucose-slider"
                type="range"
                min={70}
                max={450}
                step={2}
                value={simGlucose}
                onChange={(e) => setSimGlucose(Number(e.target.value))}
                className="mt-2 w-full accent-amber-500"
              />
              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => setSimGlucose(95)}
                  className="rounded border border-slate-700 px-2.5 py-1 text-xs text-slate-300"
                >
                  Baseline (95 mg/dL)
                </button>
                <button
                  type="button"
                  onClick={() => setSimGlucose(342)}
                  className="rounded border border-amber-500/40 px-2.5 py-1 text-xs text-amber-200"
                >
                  Elias’s Lab (342 mg/dL)
                </button>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-slate-800 bg-[#08101E] p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-slate-100">{osmoticModel.osmoticLoadLevel}</span>
                <span className="font-mono-tabular text-xs text-teal-300">
                  Threshold Overflow: {osmoticModel.estimatedSpilloverMgDl} mg/dL
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {osmoticModel.explanation}
              </p>
            </div>
          </section>
        </div>
      )}

      <div className="flex items-center gap-2 text-xs text-slate-400">
        <CheckCircle2 className="h-4 w-4 text-teal-400" aria-hidden="true" />
        <span>
          All laboratory modules use simplified educational models and simulated data to teach clinical reasoning.
        </span>
      </div>
    </div>
  );
};
