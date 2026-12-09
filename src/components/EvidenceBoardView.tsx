import React, { useState } from 'react';
import { Check, HelpCircle, MinusCircle, Pin, Trash2, XCircle } from 'lucide-react';
import {
  CaseDefinition,
  CaseProgressState,
  EvidenceClassification,
} from '../types/game';

interface EvidenceBoardViewProps {
  activeCase: CaseDefinition;
  caseProgress: CaseProgressState;
  onAssignEvidence: (
    evidenceId: string,
    hypothesisId: string,
    classification: EvidenceClassification
  ) => void;
  onRemoveEvidenceAssignment: (evidenceId: string) => void;
}

export const EvidenceBoardView: React.FC<EvidenceBoardViewProps> = ({
  activeCase,
  caseProgress,
  onAssignEvidence,
  onRemoveEvidenceAssignment,
}) => {
  const [selectedHypothesisId, setSelectedHypothesisId] = useState<string>(
    activeCase.hypotheses[0]?.id ?? ''
  );
  const [selectedClassification, setSelectedClassification] =
    useState<EvidenceClassification>('supporting');
  const [draggedEvidenceId, setDraggedEvidenceId] = useState<string | null>(null);

  // Unlock evidence items as player interviews & orders labs, plus always show baseline chief complaint clues
  const unlockedEvidenceIds = new Set<string>();
  activeCase.interviewQuestions.forEach((q) => {
    if (caseProgress.askedQuestionIds.includes(q.id) && q.unlockedEvidenceId) {
      unlockedEvidenceIds.add(q.unlockedEvidenceId);
    }
  });
  activeCase.labTests.forEach((l) => {
    if (caseProgress.orderedLabIds.includes(l.id) && l.unlockedEvidenceId) {
      unlockedEvidenceIds.add(l.unlockedEvidenceId);
    }
  });
  // Always make at least the first two symptom/observation items visible at briefing so board isn't empty
  activeCase.evidenceItems.slice(0, 2).forEach((ev) => unlockedEvidenceIds.add(ev.id));

  const collectedEvidence = activeCase.evidenceItems.filter((ev) =>
    unlockedEvidenceIds.has(ev.id)
  );
  const lockedCount = activeCase.evidenceItems.length - collectedEvidence.length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <p className="text-xs font-medium text-teal-300">
            Case {activeCase.number} · {activeCase.patient.name}
          </p>
          <h2 className="mt-1 text-2xl font-bold text-slate-50">
            Clinical Evidence Board
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-300">
            Organize collected interview statements, clinical signs, and laboratory results. Drag cards onto a hypothesis column—or select a target hypothesis and classification using click controls.
          </p>
        </div>

        <div className="text-xs text-slate-300">
          <span className="font-mono-tabular font-semibold text-teal-300">
            {collectedEvidence.length} / {activeCase.evidenceItems.length}
          </span>{' '}
          evidence cards discovered
          {lockedCount > 0 && (
            <span className="ml-2 text-slate-400">
              ({lockedCount} more unlocked via Interview &amp; Labs)
            </span>
          )}
        </div>
      </div>

      {/* Accessible Click Assignment Toolbar */}
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-800 bg-[#0F172A] p-4">
        <span className="text-xs font-semibold text-slate-300">Click Assignment Target:</span>
        <select
          aria-label="Target hypothesis for evidence assignment"
          value={selectedHypothesisId}
          onChange={(e) => setSelectedHypothesisId(e.target.value)}
          className="rounded-lg border border-slate-700 bg-[#08101E] px-3 py-2 text-xs font-medium text-slate-100"
        >
          {activeCase.hypotheses.map((h) => (
            <option key={h.id} value={h.id}>
              {h.name}
            </option>
          ))}
        </select>

        <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-[#08101E] p-1">
          {(
            [
              ['supporting', 'Supporting'],
              ['contradicting', 'Contradicting'],
              ['inconclusive', 'Inconclusive'],
            ] as const
          ).map(([cls, label]) => (
            <button
              key={cls}
              type="button"
              onClick={() => setSelectedClassification(cls)}
              className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                selectedClassification === cls
                  ? cls === 'supporting'
                    ? 'bg-emerald-600 text-white'
                    : cls === 'contradicting'
                      ? 'bg-rose-600 text-white'
                      : 'bg-amber-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Evidence Pool */}
        <div className="lg:col-span-5 space-y-3">
          <h3 className="text-sm font-semibold text-slate-200">
            Collected Evidence Cards ({collectedEvidence.length})
          </h3>
          {collectedEvidence.map((ev) => {
            const assignment = caseProgress.evidenceBoard[ev.id];
            const assignedHypothesis = activeCase.hypotheses.find(
              (h) => h.id === assignment?.hypothesisId
            );

            return (
              <div
                key={ev.id}
                draggable
                onDragStart={() => setDraggedEvidenceId(ev.id)}
                onDragEnd={() => setDraggedEvidenceId(null)}
                className="rounded-xl border border-slate-800 bg-[#0F172A] p-4 transition-colors hover:border-slate-700"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                  <span className="font-medium text-teal-300">{ev.source}</span>
                  {assignment && (
                    <span
                      className={`font-medium ${
                        assignment.classification === 'supporting'
                          ? 'text-emerald-300'
                          : assignment.classification === 'contradicting'
                            ? 'text-rose-300'
                            : 'text-amber-300'
                      }`}
                    >
                      {assignment.classification.toUpperCase()} · {assignedHypothesis?.name}
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-sm font-semibold text-slate-100">{ev.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">{ev.detail}</p>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onAssignEvidence(ev.id, selectedHypothesisId, selectedClassification)
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-teal-500/40 bg-teal-500/10 px-3 py-1.5 text-xs font-medium text-teal-200 hover:bg-teal-500/20"
                  >
                    <Pin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      Pin as {selectedClassification} to{' '}
                      {activeCase.hypotheses.find((h) => h.id === selectedHypothesisId)?.name}
                    </span>
                  </button>

                  {assignment && (
                    <button
                      type="button"
                      onClick={() => onRemoveEvidenceAssignment(ev.id)}
                      aria-label={`Remove ${ev.title} from hypothesis`}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs text-slate-300 hover:bg-slate-800"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Clear</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Hypothesis Columns & Comparison Matrix */}
        <div className="lg:col-span-7 space-y-5">
          <h3 className="text-sm font-semibold text-slate-200">
            Competing Explanations (Drop Zone &amp; Summary)
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            {activeCase.hypotheses.map((hyp) => {
              const pinnedIds = Object.entries(caseProgress.evidenceBoard)
                .filter(([, val]) => val.hypothesisId === hyp.id)
                .map(([id, val]) => ({
                  item: activeCase.evidenceItems.find((e) => e.id === id),
                  classification: val.classification,
                }))
                .filter((entry) => Boolean(entry.item));

              const supportCount = pinnedIds.filter((p) => p.classification === 'supporting').length;
              const contraCount = pinnedIds.filter((p) => p.classification === 'contradicting').length;

              return (
                <div
                  key={hyp.id}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => {
                    if (draggedEvidenceId) {
                      onAssignEvidence(draggedEvidenceId, hyp.id, selectedClassification);
                      setDraggedEvidenceId(null);
                    }
                  }}
                  className="rounded-xl border border-slate-800 bg-[#0B1424] p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-semibold text-slate-100">{hyp.name}</h4>
                    <span className="font-mono-tabular text-xs text-slate-400">
                      +{supportCount} / -{contraCount}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{hyp.summary}</p>

                  <div className="mt-3 space-y-2 border-t border-slate-800 pt-3">
                    {pinnedIds.length === 0 ? (
                      <p className="text-xs italic text-slate-500">
                        No evidence pinned yet. Drag a card here or use the Pin button.
                      </p>
                    ) : (
                      pinnedIds.map(({ item, classification }) => (
                        <div
                          key={item!.id}
                          className="flex items-start justify-between gap-2 rounded-lg border border-slate-800 bg-[#08101E] px-2.5 py-2 text-xs"
                        >
                          <div className="flex items-start gap-1.5">
                            {classification === 'supporting' && (
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
                            )}
                            {classification === 'contradicting' && (
                              <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400" aria-hidden="true" />
                            )}
                            {classification === 'inconclusive' && (
                              <HelpCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" aria-hidden="true" />
                            )}
                            <span className="text-slate-200">{item!.title}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveEvidenceAssignment(item!.id)}
                            aria-label={`Unpin ${item!.title}`}
                            className="text-slate-500 hover:text-slate-200"
                          >
                            <MinusCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Differential Comparison Table */}
          <div className="overflow-x-auto rounded-xl border border-slate-800 bg-[#0F172A] p-4">
            <h4 className="mb-3 text-sm font-semibold text-slate-100">
              Differential Comparison Matrix
            </h4>
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="py-2 pr-3 font-medium">Hypothesis</th>
                  <th className="py-2 px-3 font-mono-tabular font-medium">Supporting</th>
                  <th className="py-2 px-3 font-mono-tabular font-medium">Contradicting</th>
                  <th className="py-2 pl-3 font-mono-tabular font-medium">Inconclusive</th>
                </tr>
              </thead>
              <tbody>
                {activeCase.hypotheses.map((h) => {
                  const assigned = Object.values(caseProgress.evidenceBoard).filter(
                    (a) => a.hypothesisId === h.id
                  );
                  const s = assigned.filter((a) => a.classification === 'supporting').length;
                  const c = assigned.filter((a) => a.classification === 'contradicting').length;
                  const i = assigned.filter((a) => a.classification === 'inconclusive').length;
                  return (
                    <tr key={h.id} className="border-b border-slate-800/60 text-slate-200">
                      <td className="py-2.5 pr-3 font-medium">{h.name}</td>
                      <td className="py-2.5 px-3 font-mono-tabular text-emerald-300">{s}</td>
                      <td className="py-2.5 px-3 font-mono-tabular text-rose-300">{c}</td>
                      <td className="py-2.5 pl-3 font-mono-tabular text-amber-300">{i}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
