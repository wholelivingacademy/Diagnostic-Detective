import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Download,
  ExternalLink,
  FlaskConical,
  HelpCircle,
  MessageSquare,
  Microscope,
  Printer,
  RotateCcw,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import { getMentorById } from '../data/mentors';
import { getTermById } from '../data/terminology';
import {
  evaluateConclusionSubmission,
  evaluateWordBuilder,
} from '../engine/logic';
import {
  CaseDefinition,
  CaseProgressState,
  ConclusionEvaluation,
  ConclusionSubmission,
  EvidenceClassification,
  InvestigationStage,
  ScienceLevel,
} from '../types/game';
import { AnatomyDiagram } from './anatomy/AnatomyDiagram';
import { EvidenceBoardView } from './EvidenceBoardView';
import { GrandRoundsView } from './GrandRoundsView';
import { LabModuleId } from './labs/BiomedicalLabView';
import { MentorCard } from './shared/MentorCard';
import { TermButton } from './shared/TermButton';

interface InvestigationWorkspaceProps {
  activeCase: CaseDefinition;
  caseProgress: CaseProgressState;
  allCaseProgress: Record<string, CaseProgressState>;
  scienceLevel: ScienceLevel;
  investigatorName: string;
  onChangeScienceLevel: (level: ScienceLevel) => void;
  onSetStage: (stage: InvestigationStage) => void;
  onAskQuestion: (questionId: string) => void;
  onInspectTerm: (termId: string) => void;
  onSolveWordBuilder: () => void;
  onInspectStructure: (structureId: string) => void;
  onSolveAnatomyChallenge: () => void;
  onCompleteLesson: (lessonId: string) => void;
  onOrderLab: (labId: string) => void;
  onAssignEvidence: (
    evidenceId: string,
    hypothesisId: string,
    classification: EvidenceClassification
  ) => void;
  onRemoveEvidenceAssignment: (evidenceId: string) => void;
  onSubmitConclusion: (
    submission: ConclusionSubmission,
    evaluation: ConclusionEvaluation
  ) => void;
  onOpenLabModule: (labId: LabModuleId) => void;
  onOpenCaseFiles: () => void;
  onSwitchCase: (caseId: string) => void;
}

const STAGES: { num: InvestigationStage; label: string }[] = [
  { num: 1, label: 'Briefing' },
  { num: 2, label: 'Interview' },
  { num: 3, label: 'Terminology' },
  { num: 4, label: 'Anatomy' },
  { num: 5, label: 'Science' },
  { num: 6, label: 'Laboratory' },
  { num: 7, label: 'Evidence' },
  { num: 8, label: 'Conclusion' },
  { num: 9, label: 'Grand Rounds' },
  { num: 10, label: 'Mastery' },
];

export const InvestigationWorkspace: React.FC<InvestigationWorkspaceProps> = ({
  activeCase,
  caseProgress,
  allCaseProgress,
  scienceLevel,
  investigatorName,
  onChangeScienceLevel,
  onSetStage,
  onAskQuestion,
  onInspectTerm,
  onSolveWordBuilder,
  onInspectStructure,
  onSolveAnatomyChallenge,
  onCompleteLesson,
  onOrderLab,
  onAssignEvidence,
  onRemoveEvidenceAssignment,
  onSubmitConclusion,
  onOpenLabModule,
  onOpenCaseFiles,
  onSwitchCase,
}) => {
  const mentor = getMentorById(activeCase.leadMentorId);
  const stage = caseProgress.currentStage;

  // Stage 3 Word Builder state
  const builderTerm = getTermById(activeCase.wordBuilderTermId);
  const [selectedWordParts, setSelectedWordParts] = useState<string[]>([]);
  const [wordBuilderFeedback, setWordBuilderFeedback] = useState<string>('');

  const shuffledWordParts = useMemo(() => {
    if (!builderTerm?.wordParts) return [];
    return [...builderTerm.wordParts.parts, ...builderTerm.wordParts.distractors].sort();
  }, [builderTerm]);

  // Stage 4 Anatomy state
  const [selectedStructureId, setSelectedStructureId] = useState(
    activeCase.anatomyStructures[0].id
  );
  const [anatomyTargetFeedback, setAnatomyTargetFeedback] = useState<string>('');
  const [pathwayOrder, setPathwayOrder] = useState<string[]>(() =>
    [...activeCase.anatomyChallenge.correctPathwayOrder].reverse()
  );
  const [pathwayFeedback, setPathwayFeedback] = useState<string>('');

  // Stage 5 Science Lessons state
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [lessonFeedback, setLessonFeedback] = useState<string>('');
  const [showLessonHint, setShowLessonHint] = useState(false);

  // Stage 8 Conclusion Form state
  const [diagnosisId, setDiagnosisId] = useState(
    caseProgress.lastSubmission?.diagnosisId ?? ''
  );
  const [selectedEvidenceIds, setSelectedEvidenceIds] = useState<string[]>(
    caseProgress.lastSubmission?.selectedEvidenceIds ?? []
  );
  const [selectedStructureIds, setSelectedStructureIds] = useState<string[]>(
    caseProgress.lastSubmission?.selectedStructureIds ?? []
  );
  const [mechanismExplanation, setMechanismExplanation] = useState(
    caseProgress.lastSubmission?.mechanismExplanation ?? ''
  );
  const [causalOrder, setCausalOrder] = useState<string[]>(
    caseProgress.lastSubmission?.causalChainOrder?.length
      ? caseProgress.lastSubmission.causalChainOrder
      : [...activeCase.causalChain.stepsInOrder].reverse()
  );
  const [alternativeComparisonId, setAlternativeComparisonId] = useState(
    caseProgress.lastSubmission?.alternativeComparisonId ?? ''
  );
  const [alternativeReasoning, setAlternativeReasoning] = useState(
    caseProgress.lastSubmission?.alternativeReasoning ?? ''
  );
  const [remainingUncertainties, setRemainingUncertainties] = useState(
    caseProgress.lastSubmission?.remainingUncertainties ?? ''
  );
  const [confidenceRating, setConfidenceRating] = useState(
    caseProgress.lastSubmission?.confidenceRating ?? 4
  );

  // Reset local interactive widgets when activeCase changes
  useEffect(() => {
    setSelectedWordParts([]);
    setWordBuilderFeedback('');
    setSelectedStructureId(activeCase.anatomyStructures[0].id);
    setAnatomyTargetFeedback('');
    setPathwayOrder([...activeCase.anatomyChallenge.correctPathwayOrder].reverse());
    setPathwayFeedback('');
    setActiveLessonIndex(0);
    setSelectedOption(null);
    setLessonFeedback('');
    setShowLessonHint(false);

    setDiagnosisId(caseProgress.lastSubmission?.diagnosisId ?? '');
    setSelectedEvidenceIds(caseProgress.lastSubmission?.selectedEvidenceIds ?? []);
    setSelectedStructureIds(caseProgress.lastSubmission?.selectedStructureIds ?? []);
    setMechanismExplanation(caseProgress.lastSubmission?.mechanismExplanation ?? '');
    setCausalOrder(
      caseProgress.lastSubmission?.causalChainOrder?.length
        ? caseProgress.lastSubmission.causalChainOrder
        : [...activeCase.causalChain.stepsInOrder].reverse()
    );
    setAlternativeComparisonId(caseProgress.lastSubmission?.alternativeComparisonId ?? '');
    setAlternativeReasoning(caseProgress.lastSubmission?.alternativeReasoning ?? '');
    setRemainingUncertainties(caseProgress.lastSubmission?.remainingUncertainties ?? '');
    setConfidenceRating(caseProgress.lastSubmission?.confidenceRating ?? 4);
  }, [activeCase.id]);

  const activeLesson = activeCase.scienceLessons[activeLessonIndex] ?? activeCase.scienceLessons[0];

  const moveItem = (
    list: string[],
    index: number,
    dir: -1 | 1,
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    const nextIdx = index + dir;
    if (nextIdx < 0 || nextIdx >= list.length) return;
    const copy = [...list];
    const [item] = copy.splice(index, 1);
    copy.splice(nextIdx, 0, item);
    setter(copy);
  };

  const handleCheckWordBuilder = () => {
    if (!builderTerm) return;
    const result = evaluateWordBuilder(selectedWordParts, builderTerm);
    setWordBuilderFeedback(result.feedback);
    if (result.correct) {
      onSolveWordBuilder();
    }
  };

  const handleCheckAnatomyChallenge = () => {
    const targetOk = selectedStructureId === activeCase.anatomyChallenge.targetStructureId;
    const pathwayOk =
      pathwayOrder.length === activeCase.anatomyChallenge.correctPathwayOrder.length &&
      pathwayOrder.every(
        (step, idx) => step === activeCase.anatomyChallenge.correctPathwayOrder[idx]
      );

    if (!targetOk) {
      setAnatomyTargetFeedback(
        'First click the target structure requested in the prompt inside the schematic diagram.'
      );
    } else {
      setAnatomyTargetFeedback('Target anatomical structure verified.');
    }

    if (!pathwayOk) {
      setPathwayFeedback(
        'Review the directional order of the pathway steps below and adjust with the arrow buttons.'
      );
    } else {
      setPathwayFeedback(activeCase.anatomyChallenge.explanation);
    }

    if (targetOk && pathwayOk) {
      onSolveAnatomyChallenge();
    }
  };

  const handleCheckLessonAnswer = () => {
    if (selectedOption === null) return;
    const q = activeLesson.applicationQuestion;
    if (selectedOption === q.correctIndex) {
      setLessonFeedback(`Correct: ${q.explanation}`);
      onCompleteLesson(activeLesson.id);
    } else {
      setLessonFeedback(
        `Not quite. ${q.hint} Review the ${scienceLevel} explanation above and try again.`
      );
    }
  };

  const handleSubmitConclusionForm = (e: React.FormEvent) => {
    e.preventDefault();
    const submission: ConclusionSubmission = {
      diagnosisId,
      selectedEvidenceIds,
      selectedStructureIds,
      mechanismExplanation,
      causalChainOrder: causalOrder,
      alternativeComparisonId,
      alternativeReasoning,
      remainingUncertainties,
      confidenceRating,
    };
    const evaluation = evaluateConclusionSubmission(activeCase, submission);
    onSubmitConclusion(submission, evaluation);
  };

  const unlockedEvidenceItems = useMemo(() => {
    const ids = new Set<string>();
    activeCase.evidenceItems.slice(0, 2).forEach((ev) => ids.add(ev.id));
    activeCase.interviewQuestions.forEach((q) => {
      if (caseProgress.askedQuestionIds.includes(q.id) && q.unlockedEvidenceId) {
        ids.add(q.unlockedEvidenceId);
      }
    });
    activeCase.labTests.forEach((l) => {
      if (caseProgress.orderedLabIds.includes(l.id) && l.unlockedEvidenceId) {
        ids.add(l.unlockedEvidenceId);
      }
    });
    return activeCase.evidenceItems.filter((ev) => ids.has(ev.id));
  }, [activeCase, caseProgress.askedQuestionIds, caseProgress.orderedLabIds]);

  const handleDownloadCaseReport = () => {
    const lines = [
      'DIAGNOSTIC DETECTIVE: EDUCATIONAL CASE REPORT',
      '==============================================',
      `Investigator: ${investigatorName}`,
      `Case ${activeCase.number}: ${activeCase.title}`,
      `Patient (Fictional): ${activeCase.patient.name}, age ${activeCase.patient.age}`,
      `Confirmed Diagnosis: ${activeCase.grandRounds.intendedDiagnosisLabel}`,
      '',
      '--- SIMULATED LABORATORY RESULTS ---',
      ...activeCase.labTests
        .filter((l) => caseProgress.orderedLabIds.includes(l.id))
        .map((l) => `* ${l.name}: ${l.patientResult} (Ref: ${l.referenceInterval})`),
      '',
      '--- INVESTIGATOR SCIENTIFIC CONCLUSION ---',
      `Mechanism: ${caseProgress.lastSubmission?.mechanismExplanation ?? ''}`,
      `Alternative Compared: ${caseProgress.lastSubmission?.alternativeReasoning ?? ''}`,
      `Uncertainties: ${caseProgress.lastSubmission?.remainingUncertainties ?? ''}`,
      '',
      '--- SUGGESTED REVIEW TOPICS ---',
      ...activeCase.grandRounds.reviewTopics.map((t) => `* ${t}`),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `diagnostic-detective-${activeCase.id}-report.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Case Context Header */}
      <div className="no-print flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span className="font-mono-tabular font-semibold text-teal-300">
              Case {activeCase.number}
            </span>
            <span aria-hidden="true">·</span>
            <span>{activeCase.specialty}</span>
            <span aria-hidden="true">·</span>
            <span>
              Patient: {activeCase.patient.name} ({activeCase.patient.age})
            </span>
          </div>
          <h1 className="mt-1 text-2xl font-bold text-slate-50">{activeCase.title}</h1>
        </div>

        <button
          type="button"
          onClick={onOpenCaseFiles}
          className="rounded-lg border border-slate-700 bg-[#0F172A] px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800"
        >
          Switch Case File
        </button>
      </div>

      {/* 10-Stage Investigation Stepper */}
      <nav
        aria-label="Investigation stages"
        className="no-print flex gap-1.5 overflow-x-auto rounded-xl border border-slate-800 bg-[#0F172A] p-2"
      >
        {STAGES.map((s) => {
          const isCurrent = stage === s.num;
          const isLocked =
            (s.num === 9 || s.num === 10) &&
            !caseProgress.completed &&
            !caseProgress.lastEvaluation?.passed;
          return (
            <button
              key={s.num}
              type="button"
              disabled={isLocked}
              onClick={() => onSetStage(s.num)}
              className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-teal-400 ${
                isCurrent
                  ? 'bg-teal-600 text-white'
                  : isLocked
                    ? 'cursor-not-allowed text-slate-600'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <span className="font-mono-tabular opacity-80">{s.num}.</span>
              <span>{s.label}</span>
            </button>
          );
        })}
      </nav>

      {/* STAGE 1: CASE BRIEFING */}
      {stage === 1 && (
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-12">
            <section className="lg:col-span-8 rounded-xl border border-slate-800 bg-[#0F172A] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <span className="font-mono-tabular text-xs text-amber-300">
                  FICTIONAL TEACHING CASE · SIMULATED PATIENT CHART
                </span>
                <span className="text-xs text-slate-400">{activeCase.patient.background}</span>
              </div>

              <h2 className="mt-4 text-xl font-semibold text-slate-50">
                Chief Complaint: {activeCase.patient.name} ({activeCase.patient.age},{' '}
                {activeCase.patient.pronouns})
              </h2>
              <p className="mt-2 rounded-lg border border-slate-800 bg-[#08101E] p-3.5 text-sm font-medium text-teal-200">
                {activeCase.patient.chiefComplaint}
              </p>

              <div className="mt-4 space-y-3 font-serif-editorial text-base leading-relaxed text-slate-200">
                {activeCase.patient.briefingNarrative.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="mt-5 rounded-lg border border-amber-500/30 bg-amber-950/20 p-4">
                <p className="text-xs font-semibold text-amber-300">Investigation Objective</p>
                <p className="mt-1 text-sm text-slate-100">{activeCase.patient.mysteryPrompt}</p>
              </div>
            </section>

            <aside className="lg:col-span-4 space-y-4">
              <div className="rounded-xl border border-slate-800 bg-[#0F172A] p-5">
                <h3 className="text-sm font-semibold text-slate-100">
                  Initial Vital Signs (Simulated)
                </h3>
                <dl className="mt-3 space-y-2.5 text-xs">
                  {Object.entries({
                    'Heart Rate': activeCase.patient.vitals.heartRate,
                    'Blood Pressure': activeCase.patient.vitals.bloodPressure,
                    'Respiratory Rate': activeCase.patient.vitals.respiratoryRate,
                    Temperature: activeCase.patient.vitals.temperature,
                    'Resting SpO2': activeCase.patient.vitals.spo2,
                  }).map(([label, val]) => (
                    <div
                      key={label}
                      className="flex items-center justify-between border-b border-slate-800/80 pb-2"
                    >
                      <dt className="text-slate-400">{label}</dt>
                      <dd className="font-mono-tabular font-medium text-slate-100">{val}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <MentorCard mentor={mentor} compact />
            </aside>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => onSetStage(2)}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-500"
            >
              <span>Proceed to Stage 2: Patient Interview</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 2: PATIENT INTERVIEW */}
      {stage === 2 && (
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-800 bg-[#0F172A] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-semibold text-slate-50">
                  Clinical History Interview with {activeCase.patient.name}
                </h2>
                <p className="mt-1 text-sm text-slate-300">
                  Select focused questions to uncover symptom timeline, physiological clues, and relevant history. Notice which questions yield diagnostic evidence versus low-value distractions.
                </p>
              </div>
              <span className="font-mono-tabular text-xs text-teal-300">
                {caseProgress.askedQuestionIds.length} / {activeCase.interviewQuestions.length} asked
              </span>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {activeCase.interviewQuestions.map((q) => {
              const asked = caseProgress.askedQuestionIds.includes(q.id);
              return (
                <div
                  key={q.id}
                  className={`rounded-xl border p-4 transition-colors ${
                    asked
                      ? 'border-slate-700 bg-[#0F172A]'
                      : 'border-slate-800 bg-[#0B1424] hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>{q.category}</span>
                    {asked && (
                      <span className={q.isHighValue ? 'text-teal-300' : 'text-amber-300'}>
                        {q.isHighValue ? 'High-Value History' : 'Low-Yield Distractor'}
                      </span>
                    )}
                  </div>

                  <p className="mt-1.5 text-sm font-semibold text-slate-100">{q.question}</p>

                  {!asked ? (
                    <button
                      type="button"
                      onClick={() => onAskQuestion(q.id)}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-teal-500/40 bg-teal-500/10 px-3.5 py-2 text-xs font-medium text-teal-200 hover:bg-teal-500/20"
                    >
                      <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Ask {activeCase.patient.name}</span>
                    </button>
                  ) : (
                    <div className="mt-3 space-y-2.5 border-t border-slate-800 pt-3">
                      <p className="font-serif-editorial text-sm italic leading-relaxed text-slate-200">
                        &ldquo;{q.patientResponse}&rdquo;
                      </p>
                      <p className="rounded-lg bg-[#08101E] p-2.5 text-xs leading-relaxed text-slate-300">
                        <strong className="text-teal-300">Clinical Reasoning: </strong>
                        {q.clinicalSignificance}
                      </p>
                      {q.highlightedTerms && q.highlightedTerms.length > 0 && (
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <span className="text-[11px] text-slate-400">Key Terms:</span>
                          {q.highlightedTerms.map((tid) => (
                            <TermButton
                              key={tid}
                              termId={tid}
                              inspected={caseProgress.inspectedTermIds.includes(tid)}
                              onInspectTerm={onInspectTerm}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => onSetStage(1)}
              className="rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800"
            >
              Back to Briefing
            </button>
            <button
              type="button"
              onClick={() => onSetStage(3)}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-500"
            >
              <span>Proceed to Stage 3: Medical Terminology</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 3: MEDICAL TERMINOLOGY */}
      {stage === 3 && (
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-800 bg-[#0F172A] p-6">
            <h2 className="text-lg font-semibold text-slate-50">
              Clinical Terminology in Context
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Click any term below to examine its pronunciation, Greek or Latin roots, prefixes/suffixes, and connection to {activeCase.patient.name}’s case.
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {activeCase.caseTermIds.map((tid) => (
                <TermButton
                  key={tid}
                  termId={tid}
                  inspected={caseProgress.inspectedTermIds.includes(tid)}
                  onInspectTerm={onInspectTerm}
                />
              ))}
            </div>
            <p className="mt-3 font-mono-tabular text-xs text-slate-400">
              Reviewed in this case:{' '}
              {activeCase.caseTermIds.filter((id) => caseProgress.inspectedTermIds.includes(id)).length}{' '}
              / {activeCase.caseTermIds.length}
            </p>
          </div>

          {/* Interactive Word Builder Challenge */}
          {builderTerm?.wordParts && (
            <section className="rounded-xl border border-slate-800 bg-[#0F172A] p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-amber-300">
                    Interactive Medical Word-Building Challenge
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-slate-50">
                    Construct the term meaning: &ldquo;{builderTerm.definition}&rdquo;
                  </h3>
                </div>
                {caseProgress.wordBuilderSolved && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Mastered
                  </span>
                )}
              </div>

              <div className="mt-4 rounded-lg border border-slate-800 bg-[#08101E] p-4">
                <p className="text-xs text-slate-400">Assembled Word Parts (in order):</p>
                <div className="mt-2 flex min-h-11 flex-wrap items-center gap-2">
                  {selectedWordParts.length === 0 ? (
                    <span className="text-xs italic text-slate-500">
                      Click word parts below in sequence to build the medical term.
                    </span>
                  ) : (
                    selectedWordParts.map((part, idx) => (
                      <button
                        key={`${part}-${idx}`}
                        type="button"
                        onClick={() =>
                          setSelectedWordParts((prev) => prev.filter((_, i) => i !== idx))
                        }
                        className="rounded-md border border-teal-400/50 bg-teal-500/20 px-3 py-1.5 font-mono-tabular text-xs font-semibold text-teal-100"
                      >
                        {part} ×
                      </button>
                    ))
                  )}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {shuffledWordParts.map((part) => (
                  <button
                    key={part}
                    type="button"
                    onClick={() =>
                      setSelectedWordParts((prev) =>
                        prev.includes(part) ? prev : [...prev, part]
                      )
                    }
                    className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 font-mono-tabular text-xs font-medium text-slate-200 hover:border-teal-400"
                  >
                    {part}
                  </button>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCheckWordBuilder}
                  className="rounded-lg bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-500"
                >
                  Check Word Structure
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedWordParts([]);
                    setWordBuilderFeedback('');
                  }}
                  className="rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-300"
                >
                  Clear
                </button>
              </div>

              {wordBuilderFeedback && (
                <p className="mt-3 text-sm text-teal-200" role="status">
                  {wordBuilderFeedback}
                </p>
              )}
            </section>
          )}

          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => onSetStage(2)}
              className="rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300"
            >
              Back to Interview
            </button>
            <button
              type="button"
              onClick={() => onSetStage(4)}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-500"
            >
              <span>Proceed to Stage 4: Interactive Anatomy</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 4: INTERACTIVE ANATOMY */}
      {stage === 4 && (
        <div className="space-y-6">
          <AnatomyDiagram
            diagramType={activeCase.anatomyDiagramType}
            structures={activeCase.anatomyStructures}
            selectedStructureId={selectedStructureId}
            inspectedIds={caseProgress.inspectedStructureIds}
            onSelectStructure={(id) => {
              setSelectedStructureId(id);
              onInspectStructure(id);
            }}
          />

          {/* Anatomy Challenge */}
          <section className="rounded-xl border border-slate-800 bg-[#0F172A] p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-50">
                Anatomical Identification &amp; Pathway Challenge
              </h3>
              {caseProgress.anatomyChallengeSolved && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Completed
                </span>
              )}
            </div>

            <p className="mt-2 text-sm text-teal-200">
              1. {activeCase.anatomyChallenge.prompt} (Currently selected:{' '}
              <strong>
                {activeCase.anatomyStructures.find((s) => s.id === selectedStructureId)?.name}
              </strong>
              )
            </p>
            {anatomyTargetFeedback && (
              <p className="mt-1 text-xs text-amber-300">{anatomyTargetFeedback}</p>
            )}

            <p className="mt-4 text-sm text-slate-200">
              2. {activeCase.anatomyChallenge.pathwayPrompt}
            </p>
            <div className="mt-3 space-y-2">
              {pathwayOrder.map((step, idx) => (
                <div
                  key={step}
                  className="flex items-center justify-between gap-3 rounded-lg border border-slate-800 bg-[#08101E] px-3.5 py-2.5 text-sm"
                >
                  <span className="text-slate-100">
                    <span className="mr-2 font-mono-tabular text-xs text-teal-400">
                      {idx + 1}.
                    </span>
                    {step}
                  </span>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      aria-label={`Move "${step}" up`}
                      onClick={() => moveItem(pathwayOrder, idx, -1, setPathwayOrder)}
                      disabled={idx === 0}
                      className="rounded border border-slate-700 p-1.5 text-slate-300 disabled:opacity-30"
                    >
                      <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Move "${step}" down`}
                      onClick={() => moveItem(pathwayOrder, idx, 1, setPathwayOrder)}
                      disabled={idx === pathwayOrder.length - 1}
                      className="rounded border border-slate-700 p-1.5 text-slate-300 disabled:opacity-30"
                    >
                      <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-3">
              <button
                type="button"
                onClick={handleCheckAnatomyChallenge}
                className="rounded-lg bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-500"
              >
                Verify Anatomy &amp; Pathway
              </button>
            </div>
            {pathwayFeedback && (
              <p className="mt-3 text-sm text-teal-200" role="status">
                {pathwayFeedback}
              </p>
            )}
          </section>

          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => onSetStage(3)}
              className="rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300"
            >
              Back to Terminology
            </button>
            <button
              type="button"
              onClick={() => onSetStage(5)}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-500"
            >
              <span>Proceed to Stage 5: Learn the Science</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 5: LEARN THE SCIENCE */}
      {stage === 5 && activeLesson && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-[#0F172A] p-4">
            <div>
              <p className="text-xs font-medium text-teal-300">
                Integrated Case Curriculum ({caseProgress.completedLessonIds.length} /{' '}
                {activeCase.scienceLessons.length} completed)
              </p>
              <h2 className="text-lg font-semibold text-slate-50">
                Scientific Depth Level
              </h2>
            </div>

            <div className="flex rounded-lg border border-slate-800 bg-[#08101E] p-1">
              {(
                [
                  ['foundation', '1. Foundation (HS)'],
                  ['advanced', '2. Advanced (AP / Intro Univ)'],
                  ['premed', '3. Pre-Med (Molecular)'],
                ] as const
              ).map(([lvl, label]) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => onChangeScienceLevel(lvl)}
                  className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    scienceLevel === lvl
                      ? 'bg-teal-600 text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Lesson Selector Sidebar */}
            <div className="lg:col-span-4 space-y-2">
              {activeCase.scienceLessons.map((lesson, idx) => {
                const done = caseProgress.completedLessonIds.includes(lesson.id);
                const active = idx === activeLessonIndex;
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => {
                      setActiveLessonIndex(idx);
                      setSelectedOption(null);
                      setLessonFeedback('');
                      setShowLessonHint(false);
                    }}
                    className={`flex w-full items-start justify-between gap-2 rounded-xl border p-3.5 text-left transition-colors ${
                      active
                        ? 'border-teal-400 bg-teal-500/15 text-slate-50'
                        : 'border-slate-800 bg-[#0F172A] text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div>
                      <p className="text-xs text-teal-300">
                        Lesson {lesson.number} · {lesson.discipline}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold">{lesson.title}</p>
                    </div>
                    {done && (
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-emerald-400"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active Lesson Content */}
            <article className="lg:col-span-8 space-y-5 rounded-xl border border-slate-800 bg-[#0F172A] p-6">
              <div>
                <p className="text-xs font-medium text-teal-300">
                  Lesson {activeLesson.number} · {activeLesson.discipline}
                </p>
                <h3 className="mt-1 text-2xl font-bold text-slate-50">
                  {activeLesson.title}
                </h3>
                <p className="mt-2 text-sm text-slate-300">{activeLesson.summary}</p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-[#08101E] p-5">
                <p className="mb-2 font-mono-tabular text-xs font-medium text-amber-300">
                  {scienceLevel === 'foundation'
                    ? 'Foundation Explanation (High School Science)'
                    : scienceLevel === 'advanced'
                      ? 'Advanced Explanation (AP Biology & Intro University)'
                      : 'Pre-Med Explanation (Molecular & Physiological Detail)'}
                </p>
                <p className="font-serif-editorial text-base leading-relaxed text-slate-100">
                  {activeLesson.levels[scienceLevel]}
                </p>
              </div>

              {/* Clickable Key Terms & Interactive Lab Trigger */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs text-slate-400">Terminology:</span>
                  {activeLesson.keyTerms.map((tid) => (
                    <TermButton
                      key={tid}
                      termId={tid}
                      inspected={caseProgress.inspectedTermIds.includes(tid)}
                      onInspectTerm={onInspectTerm}
                    />
                  ))}
                </div>

                {activeLesson.interactiveLabId && (
                  <button
                    type="button"
                    onClick={() => {
                      const mapLab: Record<string, LabModuleId> = {
                        'blood-cell-lab': 'blood-cell-lab',
                        'blood-comparison': 'blood-comparison',
                        'oxygen-journey': 'oxygen-journey',
                        'hemoglobin-builder': 'hemoglobin-builder',
                        'cellular-energy-lab': 'cellular-energy-lab',
                        'o2-simulator': 'o2-simulator',
                        'appendix-anatomy-lab': 'inflammation-surgical-lab',
                        'inflammation-lab': 'inflammation-surgical-lab',
                        'surgical-team-lab': 'inflammation-surgical-lab',
                        'insulin-signaling-lab': 'insulin-osmosis-lab',
                        'osmosis-lab': 'insulin-osmosis-lab',
                      };
                      onOpenLabModule(mapLab[activeLesson.interactiveLabId!] ?? 'blood-cell-lab');
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/15 px-3.5 py-2 text-xs font-semibold text-amber-200 hover:bg-amber-500/25"
                  >
                    <Microscope className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Launch Interactive Lab Model</span>
                  </button>
                )}
              </div>

              {/* Application Challenge */}
              <div className="rounded-xl border border-slate-800 bg-[#0B1424] p-5">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-slate-100">
                    Clinical Application Check
                  </h4>
                  <button
                    type="button"
                    onClick={() => setShowLessonHint((v) => !v)}
                    className="inline-flex items-center gap-1 text-xs text-amber-300 hover:underline"
                  >
                    <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{showLessonHint ? 'Hide Hint' : 'Optional Hint'}</span>
                  </button>
                </div>
                <p className="mt-2 text-sm text-slate-200">
                  {activeLesson.applicationQuestion.prompt}
                </p>

                {showLessonHint && (
                  <p className="mt-2 rounded border border-amber-500/30 bg-amber-950/20 p-2.5 text-xs text-amber-200">
                    Hint: {activeLesson.applicationQuestion.hint}
                  </p>
                )}

                <div className="mt-3 space-y-2">
                  {activeLesson.applicationQuestion.options.map((opt, idx) => (
                    <label
                      key={opt}
                      className={`flex cursor-pointer items-start gap-2.5 rounded-lg border p-3 text-sm transition-colors ${
                        selectedOption === idx
                          ? 'border-teal-400 bg-teal-500/15 text-slate-50'
                          : 'border-slate-800 bg-[#08101E] text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <input
                        type="radio"
                        name={`lesson-${activeLesson.id}`}
                        checked={selectedOption === idx}
                        onChange={() => setSelectedOption(idx)}
                        className="mt-0.5 accent-teal-500"
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCheckLessonAnswer}
                    disabled={selectedOption === null}
                    className="rounded-lg bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-500 disabled:opacity-40"
                  >
                    Verify Reasoning
                  </button>
                </div>

                {lessonFeedback && (
                  <p className="mt-3 text-sm text-teal-200" role="status">
                    {lessonFeedback}
                  </p>
                )}
              </div>

              {/* Educational Source Links */}
              <div className="border-t border-slate-800 pt-4">
                <p className="text-xs font-medium text-slate-400">Curriculum References</p>
                <div className="mt-2 flex flex-wrap gap-3">
                  {activeLesson.sources.map((src) => (
                    <a
                      key={src.title}
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-teal-300 hover:underline"
                    >
                      <span>
                        {src.organization}: {src.title}
                      </span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          </div>

          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => onSetStage(4)}
              className="rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300"
            >
              Back to Anatomy
            </button>
            <button
              type="button"
              onClick={() => onSetStage(6)}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-500"
            >
              <span>Proceed to Stage 6: Laboratory Investigation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 6: LABORATORY INVESTIGATION */}
      {stage === 6 && (
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-800 bg-[#0F172A] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-mono-tabular text-xs text-amber-300">
                  SIMULATED EDUCATIONAL LABORATORY DATA · REFERENCE INTERVALS ARE CONTEXT-DEPENDENT
                </p>
                <h2 className="mt-1 text-lg font-semibold text-slate-50">
                  Order &amp; Interpret Diagnostic Investigations
                </h2>
              </div>
              <button
                type="button"
                onClick={() =>
                  onOpenLabModule(
                    activeCase.id === 'case-002'
                      ? 'inflammation-surgical-lab'
                      : activeCase.id === 'case-003'
                        ? 'insulin-osmosis-lab'
                        : 'o2-simulator'
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-teal-500/40 bg-teal-500/10 px-3.5 py-2 text-xs font-medium text-teal-200 hover:bg-teal-500/20"
              >
                <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open Interactive Lab Bench</span>
              </button>
            </div>
            <p className="mt-2 text-sm text-slate-300">
              Select tests that help distinguish among your competing hypotheses. Reference intervals are never universal—real values depend on age, clinical circumstances, and assay methods.
            </p>
          </div>

          <div className="space-y-4">
            {activeCase.labTests.map((lab) => {
              const ordered = caseProgress.orderedLabIds.includes(lab.id);
              return (
                <article
                  key={lab.id}
                  className="rounded-xl border border-slate-800 bg-[#0F172A] p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-xs text-teal-300">
                        {lab.category} · Unit: <span className="font-mono-tabular">{lab.unit}</span>
                      </p>
                      <h3 className="mt-0.5 text-lg font-semibold text-slate-50">{lab.name}</h3>
                      <p className="mt-1 text-xs text-slate-400">Measures: {lab.measures}</p>
                    </div>

                    {!ordered ? (
                      <button
                        type="button"
                        onClick={() => onOrderLab(lab.id)}
                        className="rounded-lg bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-500"
                      >
                        Order Investigation
                      </button>
                    ) : (
                      <span
                        className={`font-mono-tabular text-xs font-semibold ${
                          lab.isHighYield ? 'text-teal-300' : 'text-amber-300'
                        }`}
                      >
                        {lab.isHighYield ? 'High Diagnostic Utility' : 'Low-Yield / Non-Discriminating'}
                      </span>
                    )}
                  </div>

                  {ordered && (
                    <div className="mt-4 space-y-3 border-t border-slate-800 pt-4 text-sm">
                      <div className="grid gap-3 md:grid-cols-2">
                        <div className="rounded-lg border border-slate-800 bg-[#08101E] p-3.5">
                          <p className="text-xs text-slate-400">Simulated Patient Result</p>
                          <p
                            className={`mt-1 font-mono-tabular text-base font-semibold ${
                              lab.isAbnormal ? 'text-amber-300' : 'text-emerald-300'
                            }`}
                          >
                            {lab.patientResult}
                          </p>
                        </div>
                        <div className="rounded-lg border border-slate-800 bg-[#08101E] p-3.5">
                          <p className="text-xs text-slate-400">
                            Educational Lab Reference Interval
                          </p>
                          <p className="mt-1 font-mono-tabular text-xs text-slate-200">
                            {lab.referenceInterval}
                          </p>
                          <p className="mt-1 text-[11px] text-slate-400">
                            {lab.referenceContextNote}
                          </p>
                        </div>
                      </div>

                      <div className="rounded-lg border border-slate-800 bg-[#0B1424] p-3.5 text-xs leading-relaxed text-slate-200">
                        <p>
                          <strong className="text-teal-300">Scientific Interpretation: </strong>
                          {lab.scientificInterpretation}
                        </p>
                        <p className="mt-1.5 text-slate-400">
                          <strong>Limitations &amp; Stewardship: </strong>
                          {lab.limitations}
                        </p>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => onSetStage(5)}
              className="rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300"
            >
              Back to Science
            </button>
            <button
              type="button"
              onClick={() => onSetStage(7)}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-500"
            >
              <span>Proceed to Stage 7: Evidence Board</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 7: EVIDENCE BOARD */}
      {stage === 7 && (
        <div className="space-y-6">
          <EvidenceBoardView
            activeCase={activeCase}
            caseProgress={caseProgress}
            onAssignEvidence={onAssignEvidence}
            onRemoveEvidenceAssignment={onRemoveEvidenceAssignment}
          />

          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => onSetStage(6)}
              className="rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300"
            >
              Back to Laboratory
            </button>
            <button
              type="button"
              onClick={() => onSetStage(8)}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-500"
            >
              <span>Proceed to Stage 8: Construct Scientific Conclusion</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 8: CONSTRUCT SCIENTIFIC CONCLUSION */}
      {stage === 8 && (
        <form onSubmit={handleSubmitConclusionForm} className="space-y-6">
          <div className="rounded-xl border border-slate-800 bg-[#0F172A] p-6">
            <div className="flex items-center gap-2 text-xs font-medium text-teal-300">
              <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
              <span>Evidence-Based Scientific Synthesis</span>
            </div>
            <h2 className="mt-1 text-xl font-bold text-slate-50">
              Construct Your Scientific Conclusion
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Defend your conclusion with collected evidence, involved anatomical structures, an ordered causal mechanism, alternative hypothesis comparison, and remaining clinical uncertainties.
            </p>
          </div>

          {/* 1. Primary Diagnosis */}
          <fieldset className="rounded-xl border border-slate-800 bg-[#0F172A] p-5">
            <legend className="px-2 text-sm font-semibold text-slate-100">
              1. Most Strongly Supported Explanation
            </legend>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {activeCase.hypotheses.map((h) => (
                <label
                  key={h.id}
                  className={`flex cursor-pointer items-start gap-2.5 rounded-lg border p-3.5 text-sm ${
                    diagnosisId === h.id
                      ? 'border-teal-400 bg-teal-500/15 text-slate-50'
                      : 'border-slate-800 bg-[#08101E] text-slate-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="primary-diagnosis"
                    value={h.id}
                    checked={diagnosisId === h.id}
                    onChange={() => setDiagnosisId(h.id)}
                    className="mt-1 accent-teal-500"
                  />
                  <div>
                    <p className="font-semibold">{h.name}</p>
                    <p className="mt-0.5 text-xs text-slate-400">{h.summary}</p>
                  </div>
                </label>
              ))}
            </div>
          </fieldset>

          {/* 2. Supporting Evidence (>=3) */}
          <fieldset className="rounded-xl border border-slate-800 bg-[#0F172A] p-5">
            <legend className="px-2 text-sm font-semibold text-slate-100">
              2. Select at Least 3 Relevant Pieces of Evidence ({selectedEvidenceIds.length} selected)
            </legend>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {unlockedEvidenceItems.map((ev) => {
                const checked = selectedEvidenceIds.includes(ev.id);
                return (
                  <label
                    key={ev.id}
                    className={`flex cursor-pointer items-start gap-2.5 rounded-lg border p-3 text-xs ${
                      checked
                        ? 'border-teal-400 bg-teal-500/15 text-slate-100'
                        : 'border-slate-800 bg-[#08101E] text-slate-300'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        setSelectedEvidenceIds((prev) =>
                          prev.includes(ev.id)
                            ? prev.filter((id) => id !== ev.id)
                            : [...prev, ev.id]
                        )
                      }
                      className="mt-0.5 accent-teal-500"
                    />
                    <div>
                      <p className="font-semibold">{ev.title}</p>
                      <p className="mt-0.5 text-slate-400">{ev.source}</p>
                    </div>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* 3. Anatomical Structures */}
          <fieldset className="rounded-xl border border-slate-800 bg-[#0F172A] p-5">
            <legend className="px-2 text-sm font-semibold text-slate-100">
              3. Anatomical Structures Involved
            </legend>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {activeCase.anatomyStructures.map((st) => {
                const checked = selectedStructureIds.includes(st.id);
                return (
                  <label
                    key={st.id}
                    className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium ${
                      checked
                        ? 'border-teal-400 bg-teal-500/15 text-teal-100'
                        : 'border-slate-800 bg-[#08101E] text-slate-300'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        setSelectedStructureIds((prev) =>
                          prev.includes(st.id)
                            ? prev.filter((id) => id !== st.id)
                            : [...prev, st.id]
                        )
                      }
                      className="accent-teal-500"
                    />
                    <span>{st.name}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* 4. Causal Mechanism Chain */}
          <section className="rounded-xl border border-slate-800 bg-[#0F172A] p-5">
            <h3 className="text-sm font-semibold text-slate-100">
              4. Assemble the Causal Physiological Chain (First Cause → Final Symptom)
            </h3>
            <p className="mt-1 text-xs text-slate-400">{activeCase.causalChain.prompt}</p>

            <div className="mt-3 space-y-2">
              {causalOrder.map((step, idx) => (
                <div
                  key={step}
                  className="flex items-center justify-between gap-3 rounded-lg border border-slate-800 bg-[#08101E] px-3.5 py-2.5 text-sm"
                >
                  <span className="text-slate-100">
                    <span className="mr-2 font-mono-tabular text-xs text-amber-300">
                      {idx + 1}.
                    </span>
                    {step}
                  </span>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      aria-label={`Move causal step "${step}" up`}
                      onClick={() => moveItem(causalOrder, idx, -1, setCausalOrder)}
                      disabled={idx === 0}
                      className="rounded border border-slate-700 p-1.5 text-slate-300 disabled:opacity-30"
                    >
                      <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Move causal step "${step}" down`}
                      onClick={() => moveItem(causalOrder, idx, 1, setCausalOrder)}
                      disabled={idx === causalOrder.length - 1}
                      className="rounded border border-slate-700 p-1.5 text-slate-300 disabled:opacity-30"
                    >
                      <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-slate-400">
              {activeCase.causalChain.compensatoryNote}
            </p>
          </section>

          {/* 5. Written Reasoning, Alternative Comparison & Uncertainties */}
          <section className="space-y-4 rounded-xl border border-slate-800 bg-[#0F172A] p-5">
            <div>
              <label
                htmlFor="mechanism-explanation"
                className="block text-sm font-semibold text-slate-100"
              >
                5. Explain the Underlying Physiological Mechanism
              </label>
              <textarea
                id="mechanism-explanation"
                rows={3}
                value={mechanismExplanation}
                onChange={(e) => setMechanismExplanation(e.target.value)}
                placeholder="Explain in your own words how the biological disturbance produces the patient's symptoms and laboratory findings..."
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#08101E] p-3 text-sm text-slate-100 placeholder:text-slate-500 focus-visible:outline-2 focus-visible:outline-teal-400"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label
                  htmlFor="alt-hypothesis"
                  className="block text-sm font-semibold text-slate-100"
                >
                  6. Alternative Hypothesis Compared
                </label>
                <select
                  id="alt-hypothesis"
                  value={alternativeComparisonId}
                  onChange={(e) => setAlternativeComparisonId(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#08101E] px-3 py-2.5 text-sm text-slate-100"
                >
                  <option value="">Select an alternative explanation...</option>
                  {activeCase.hypotheses
                    .filter((h) => h.id !== diagnosisId)
                    .map((h) => (
                      <option key={h.id} value={h.id}>
                        {h.name}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="confidence-rating"
                  className="block text-sm font-semibold text-slate-100"
                >
                  Confidence Rating ({confidenceRating} / 5)
                </label>
                <input
                  id="confidence-rating"
                  type="range"
                  min={1}
                  max={5}
                  value={confidenceRating}
                  onChange={(e) => setConfidenceRating(Number(e.target.value))}
                  className="mt-3 w-full accent-teal-500"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="alt-reasoning"
                className="block text-sm font-semibold text-slate-100"
              >
                Why is that alternative explanation less strongly supported?
              </label>
              <textarea
                id="alt-reasoning"
                rows={2}
                value={alternativeReasoning}
                onChange={(e) => setAlternativeReasoning(e.target.value)}
                placeholder="Cite specific findings or lab results that argue against the alternative..."
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#08101E] p-3 text-sm text-slate-100 placeholder:text-slate-500"
              />
            </div>

            <div>
              <label
                htmlFor="remaining-uncertainties"
                className="block text-sm font-semibold text-slate-100"
              >
                7. Remaining Uncertainties &amp; Follow-up Questions
              </label>
              <textarea
                id="remaining-uncertainties"
                rows={2}
                value={remainingUncertainties}
                onChange={(e) => setRemainingUncertainties(e.target.value)}
                placeholder="What additional tests or follow-up information would a physician want to confirm?"
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#08101E] p-3 text-sm text-slate-100 placeholder:text-slate-500"
              />
            </div>
          </section>

          {/* Evaluation Feedback */}
          {caseProgress.lastEvaluation && (
            <section
              role="status"
              className={`rounded-xl border p-5 ${
                caseProgress.lastEvaluation.passed
                  ? 'border-emerald-500/50 bg-emerald-950/20'
                  : 'border-amber-500/50 bg-amber-950/20'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-semibold text-slate-50">
                  {caseProgress.lastEvaluation.passed
                    ? 'Scientific Reasoning Validated'
                    : 'Revision Needed Before Grand Rounds'}
                </h3>
                <span className="font-mono-tabular text-sm font-semibold text-teal-300">
                  Reasoning Score: {caseProgress.lastEvaluation.score}%
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-200">
                {caseProgress.lastEvaluation.mentorGuidance}
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-slate-200">
                {caseProgress.lastEvaluation.feedbackMessages.map((msg, i) => (
                  <li key={i}>· {msg}</li>
                ))}
              </ul>
            </section>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onSetStage(7)}
              className="rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300"
            >
              Back to Evidence Board
            </button>
            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-500"
              >
                <Stethoscope className="h-4 w-4" aria-hidden="true" />
                <span>Submit Scientific Conclusion</span>
              </button>
              {caseProgress.lastEvaluation?.passed && (
                <button
                  type="button"
                  onClick={() => onSetStage(9)}
                  className="inline-flex items-center gap-2 rounded-lg bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-amber-500"
                >
                  <span>Present at Grand Rounds</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </form>
      )}

      {/* STAGE 9: GRAND ROUNDS */}
      {stage === 9 && (
        <GrandRoundsView
          activeCase={activeCase}
          caseProgress={caseProgress}
          caseProgressMap={allCaseProgress}
          onGoToStage8={() => onSetStage(8)}
          onGoToMasteryReport={() => onSetStage(10)}
          onSelectCaseForRounds={(cid) => onSwitchCase(cid)}
        />
      )}

      {/* STAGE 10: CASE MASTERY & PRINTABLE REPORT */}
      {stage === 10 && (
        <div className="space-y-6">
          <div className="rounded-xl border border-emerald-500/40 bg-[#0F172A] p-6 print-only-clean">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
                  <Award className="h-4 w-4" aria-hidden="true" />
                  <span>Case Investigation Complete</span>
                </div>
                <h2 className="mt-1 text-2xl font-bold text-slate-50">
                  Educational Case Report: {activeCase.title}
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Investigator: {investigatorName} · Patient (Fictional): {activeCase.patient.name} ·{' '}
                  Diagnosis: {activeCase.grandRounds.intendedDiagnosisLabel}
                </p>
              </div>
              <div className="no-print flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleDownloadCaseReport}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Report</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-500"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  <span>Print Case Report</span>
                </button>
              </div>
            </div>

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold text-teal-300">
                  Investigator Scientific Reasoning
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {caseProgress.lastSubmission?.mechanismExplanation}
                </p>
                <p className="mt-3 text-xs text-slate-400">
                  <strong>Alternative Compared:</strong>{' '}
                  {caseProgress.lastSubmission?.alternativeReasoning}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-amber-300">
                  Key Laboratory Evidence Reviewed
                </h3>
                <ul className="mt-1.5 space-y-1.5 text-xs text-slate-200">
                  {activeCase.labTests
                    .filter((l) => caseProgress.orderedLabIds.includes(l.id))
                    .map((l) => (
                      <li key={l.id} className="font-mono-tabular">
                        · {l.name}: {l.patientResult}
                      </li>
                    ))}
                </ul>
              </div>
            </div>

            <div className="mt-5 border-t border-slate-800 pt-4">
              <h3 className="text-sm font-semibold text-slate-100">
                Suggested Review Topics &amp; Next Steps
              </h3>
              <ul className="mt-2 grid gap-2 sm:grid-cols-2 text-xs text-slate-300">
                {activeCase.grandRounds.reviewTopics.map((topic) => (
                  <li key={topic} className="flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="no-print flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onSetStage(1)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Replay Case From Stage 1</span>
            </button>
            <button
              type="button"
              onClick={onOpenCaseFiles}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-500"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Select Next Mystery in Case Files</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
