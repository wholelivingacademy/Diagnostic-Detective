/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  ClipboardList,
  Compass,
  FolderOpen,
  Menu,
  Microscope,
  Presentation,
  Stethoscope,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { getCaseById } from './data/cases';
import { recalculateProgressMetrics } from './engine/logic';
import {
  CaseProgressState,
  ConclusionEvaluation,
  ConclusionSubmission,
  EvidenceClassification,
  InvestigationStage,
  NavArea,
  PlayerProgress,
  ScienceLevel,
} from './types/game';
import { audioEngine } from './utils/audio';
import { clearProgress, loadProgress, saveProgress } from './utils/storage';
import { AnatomyAtlasView } from './components/AnatomyAtlasView';
import { CaseFilesView } from './components/CaseFilesView';
import { EvidenceBoardView } from './components/EvidenceBoardView';
import { GrandRoundsView } from './components/GrandRoundsView';
import { InvestigationWorkspace } from './components/InvestigationWorkspace';
import { BiomedicalLabView, LabModuleId } from './components/labs/BiomedicalLabView';
import { MedicalLibraryView } from './components/MedicalLibraryView';
import { PortfolioView } from './components/PortfolioView';
import { TermInspectorModal } from './components/shared/TermInspectorModal';
import { TitleScreen } from './components/TitleScreen';

const NAV_ITEMS: { id: NavArea; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'case-files', label: 'Case Files', icon: FolderOpen },
  { id: 'hospital', label: 'Teaching Hospital', icon: Stethoscope },
  { id: 'anatomy-atlas', label: 'Anatomy Atlas', icon: Compass },
  { id: 'biomedical-lab', label: 'Biomedical Laboratory', icon: Microscope },
  { id: 'medical-library', label: 'Medical Library', icon: BookOpen },
  { id: 'evidence-board', label: 'Evidence Board', icon: ClipboardList },
  { id: 'grand-rounds', label: 'Grand Rounds', icon: Presentation },
  { id: 'portfolio', label: 'My Medical Portfolio', icon: Award },
];

export default function App() {
  const [progress, setProgress] = useState<PlayerProgress>(() => loadProgress());
  const [enteredHospital, setEnteredHospital] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('autostart') === '1';
  });
  const [activeNav, setActiveNav] = useState<NavArea>('hospital');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [inspectedModalTermId, setInspectedModalTermId] = useState<string | null>(null);
  const [selectedLabId, setSelectedLabId] = useState<LabModuleId | undefined>(undefined);

  useEffect(() => {
    document.body.dataset.state = enteredHospital ? 'playing' : 'title';
  }, [enteredHospital]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    audioEngine.setEnabled(progress.soundEnabled);
  }, [progress.soundEnabled]);

  const activeCase = getCaseById(progress.activeCaseId);
  const activeCaseProgress = progress.cases[activeCase.id];

  const hasSavedProgress =
    progress.xp > 0 ||
    Object.values(progress.cases).some((c) => c.highestStageReached > 1 || c.askedQuestionIds.length > 0);

  const updateCaseProgress = (
    caseId: string,
    updater: (prev: CaseProgressState) => CaseProgressState
  ) => {
    setProgress((prev) => {
      const currentCaseState = prev.cases[caseId];
      const nextCaseState = updater(currentCaseState);
      const nextProgress: PlayerProgress = {
        ...prev,
        cases: {
          ...prev.cases,
          [caseId]: nextCaseState,
        },
      };
      return recalculateProgressMetrics(nextProgress);
    });
  };

  const handleStartHospital = () => {
    setEnteredHospital(true);
    audioEngine.playTone('discover');
  };

  const handleSelectCase = (caseId: string) => {
    setProgress((prev) => ({
      ...prev,
      activeCaseId: caseId,
    }));
    setActiveNav('hospital');
    setMobileMenuOpen(false);
    audioEngine.playTone('click');
  };

  const handleInspectTerm = (termId: string) => {
    setInspectedModalTermId(termId);
    audioEngine.playTone('click');
    updateCaseProgress(activeCase.id, (c) => ({
      ...c,
      inspectedTermIds: c.inspectedTermIds.includes(termId)
        ? c.inspectedTermIds
        : [...c.inspectedTermIds, termId],
    }));
  };

  const handleRecordTermReview = (termId: string, mastered: boolean) => {
    const nextIntervalMs = mastered ? 1000 * 60 * 60 * 24 * 3 : 1000 * 60 * 10;
    setProgress((prev) =>
      recalculateProgressMetrics({
        ...prev,
        termReviewTimestamps: {
          ...prev.termReviewTimestamps,
          [termId]: Date.now() + nextIntervalMs,
        },
      })
    );
    audioEngine.playTone('discover');
  };

  const handleSubmitConclusion = (
    submission: ConclusionSubmission,
    evaluation: ConclusionEvaluation
  ) => {
    audioEngine.playTone(evaluation.passed ? 'success' : 'alert');
    updateCaseProgress(activeCase.id, (c) => ({
      ...c,
      lastSubmission: submission,
      lastEvaluation: evaluation,
      completed: c.completed || evaluation.passed,
      completedAt:
        c.completedAt ?? (evaluation.passed ? new Date().toLocaleDateString() : undefined),
      currentStage: evaluation.passed ? 9 : 8,
      highestStageReached: Math.max(
        c.highestStageReached,
        evaluation.passed ? 10 : 8
      ) as InvestigationStage,
    }));
  };

  const handleResetAll = () => {
    const fresh = clearProgress();
    setProgress(fresh);
    setActiveNav('case-files');
    audioEngine.playTone('click');
  };

  if (!enteredHospital) {
    return (
      <TitleScreen hasSavedProgress={hasSavedProgress} onStart={handleStartHospital} />
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#08111E] text-slate-100 lg:flex-row">
      {/* Mobile Top Bar (compact <=15% height) */}
      <header className="no-print sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-slate-800 bg-[#0B1424] px-4 py-3 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileMenuOpen((o) => !o)}
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 text-slate-200"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <span className="truncate text-sm font-bold text-slate-50">
          Diagnostic Detective
        </span>

        <button
          type="button"
          onClick={() =>
            setProgress((p) => ({ ...p, soundEnabled: !p.soundEnabled }))
          }
          aria-label={progress.soundEnabled ? 'Mute hospital audio' : 'Enable hospital audio'}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 text-slate-200"
        >
          {progress.soundEnabled ? (
            <Volume2 className="h-4 w-4 text-teal-400" />
          ) : (
            <VolumeX className="h-4 w-4 text-slate-400" />
          )}
        </button>
      </header>

      {/* Left Clinical Navigation Rail */}
      <aside
        className={`no-print fixed inset-y-0 left-0 z-40 w-64 shrink-0 flex-col justify-between border-r border-slate-800 bg-[#0B1424] p-4 transition-transform lg:static lg:flex lg:translate-x-0 ${
          mobileMenuOpen ? 'flex translate-x-0' : 'hidden'
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-4">
            <button
              type="button"
              onClick={() => setEnteredHospital(false)}
              className="text-left focus-visible:outline-2 focus-visible:outline-teal-400"
            >
              <span className="block text-base font-bold tracking-tight text-slate-50">
                Diagnostic Detective
              </span>
              <span className="block text-[11px] text-teal-300">
                Every symptom is a clue.
              </span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="rounded-lg p-1.5 text-slate-400 lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav aria-label="Hospital navigation" className="mt-4 space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveNav(item.id);
                    setMobileMenuOpen(false);
                    audioEngine.playTone('click');
                  }}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-teal-400 ${
                    isActive
                      ? 'bg-teal-600/20 text-teal-200 border border-teal-500/40'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-white border border-transparent'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Investigator Status & Audio */}
        <div className="mt-6 space-y-3 border-t border-slate-800 pt-4">
          <div className="rounded-lg border border-slate-800 bg-[#08101E] p-3 text-xs">
            <p className="text-slate-400">Active Case · {activeCase.number}</p>
            <p className="mt-0.5 font-semibold leading-snug text-slate-100">
              {activeCase.title}
            </p>
            <p className="mt-1.5 font-mono-tabular text-teal-300">{progress.xp} XP Earned</p>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="global-science-level" className="sr-only">
              Scientific explanation depth
            </label>
            <select
              id="global-science-level"
              value={progress.scienceLevel}
              onChange={(e) =>
                setProgress((p) => ({ ...p, scienceLevel: e.target.value as ScienceLevel }))
              }
              className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-[#08101E] px-2.5 py-2 text-xs text-slate-200"
            >
              <option value="foundation">Depth: Foundation</option>
              <option value="advanced">Depth: Advanced</option>
              <option value="premed">Depth: Pre-Med</option>
            </select>
            <button
              type="button"
              onClick={() =>
                setProgress((p) => ({ ...p, soundEnabled: !p.soundEnabled }))
              }
              aria-label={progress.soundEnabled ? 'Mute hospital audio' : 'Unmute hospital audio'}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-[#08101E] text-slate-300 hover:text-white"
            >
              {progress.soundEnabled ? (
                <Volume2 className="h-4 w-4 text-teal-400" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Clinical Workspace */}
      <main className="min-w-0 flex-1 px-4 py-6 sm:px-8 lg:py-8">
        <div className="mx-auto max-w-6xl">
          {activeNav === 'case-files' && (
            <CaseFilesView
              activeCaseId={activeCase.id}
              caseProgressMap={progress.cases}
              onSelectCase={handleSelectCase}
            />
          )}

          {activeNav === 'hospital' && (
            <InvestigationWorkspace
              activeCase={activeCase}
              caseProgress={activeCaseProgress}
              allCaseProgress={progress.cases}
              scienceLevel={progress.scienceLevel}
              investigatorName={progress.investigatorName}
              onChangeScienceLevel={(lvl) =>
                setProgress((p) => ({ ...p, scienceLevel: lvl }))
              }
              onSetStage={(nextStage) => {
                audioEngine.playTone('click');
                updateCaseProgress(activeCase.id, (c) => ({
                  ...c,
                  currentStage: nextStage,
                  highestStageReached: Math.max(
                    c.highestStageReached,
                    nextStage
                  ) as InvestigationStage,
                }));
              }}
              onAskQuestion={(qId) => {
                audioEngine.playTone('discover');
                updateCaseProgress(activeCase.id, (c) => ({
                  ...c,
                  askedQuestionIds: c.askedQuestionIds.includes(qId)
                    ? c.askedQuestionIds
                    : [...c.askedQuestionIds, qId],
                }));
              }}
              onInspectTerm={handleInspectTerm}
              onSolveWordBuilder={() => {
                audioEngine.playTone('success');
                updateCaseProgress(activeCase.id, (c) => ({
                  ...c,
                  wordBuilderSolved: true,
                }));
              }}
              onInspectStructure={(sId) => {
                audioEngine.playTone('click');
                updateCaseProgress(activeCase.id, (c) => ({
                  ...c,
                  inspectedStructureIds: c.inspectedStructureIds.includes(sId)
                    ? c.inspectedStructureIds
                    : [...c.inspectedStructureIds, sId],
                }));
              }}
              onSolveAnatomyChallenge={() => {
                audioEngine.playTone('success');
                updateCaseProgress(activeCase.id, (c) => ({
                  ...c,
                  anatomyChallengeSolved: true,
                }));
              }}
              onCompleteLesson={(lId) => {
                audioEngine.playTone('success');
                updateCaseProgress(activeCase.id, (c) => ({
                  ...c,
                  completedLessonIds: c.completedLessonIds.includes(lId)
                    ? c.completedLessonIds
                    : [...c.completedLessonIds, lId],
                }));
              }}
              onOrderLab={(labId) => {
                audioEngine.playTone('discover');
                updateCaseProgress(activeCase.id, (c) => ({
                  ...c,
                  orderedLabIds: c.orderedLabIds.includes(labId)
                    ? c.orderedLabIds
                    : [...c.orderedLabIds, labId],
                }));
              }}
              onAssignEvidence={(evidenceId, hypothesisId, classification) => {
                audioEngine.playTone('click');
                updateCaseProgress(activeCase.id, (c) => ({
                  ...c,
                  evidenceBoard: {
                    ...c.evidenceBoard,
                    [evidenceId]: { hypothesisId, classification },
                  },
                }));
              }}
              onRemoveEvidenceAssignment={(evidenceId) => {
                updateCaseProgress(activeCase.id, (c) => {
                  const nextBoard = { ...c.evidenceBoard };
                  delete nextBoard[evidenceId];
                  return { ...c, evidenceBoard: nextBoard };
                });
              }}
              onSubmitConclusion={handleSubmitConclusion}
              onOpenLabModule={(labId) => {
                setSelectedLabId(labId);
                setActiveNav('biomedical-lab');
              }}
              onOpenCaseFiles={() => setActiveNav('case-files')}
              onSwitchCase={handleSelectCase}
            />
          )}

          {activeNav === 'anatomy-atlas' && (
            <AnatomyAtlasView activeCaseId={activeCase.id} />
          )}

          {activeNav === 'biomedical-lab' && (
            <div className="space-y-6">
              <div className="border-b border-slate-800 pb-4">
                <p className="text-xs font-medium text-teal-300">
                  Interactive Bench &amp; Quantitative Simulations
                </p>
                <h1 className="mt-1 text-2xl font-bold text-slate-50 sm:text-3xl">
                  Biomedical Laboratory
                </h1>
                <p className="mt-1 text-sm text-slate-300">
                  Inspect microscopy specimens, assemble hemoglobin, simulate blood oxygen capacity, and explore cellular signaling.
                </p>
              </div>
              <BiomedicalLabView
                key={`${activeCase.id}-${selectedLabId ?? 'default'}`}
                initialLabId={selectedLabId}
                activeCaseId={activeCase.id}
              />
            </div>
          )}

          {activeNav === 'medical-library' && (
            <MedicalLibraryView
              activeCaseId={activeCase.id}
              termReviewTimestamps={progress.termReviewTimestamps}
              onInspectTerm={handleInspectTerm}
              onRecordTermReview={handleRecordTermReview}
            />
          )}

          {activeNav === 'evidence-board' && (
            <EvidenceBoardView
              activeCase={activeCase}
              caseProgress={activeCaseProgress}
              onAssignEvidence={(evidenceId, hypothesisId, classification) => {
                audioEngine.playTone('click');
                updateCaseProgress(activeCase.id, (c) => ({
                  ...c,
                  evidenceBoard: {
                    ...c.evidenceBoard,
                    [evidenceId]: { hypothesisId, classification },
                  },
                }));
              }}
              onRemoveEvidenceAssignment={(evidenceId) => {
                updateCaseProgress(activeCase.id, (c) => {
                  const nextBoard = { ...c.evidenceBoard };
                  delete nextBoard[evidenceId];
                  return { ...c, evidenceBoard: nextBoard };
                });
              }}
            />
          )}

          {activeNav === 'grand-rounds' && (
            <GrandRoundsView
              activeCase={activeCase}
              caseProgress={activeCaseProgress}
              caseProgressMap={progress.cases}
              onGoToStage8={() => {
                setActiveNav('hospital');
                updateCaseProgress(activeCase.id, (c) => ({
                  ...c,
                  currentStage: 8,
                  highestStageReached: Math.max(c.highestStageReached, 8) as InvestigationStage,
                }));
              }}
              onGoToMasteryReport={() => {
                setActiveNav('hospital');
                updateCaseProgress(activeCase.id, (c) => ({
                  ...c,
                  currentStage: 10,
                  highestStageReached: 10,
                }));
              }}
              onSelectCaseForRounds={(cid) => {
                setProgress((p) => ({ ...p, activeCaseId: cid }));
              }}
            />
          )}

          {activeNav === 'portfolio' && (
            <PortfolioView
              progress={progress}
              onUpdateName={(name) =>
                setProgress((p) => ({ ...p, investigatorName: name }))
              }
              onResetProgress={handleResetAll}
              onOpenCase={handleSelectCase}
            />
          )}
        </div>
      </main>

      <TermInspectorModal
        termId={inspectedModalTermId}
        activeCaseId={activeCase.id}
        onClose={() => setInspectedModalTermId(null)}
      />
    </div>
  );
}
