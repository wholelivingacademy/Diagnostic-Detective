import React, { useState } from 'react';
import { Compass } from 'lucide-react';
import { PLAYABLE_CASES } from '../data/cases';
import { AnatomyDiagram } from './anatomy/AnatomyDiagram';

interface AnatomyAtlasViewProps {
  activeCaseId: string;
}

export const AnatomyAtlasView: React.FC<AnatomyAtlasViewProps> = ({ activeCaseId }) => {
  const [selectedSystemCaseId, setSelectedSystemCaseId] = useState(activeCaseId);
  const currentCase =
    PLAYABLE_CASES.find((c) => c.id === selectedSystemCaseId) ?? PLAYABLE_CASES[0];

  const [selectedStructureId, setSelectedStructureId] = useState(
    currentCase.anatomyStructures[0].id
  );
  const [inspected, setInspected] = useState<string[]>([currentCase.anatomyStructures[0].id]);

  const handleSelectCaseSystem = (caseId: string) => {
    setSelectedSystemCaseId(caseId);
    const nextCase = PLAYABLE_CASES.find((c) => c.id === caseId) ?? PLAYABLE_CASES[0];
    setSelectedStructureId(nextCase.anatomyStructures[0].id);
  };

  const handleSelectStructure = (id: string) => {
    setSelectedStructureId(id);
    setInspected((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <p className="text-xs font-medium text-teal-300">Interactive Anatomical Reference</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-50 sm:text-3xl">Anatomy Atlas</h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-300">
            Inspect organs, body cavities, tissue types, blood supply, innervation, and microscopic architecture across clinical systems.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-lg border border-slate-800 bg-[#0F172A] p-1">
          {PLAYABLE_CASES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => handleSelectCaseSystem(c.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                selectedSystemCaseId === c.id
                  ? 'bg-teal-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {c.bodySystem}
            </button>
          ))}
        </div>
      </div>

      {/* Anatomical Directions & Body Planes Quick Reference */}
      <div className="grid gap-3 rounded-xl border border-slate-800 bg-[#0F172A] p-4 sm:grid-cols-4">
        <div className="flex items-start gap-2.5">
          <Compass className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
          <div className="text-xs">
            <p className="font-semibold text-slate-100">Superior / Inferior</p>
            <p className="text-slate-400">Toward the head (cranial) vs. toward the feet (caudal).</p>
          </div>
        </div>
        <div className="text-xs">
          <p className="font-semibold text-slate-100">Anterior / Posterior</p>
          <p className="text-slate-400">Front (ventral) vs. back (dorsal), e.g., retrocecal appendix.</p>
        </div>
        <div className="text-xs">
          <p className="font-semibold text-slate-100">Medial / Lateral</p>
          <p className="text-slate-400">Toward the midline vs. away from the midline.</p>
        </div>
        <div className="text-xs">
          <p className="font-semibold text-slate-100">Anatomical Right vs. Left</p>
          <p className="text-slate-400">Always defined from the patient’s own perspective, not the viewer’s.</p>
        </div>
      </div>

      <AnatomyDiagram
        diagramType={currentCase.anatomyDiagramType}
        structures={currentCase.anatomyStructures}
        selectedStructureId={selectedStructureId}
        inspectedIds={inspected}
        onSelectStructure={handleSelectStructure}
      />
    </div>
  );
};
