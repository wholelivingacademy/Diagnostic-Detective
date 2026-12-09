import React, { useState } from 'react';
import { Eye, Layers, MapPin } from 'lucide-react';
import { AnatomyStructure } from '../../types/game';

interface AnatomyDiagramProps {
  diagramType: 'cardiopulmonary' | 'abdominal' | 'endocrine';
  structures: AnatomyStructure[];
  selectedStructureId: string;
  inspectedIds: string[];
  onSelectStructure: (id: string) => void;
}

type AppendixVariant = 'retrocecal' | 'pelvic' | 'subcecal' | 'preileal';

export const AnatomyDiagram: React.FC<AnatomyDiagramProps> = ({
  diagramType,
  structures,
  selectedStructureId,
  inspectedIds,
  onSelectStructure,
}) => {
  const [showQuadrants, setShowQuadrants] = useState(true);
  const [appendixVariant, setAppendixVariant] = useState<AppendixVariant>('retrocecal');
  const [endocrineZoom, setEndocrineZoom] = useState<'gross' | 'islet'>('gross');

  const selected = structures.find((s) => s.id === selectedStructureId) ?? structures[0];

  const isSelected = (id: string) => selected?.id === id;

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
      {/* Interactive SVG Canvas */}
      <div className="lg:col-span-7 rounded-xl border border-slate-800 bg-[#0B1526] p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
          <div>
            <p className="text-xs font-mono-tabular tracking-wider text-teal-300">
              SCHEMATIC EDUCATIONAL DIAGRAM · NOT FOR CLINICAL DIAGNOSIS
            </p>
            <h3 className="mt-0.5 text-base font-semibold text-slate-100">
              {diagramType === 'cardiopulmonary' && 'Thoracic Gas Exchange, Circulation & Marrow'}
              {diagramType === 'abdominal' && 'Abdominal Quadrants, Cecum & Vermiform Appendix'}
              {diagramType === 'endocrine' && 'Pancreas, Islets of Langerhans & Renal Nephron'}
            </h3>
          </div>

          {diagramType === 'abdominal' && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowQuadrants((v) => !v)}
                className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  showQuadrants
                    ? 'border-teal-500/50 bg-teal-500/15 text-teal-200'
                    : 'border-slate-700 bg-slate-900 text-slate-300'
                }`}
              >
                <Layers className="mr-1 inline h-3.5 w-3.5" aria-hidden="true" />
                {showQuadrants ? 'Quadrants: On' : 'Quadrants: Off'}
              </button>
            </div>
          )}

          {diagramType === 'endocrine' && (
            <div className="flex items-center gap-1 rounded-lg bg-slate-900 p-1 border border-slate-800">
              <button
                type="button"
                onClick={() => setEndocrineZoom('gross')}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  endocrineZoom === 'gross'
                    ? 'bg-teal-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Gross Organ View
              </button>
              <button
                type="button"
                onClick={() => setEndocrineZoom('islet')}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  endocrineZoom === 'islet'
                    ? 'bg-teal-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Islet &amp; Nephron Zoom
              </button>
            </div>
          )}
        </div>

        {/* Diagram Controls for Appendix Positions */}
        {diagramType === 'abdominal' && (
          <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-400">Appendix Position Variant:</span>
            {(
              [
                ['retrocecal', 'Retrocecal (~65%)'],
                ['pelvic', 'Pelvic (~30%)'],
                ['subcecal', 'Subcecal'],
                ['preileal', 'Pre-ileal'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setAppendixVariant(key)}
                className={`rounded-md border px-2.5 py-1 font-medium transition-colors ${
                  appendixVariant === key
                    ? 'border-amber-400/60 bg-amber-500/15 text-amber-200'
                    : 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-slate-600'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}

        <div className="relative overflow-hidden rounded-lg border border-slate-800/90 bg-[#08101E] p-2">
          {diagramType === 'cardiopulmonary' && (
            <svg
              viewBox="0 0 640 420"
              className="h-auto w-full"
              role="img"
              aria-label="Schematic anatomical diagram of pulmonary alveoli, heart chambers, systemic muscle capillaries, and red bone marrow"
            >
              {/* Directional Compass */}
              <g className="text-[10px] fill-slate-400 font-mono">
                <text x="20" y="22">SUPERIOR (CRANIAL)</text>
                <text x="20" y="405">INFERIOR (CAUDAL)</text>
                <text x="530" y="22">PATIENT LEFT</text>
              </g>

              {/* Thoracic outline */}
              <path
                d="M170,60 Q320,38 470,60 L490,235 Q320,255 150,235 Z"
                fill="#0F1C30"
                stroke="#25364F"
                strokeWidth="2"
              />

              {/* Trachea */}
              <rect x="308" y="42" width="24" height="58" rx="6" fill="#1E3A5F" stroke="#38BDF8" strokeWidth="1.5" />
              <path d="M320,100 L245,132 M320,100 L395,132" stroke="#38BDF8" strokeWidth="6" strokeLinecap="round" />

              {/* Left & Right Lungs / Alveoli */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Inspect Pulmonary Alveoli"
                onClick={() => onSelectStructure('alveoli')}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectStructure('alveoli')}
                className="cursor-pointer"
              >
                <path
                  d="M278,86 C210,82 178,136 184,210 C188,225 256,225 276,204 Z"
                  fill={isSelected('alveoli') ? '#0D9488' : '#16324A'}
                  fillOpacity={isSelected('alveoli') ? 0.55 : 0.7}
                  stroke={isSelected('alveoli') ? '#2DD4BF' : '#38BDF8'}
                  strokeWidth={isSelected('alveoli') ? 3 : 1.5}
                />
                <path
                  d="M362,86 C430,82 462,136 456,210 C452,225 384,225 364,204 Z"
                  fill={isSelected('alveoli') ? '#0D9488' : '#16324A'}
                  fillOpacity={isSelected('alveoli') ? 0.55 : 0.7}
                  stroke={isSelected('alveoli') ? '#2DD4BF' : '#38BDF8'}
                  strokeWidth={isSelected('alveoli') ? 3 : 1.5}
                />
                {/* Alveolar grape clusters schematic */}
                <circle cx="222" cy="145" r="9" fill="#38BDF8" fillOpacity="0.45" />
                <circle cx="238" cy="153" r="9" fill="#38BDF8" fillOpacity="0.45" />
                <circle cx="226" cy="165" r="9" fill="#38BDF8" fillOpacity="0.45" />
                <circle cx="416" cy="145" r="9" fill="#38BDF8" fillOpacity="0.45" />
                <circle cx="402" cy="155" r="9" fill="#38BDF8" fillOpacity="0.45" />
                <text x="178" y="74" className="fill-sky-200 text-[11px] font-semibold">Pulmonary Alveoli</text>
              </g>

              {/* Left Heart Chambers */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Inspect Left Atrium and Left Ventricle"
                onClick={() => onSelectStructure('left-heart')}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectStructure('left-heart')}
                className="cursor-pointer"
              >
                <path
                  d="M286,148 C286,128 346,126 356,158 C365,186 346,216 322,224 C296,216 282,185 286,148 Z"
                  fill={isSelected('left-heart') ? '#B45309' : '#7F1D1D'}
                  fillOpacity={isSelected('left-heart') ? 0.85 : 0.75}
                  stroke={isSelected('left-heart') ? '#FBBF24' : '#F87171'}
                  strokeWidth={isSelected('left-heart') ? 3 : 1.8}
                />
                {/* Left ventricle highlight */}
                <path
                  d="M324,152 C345,152 356,178 342,206 C334,216 324,220 322,218 Z"
                  fill="#DC2626"
                  fillOpacity="0.55"
                />
                <text x="275" y="254" className="fill-amber-200 text-[11px] font-semibold">Left Heart (LA/LV)</text>
              </g>

              {/* Aorta & Systemic Arterial Flow Arrow */}
              <path
                d="M328,136 C328,108 355,108 355,134 L355,280 L235,316"
                fill="none"
                stroke="#EF4444"
                strokeWidth="4"
                strokeDasharray="6 4"
              />
              <path d="M355,280 L435,316" fill="none" stroke="#EF4444" strokeWidth="4" strokeDasharray="6 4" />

              {/* Systemic Muscle Capillary Bed */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Inspect Skeletal Muscle Capillary Bed"
                onClick={() => onSelectStructure('systemic-capillaries')}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectStructure('systemic-capillaries')}
                className="cursor-pointer"
              >
                <rect
                  x="105"
                  y="296"
                  width="210"
                  height="80"
                  rx="14"
                  fill={isSelected('systemic-capillaries') ? '#0D9488' : '#1E293B'}
                  fillOpacity={isSelected('systemic-capillaries') ? 0.45 : 0.9}
                  stroke={isSelected('systemic-capillaries') ? '#2DD4BF' : '#64748B'}
                  strokeWidth={isSelected('systemic-capillaries') ? 3 : 1.5}
                />
                {/* Capillary mesh */}
                <path d="M128,336 C160,316 250,316 290,336 M128,336 C160,356 250,356 290,336 M128,336 L290,336" stroke="#F87171" strokeWidth="2.2" fill="none" />
                <text x="122" y="366" className="fill-slate-100 text-[11px] font-semibold">Skeletal Muscle Capillaries</text>
              </g>

              {/* Red Bone Marrow (Pelvic / Femur / Sternum) */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Inspect Red Bone Marrow"
                onClick={() => onSelectStructure('bone-marrow')}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectStructure('bone-marrow')}
                className="cursor-pointer"
              >
                <path
                  d="M405,288 C425,274 470,274 485,292 C495,305 480,322 478,348 C476,370 492,385 470,392 C450,396 436,385 438,358 C440,330 400,316 405,288 Z"
                  fill={isSelected('bone-marrow') ? '#B45309' : '#451A2B'}
                  stroke={isSelected('bone-marrow') ? '#FBBF24' : '#FB7185'}
                  strokeWidth={isSelected('bone-marrow') ? 3 : 1.8}
                />
                <circle cx="445" cy="306" r="5" fill="#FB7185" />
                <circle cx="460" cy="322" r="4" fill="#FBBF24" />
                <circle cx="456" cy="350" r="5" fill="#FB7185" />
                <text x="394" y="268" className="fill-rose-200 text-[11px] font-semibold">Red Bone Marrow</text>
              </g>
            </svg>
          )}

          {diagramType === 'abdominal' && (
            <svg
              viewBox="0 0 640 420"
              className="h-auto w-full"
              role="img"
              aria-label="Schematic anatomical diagram of abdominal quadrants, small intestine, cecum, appendix, and parietal peritoneum"
            >
              {/* Torso contour */}
              <path
                d="M150,30 L490,30 L515,240 Q515,375 320,395 Q125,375 125,240 Z"
                fill="#0F1C30"
                stroke="#334155"
                strokeWidth="2"
              />

              {/* Parietal Peritoneum Outer Lining */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Inspect Parietal Peritoneum"
                onClick={() => onSelectStructure('peritoneum')}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectStructure('peritoneum')}
                className="cursor-pointer"
              >
                <path
                  d="M168,52 L472,52 L492,235 Q492,354 320,372 Q148,354 148,235 Z"
                  fill="none"
                  stroke={isSelected('peritoneum') ? '#2DD4BF' : '#64748B'}
                  strokeWidth={isSelected('peritoneum') ? 5 : 2.5}
                  strokeDasharray={isSelected('peritoneum') ? undefined : '5 3'}
                />
                <text x="165" y="72" className="fill-teal-300 text-[11px] font-semibold">Parietal Peritoneum (Lining)</text>
              </g>

              {/* Transverse & Descending & Ascending Colon */}
              <path
                d="M215,290 L210,145 Q210,115 245,115 L405,115 Q435,115 435,148 L435,295 Q435,342 360,348"
                fill="none"
                stroke="#475569"
                strokeWidth="30"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Small Intestine (Ileum) */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Inspect Small Intestine"
                onClick={() => onSelectStructure('small-intestine')}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectStructure('small-intestine')}
                className="cursor-pointer"
              >
                <path
                  d="M262,165 Q320,148 372,170 Q315,195 268,205 Q330,222 378,240 Q320,260 272,265 L228,275"
                  fill="none"
                  stroke={isSelected('small-intestine') ? '#FBBF24' : '#94A3B8'}
                  strokeWidth={isSelected('small-intestine') ? 16 : 13}
                  strokeLinecap="round"
                />
                <text x="275" y="156" className="fill-slate-100 text-[11px] font-semibold">Small Intestine (Ileum)</text>
              </g>

              {/* Cecum (Patient's Right = Viewer's Left!) */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Inspect Cecum"
                onClick={() => onSelectStructure('cecum')}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectStructure('cecum')}
                className="cursor-pointer"
              >
                <ellipse
                  cx="215"
                  cy="288"
                  rx="30"
                  ry="32"
                  fill={isSelected('cecum') ? '#0D9488' : '#334155'}
                  stroke={isSelected('cecum') ? '#2DD4BF' : '#CBD5E1'}
                  strokeWidth={isSelected('cecum') ? 3 : 2}
                />
                <text x="155" y="254" className="fill-slate-100 text-[11px] font-semibold">Cecum</text>
              </g>

              {/* Appendix with Interactive Position Variant */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Inspect Vermiform Appendix"
                onClick={() => onSelectStructure('appendix')}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectStructure('appendix')}
                className="cursor-pointer"
              >
                {appendixVariant === 'retrocecal' && (
                  <path
                    d="M202,306 C178,300 176,262 192,240"
                    fill="none"
                    stroke={isSelected('appendix') ? '#F59E0B' : '#F87171'}
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                )}
                {appendixVariant === 'pelvic' && (
                  <path
                    d="M214,316 C225,342 252,356 270,352"
                    fill="none"
                    stroke={isSelected('appendix') ? '#F59E0B' : '#F87171'}
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                )}
                {appendixVariant === 'subcecal' && (
                  <path
                    d="M210,318 C206,342 196,356 184,358"
                    fill="none"
                    stroke={isSelected('appendix') ? '#F59E0B' : '#F87171'}
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                )}
                {appendixVariant === 'preileal' && (
                  <path
                    d="M225,305 C246,292 256,274 268,266"
                    fill="none"
                    stroke={isSelected('appendix') ? '#F59E0B' : '#F87171'}
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                )}
                <text x="148" y="346" className="fill-amber-300 text-[11px] font-semibold">
                  Appendix ({appendixVariant})
                </text>
              </g>

              {/* Quadrant Grid Overlay (Anatomical Patient Right/Left) */}
              {showQuadrants && (
                <g>
                  <line x1="320" y1="36" x2="320" y2="388" stroke="#38BDF8" strokeOpacity="0.45" strokeDasharray="6 6" />
                  <line x1="135" y1="222" x2="505" y2="222" stroke="#38BDF8" strokeOpacity="0.45" strokeDasharray="6 6" />
                  <circle cx="320" cy="222" r="4" fill="#38BDF8" />
                  <text x="150" y="96" className="fill-sky-300 text-[11px] font-mono">RUQ (Patient Right)</text>
                  <text x="372" y="96" className="fill-sky-300 text-[11px] font-mono">LUQ (Patient Left)</text>
                  <text x="150" y="376" className="fill-amber-300 text-[11px] font-mono font-semibold">RLQ (McBurney Zone)</text>
                  <text x="372" y="376" className="fill-sky-300 text-[11px] font-mono">LLQ (Patient Left)</text>
                </g>
              )}
            </svg>
          )}

          {diagramType === 'endocrine' && (
            <svg
              viewBox="0 0 640 420"
              className="h-auto w-full"
              role="img"
              aria-label="Schematic anatomical diagram of the pancreas, pancreatic islets, insulin target muscle cells, and kidney nephron"
            >
              {endocrineZoom === 'gross' ? (
                <>
                  {/* Duodenal C-loop */}
                  <path
                    d="M235,88 C178,90 175,188 238,195"
                    fill="none"
                    stroke="#475569"
                    strokeWidth="26"
                    strokeLinecap="round"
                  />
                  <text x="128" y="145" className="fill-slate-400 text-[10px] font-mono">DUODENUM</text>

                  {/* Gross Pancreas */}
                  <g
                    role="button"
                    tabIndex={0}
                    aria-label="Inspect Pancreas"
                    onClick={() => onSelectStructure('pancreas-gross')}
                    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectStructure('pancreas-gross')}
                    className="cursor-pointer"
                  >
                    <path
                      d="M225,135 C225,105 268,108 310,110 C365,112 435,95 478,92 C495,92 498,118 475,126 C420,144 335,148 278,168 C242,178 225,162 225,135 Z"
                      fill={isSelected('pancreas-gross') ? '#D97706' : '#92400E'}
                      fillOpacity={0.85}
                      stroke={isSelected('pancreas-gross') ? '#FCD34D' : '#F59E0B'}
                      strokeWidth={isSelected('pancreas-gross') ? 3 : 1.8}
                    />
                    {/* Main Pancreatic Duct */}
                    <path d="M235,146 L468,110" stroke="#FDE68A" strokeWidth="2.5" strokeDasharray="4 3" />
                    <text x="275" y="92" className="fill-amber-200 text-[12px] font-semibold">
                      Pancreas (Head · Body · Tail)
                    </text>
                  </g>

                  {/* Magnified Islet Callout */}
                  <g
                    role="button"
                    tabIndex={0}
                    aria-label="Inspect Pancreatic Islets"
                    onClick={() => onSelectStructure('pancreatic-islets')}
                    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectStructure('pancreatic-islets')}
                    className="cursor-pointer"
                  >
                    <circle
                      cx="448"
                      cy="195"
                      r="44"
                      fill={isSelected('pancreatic-islets') ? '#0D9488' : '#132B45'}
                      stroke={isSelected('pancreatic-islets') ? '#2DD4BF' : '#38BDF8'}
                      strokeWidth={isSelected('pancreatic-islets') ? 3 : 1.8}
                    />
                    <circle cx="436" cy="186" r="8" fill="#38BDF8" />
                    <circle cx="458" cy="184" r="8" fill="#38BDF8" />
                    <circle cx="448" cy="206" r="8" fill="#38BDF8" />
                    <circle cx="466" cy="204" r="6" fill="#F59E0B" />
                    <text x="382" y="256" className="fill-teal-200 text-[11px] font-semibold">
                      Pancreatic Islets (β-cells)
                    </text>
                  </g>

                  {/* Systemic Target Tissues */}
                  <g
                    role="button"
                    tabIndex={0}
                    aria-label="Inspect Muscle, Adipose & Liver Cells"
                    onClick={() => onSelectStructure('insulin-target-tissues')}
                    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectStructure('insulin-target-tissues')}
                    className="cursor-pointer"
                  >
                    <rect
                      x="85"
                      y="282"
                      width="225"
                      height="92"
                      rx="14"
                      fill={isSelected('insulin-target-tissues') ? '#0D9488' : '#1E293B'}
                      fillOpacity={isSelected('insulin-target-tissues') ? 0.45 : 0.9}
                      stroke={isSelected('insulin-target-tissues') ? '#2DD4BF' : '#64748B'}
                      strokeWidth={isSelected('insulin-target-tissues') ? 3 : 1.5}
                    />
                    <text x="104" y="314" className="fill-slate-100 text-[12px] font-semibold">
                      Muscle, Liver &amp; Fat Cells
                    </text>
                    <text x="104" y="338" className="fill-slate-300 text-[11px]">
                      Insulin Receptor → GLUT4 Glucose Entry
                    </text>
                  </g>

                  {/* Kidney Nephron */}
                  <g
                    role="button"
                    tabIndex={0}
                    aria-label="Inspect Kidney Nephron"
                    onClick={() => onSelectStructure('renal-nephron')}
                    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectStructure('renal-nephron')}
                    className="cursor-pointer"
                  >
                    <path
                      d="M420,282 C382,282 375,375 425,378 C465,380 492,350 486,315 C482,290 452,282 420,282 Z"
                      fill={isSelected('renal-nephron') ? '#0D9488' : '#312E81'}
                      fillOpacity={0.65}
                      stroke={isSelected('renal-nephron') ? '#2DD4BF' : '#818CF8'}
                      strokeWidth={isSelected('renal-nephron') ? 3 : 1.8}
                    />
                    <text x="372" y="398" className="fill-indigo-200 text-[11px] font-semibold">
                      Kidney &amp; Proximal Tubule (~180 mg/dL threshold)
                    </text>
                  </g>
                </>
              ) : (
                <>
                  {/* Zoomed Microscopic View */}
                  <g
                    role="button"
                    tabIndex={0}
                    aria-label="Inspect Pancreatic Islet Microstructure"
                    onClick={() => onSelectStructure('pancreatic-islets')}
                    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectStructure('pancreatic-islets')}
                    className="cursor-pointer"
                  >
                    <rect
                      x="32"
                      y="38"
                      width="275"
                      height="335"
                      rx="16"
                      fill="#112036"
                      stroke={isSelected('pancreatic-islets') ? '#2DD4BF' : '#334155'}
                      strokeWidth={isSelected('pancreatic-islets') ? 3 : 1.5}
                    />
                    <text x="52" y="68" className="fill-teal-300 text-[12px] font-semibold">
                      Islet of Langerhans (Schematic)
                    </text>
                    <circle cx="135" cy="175" r="24" fill="#0284C7" stroke="#7DD3FC" strokeWidth="2" />
                    <text x="121" y="179" className="fill-white text-[11px] font-bold">β</text>
                    <circle cx="195" cy="215" r="24" fill="#0284C7" stroke="#7DD3FC" strokeWidth="2" />
                    <text x="181" y="219" className="fill-white text-[11px] font-bold">β</text>
                    <circle cx="195" cy="145" r="19" fill="#D97706" stroke="#FDE68A" strokeWidth="2" />
                    <text x="184" y="149" className="fill-white text-[11px] font-bold">α</text>
                    <path d="M55,272 L285,272" stroke="#EF4444" strokeWidth="10" strokeLinecap="round" />
                    <text x="55" y="305" className="fill-slate-300 text-[11px]">
                      Fenestrated capillary carries insulin to blood
                    </text>
                  </g>

                  <g
                    role="button"
                    tabIndex={0}
                    aria-label="Inspect Renal Proximal Tubule"
                    onClick={() => onSelectStructure('renal-nephron')}
                    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectStructure('renal-nephron')}
                    className="cursor-pointer"
                  >
                    <rect
                      x="332"
                      y="38"
                      width="275"
                      height="335"
                      rx="16"
                      fill="#112036"
                      stroke={isSelected('renal-nephron') ? '#2DD4BF' : '#334155'}
                      strokeWidth={isSelected('renal-nephron') ? 3 : 1.5}
                    />
                    <text x="352" y="68" className="fill-indigo-300 text-[12px] font-semibold">
                      Nephron Proximal Tubule
                    </text>
                    <path
                      d="M375,140 C425,95 450,185 500,145 L500,295"
                      fill="none"
                      stroke="#818CF8"
                      strokeWidth="22"
                      strokeLinecap="round"
                    />
                    <text x="358" y="330" className="fill-slate-300 text-[11px]">
                      SGLT transporters saturate &gt;180 mg/dL →
                    </text>
                    <text x="358" y="348" className="fill-amber-300 text-[11px]">
                      Osmotic water pull into urine
                    </text>
                  </g>
                </>
              )}
            </svg>
          )}
        </div>

        {/* Accessible Quick-Select Buttons Below Schematic */}
        <div className="mt-4 flex flex-wrap gap-2">
          {structures.map((st) => {
            const active = selected?.id === st.id;
            const seen = inspectedIds.includes(st.id);
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => onSelectStructure(st.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-teal-400 ${
                  active
                    ? 'border-teal-400 bg-teal-500/20 text-teal-100'
                    : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500 hover:text-white'
                }`}
              >
                <MapPin className="h-3.5 w-3.5 shrink-0 text-teal-400" aria-hidden="true" />
                <span>{st.name}</span>
                {seen && <span className="text-teal-400">· Reviewed</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Structure Clinical Inspector */}
      <div className="lg:col-span-5 rounded-xl border border-slate-800 bg-[#0F172A] p-5">
        <div className="flex items-center gap-2 text-xs text-teal-300">
          <Eye className="h-4 w-4" aria-hidden="true" />
          <span>Anatomical Structure Profile</span>
        </div>
        <h3 className="mt-1.5 text-xl font-semibold text-slate-50">{selected.name}</h3>
        <p className="mt-1 text-xs text-slate-400">
          {selected.directionOrRegion} · {selected.cavity}
        </p>

        <dl className="mt-5 space-y-3.5 text-sm">
          <div className="border-t border-slate-800 pt-3">
            <dt className="text-xs font-semibold text-slate-400">Tissue &amp; Histology</dt>
            <dd className="mt-1 text-slate-200">{selected.tissueType}</dd>
          </div>
          <div className="border-t border-slate-800 pt-3">
            <dt className="text-xs font-semibold text-slate-400">Blood Supply</dt>
            <dd className="mt-1 text-slate-200">{selected.bloodSupply}</dd>
          </div>
          <div className="border-t border-slate-800 pt-3">
            <dt className="text-xs font-semibold text-slate-400">Innervation</dt>
            <dd className="mt-1 text-slate-200">{selected.innervation}</dd>
          </div>
          <div className="border-t border-slate-800 pt-3">
            <dt className="text-xs font-semibold text-slate-400">Microscopic Architecture</dt>
            <dd className="mt-1 text-slate-200">{selected.microscopicFeature}</dd>
          </div>
          <div className="rounded-lg border border-amber-500/30 bg-amber-950/20 p-3.5">
            <dt className="text-xs font-semibold text-amber-300">Case Relevance</dt>
            <dd className="mt-1 leading-relaxed text-slate-100">{selected.caseRelevance}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
};
