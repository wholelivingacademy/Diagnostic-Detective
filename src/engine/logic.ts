import {
  AchievementDefinition,
  CaseDefinition,
  CaseProgressState,
  ConclusionEvaluation,
  ConclusionSubmission,
  MasteryCategory,
  MedicalTerm,
  PlayerProgress,
} from '../types/game';

export const MASTERY_CATEGORIES: MasteryCategory[] = [
  'Medical terminology',
  'Anatomy',
  'Physiology',
  'Cell biology',
  'Biochemistry',
  'Pathology',
  'Laboratory interpretation',
  'Evidence-based reasoning',
  'Medical ethics',
  'Research literacy',
];

export const ACHIEVEMENTS: AchievementDefinition[] = [
  {
    id: 'first-case-solved',
    title: 'First Case Solved',
    description: 'Successfully defended a scientific diagnosis and completed Grand Rounds.',
    criterionLabel: 'Complete 1 clinical investigation',
  },
  {
    id: 'master-medical-language',
    title: 'Master of Medical Language',
    description: 'Investigated clinical roots, prefixes, and terminology across cases.',
    criterionLabel: 'Inspect 10+ medical terms & complete a word-building challenge',
  },
  {
    id: 'blood-cell-investigator',
    title: 'Blood Cell Investigator',
    description: 'Evaluated cellular morphology and oxygen-carrying physiology in Case 001.',
    criterionLabel: 'Solve Case 001 and inspect hematology labs',
  },
  {
    id: 'anatomy-architect',
    title: 'Anatomy Architect',
    description: 'Mapped organs, tissue layers, and physiological pathways accurately.',
    criterionLabel: 'Complete 2+ anatomy challenges',
  },
  {
    id: 'evidence-detective',
    title: 'Evidence Detective',
    description: 'Classified clinical clues carefully against competing hypotheses.',
    criterionLabel: 'Organize 8+ evidence cards on the Evidence Board',
  },
  {
    id: 'cellular-scientist',
    title: 'Cellular Scientist',
    description: 'Studied biochemical and cellular mechanisms across multiple lessons.',
    criterionLabel: 'Complete 8+ science mini-lessons',
  },
  {
    id: 'future-surgeon',
    title: 'Future Surgeon',
    description: 'Connected abdominal anatomy, inflammation, and surgical team care in Case 002.',
    criterionLabel: 'Solve Case 002: The Silent Appendix',
  },
  {
    id: 'grand-rounds-scholar',
    title: 'Grand Rounds Scholar',
    description: 'Completed all three introductory medical mysteries with scientific rigor.',
    criterionLabel: 'Complete Cases 001, 002, and 003',
  },
];

export interface OxygenModelOutput {
  hemoglobinBoundO2: number; // mL O2 / dL
  dissolvedO2: number; // mL O2 / dL
  totalO2Content: number; // mL O2 / dL
  percentOfTypical: number;
  clinicalSummary: string;
}

/**
 * Simplified educational oxygen transport model:
 * CaO2 = (Hb * 1.34 * (SpO2 / 100)) + (0.003 * PaO2)
 * Assumes normal sea-level PaO2 ~ 100 mmHg -> dissolved O2 ~ 0.30 mL/dL.
 */
export function calculateOxygenCarryingCapacity(
  hemoglobinGdl: number,
  spo2Percent: number
): OxygenModelOutput {
  const safeHb = Math.max(3, Math.min(20, hemoglobinGdl));
  const safeSpo2 = Math.max(50, Math.min(100, spo2Percent));
  const hufnerFactor = 1.34;
  const dissolvedO2 = 0.3;
  const hemoglobinBoundO2 = Number((safeHb * hufnerFactor * (safeSpo2 / 100)).toFixed(2));
  const totalO2Content = Number((hemoglobinBoundO2 + dissolvedO2).toFixed(2));
  const typicalReference = 14.5 * hufnerFactor * 0.98 + dissolvedO2; // ~19.34 mL/dL
  const percentOfTypical = Math.round((totalO2Content / typicalReference) * 100);

  let clinicalSummary = 'Oxygen-carrying capacity is within a typical physiological range for rest.';
  if (safeHb < 11.5 && safeSpo2 >= 95) {
    clinicalSummary =
      'Peripheral oxygen saturation (SpO2) is normal because available hemoglobin molecules are nearly fully loaded—yet total oxygen carried per deciliter is markedly reduced due to low hemoglobin concentration.';
  } else if (safeSpo2 < 90 && safeHb >= 12) {
    clinicalSummary =
      'Hemoglobin concentration is adequate, but low oxygen saturation reduces the percentage of heme binding sites carrying oxygen.';
  } else if (safeHb < 11.5 && safeSpo2 < 90) {
    clinicalSummary =
      'Both reduced hemoglobin concentration and low oxygen saturation compound to severely limit blood oxygen content.';
  }

  return {
    hemoglobinBoundO2,
    dissolvedO2,
    totalO2Content,
    percentOfTypical,
    clinicalSummary,
  };
}

export interface OsmoticModelOutput {
  exceedsRenalThreshold: boolean;
  estimatedSpilloverMgDl: number;
  osmoticLoadLevel: 'Normal Reabsorption' | 'Mild Spillover' | 'Marked Osmotic Diuresis';
  explanation: string;
}

/**
 * Simplified educational renal threshold model (~180 mg/dL).
 */
export function calculateOsmoticWaterShift(bloodGlucoseMgDl: number): OsmoticModelOutput {
  const safeGlucose = Math.max(60, Math.min(500, bloodGlucoseMgDl));
  const threshold = 180;
  const exceedsRenalThreshold = safeGlucose > threshold;
  const estimatedSpilloverMgDl = exceedsRenalThreshold ? Math.round(safeGlucose - threshold) : 0;

  if (!exceedsRenalThreshold) {
    return {
      exceedsRenalThreshold: false,
      estimatedSpilloverMgDl: 0,
      osmoticLoadLevel: 'Normal Reabsorption',
      explanation:
        'Proximal convoluted tubule SGLT transporters reabsorb nearly all filtered glucose back into the bloodstream.',
    };
  }

  if (safeGlucose < 260) {
    return {
      exceedsRenalThreshold: true,
      estimatedSpilloverMgDl,
      osmoticLoadLevel: 'Mild Spillover',
      explanation:
        'Filtered glucose exceeds renal tubular transport maximum (~180 mg/dL). Unreabsorbed glucose enters the urine (glycosuria) and osmotically pulls water with it.',
    };
  }

  return {
    exceedsRenalThreshold: true,
    estimatedSpilloverMgDl,
    osmoticLoadLevel: 'Marked Osmotic Diuresis',
    explanation:
      'High glucose concentration in the nephron filtrate creates a strong osmotic gradient, preventing water reabsorption and causing polyuria (frequent urination) and compensatory polydipsia (intense thirst).',
  };
}

export function evaluateWordBuilder(
  selectedParts: string[],
  term: MedicalTerm
): { correct: boolean; feedback: string } {
  if (!term.wordParts) {
    return { correct: true, feedback: 'Term verified.' };
  }
  const expected = term.wordParts.parts;
  const isMatch =
    selectedParts.length === expected.length &&
    selectedParts.every((part, idx) => part === expected[idx]);

  if (isMatch) {
    return {
      correct: true,
      feedback: `Accurate assembly: ${term.term} (${term.roots}). ${term.prefixesSuffixes}`,
    };
  }

  return {
    correct: false,
    feedback: `Not quite. Remember the meaning: "${term.definition}". Hint: ${term.wordParts.hint}`,
  };
}

export function evaluateConclusionSubmission(
  caseDef: CaseDefinition,
  submission: ConclusionSubmission
): ConclusionEvaluation {
  const chosenHypothesis = caseDef.hypotheses.find((h) => h.id === submission.diagnosisId);
  const intendedHypothesis = caseDef.hypotheses.find((h) => h.isIntendedDiagnosis);

  const diagnosisCorrect = Boolean(chosenHypothesis?.isIntendedDiagnosis);

  // Check evidence relevance against the intended hypothesis or chosen hypothesis
  const expectedIds = intendedHypothesis?.expectedEvidenceIds ?? [];
  const relevantSelected = submission.selectedEvidenceIds.filter((id) =>
    expectedIds.includes(id)
  );
  const evidenceCountMet = submission.selectedEvidenceIds.length >= 3;
  const hasKeyEvidence = relevantSelected.length >= 3;

  // Check anatomy
  const matchedStructures = submission.selectedStructureIds.filter((id) =>
    caseDef.expectedStructureIds.includes(id)
  );
  const anatomyMatched = matchedStructures.length >= Math.min(2, caseDef.expectedStructureIds.length);

  // Check causal chain order
  const causalChainCorrect =
    submission.causalChainOrder.length === caseDef.causalChain.stepsInOrder.length &&
    submission.causalChainOrder.every(
      (step, idx) => step === caseDef.causalChain.stepsInOrder[idx]
    );

  // Check explanation & comparison quality (substance check, not keyword lock)
  const mechanismWords = submission.mechanismExplanation.trim().split(/\s+/).filter(Boolean).length;
  const altSelectedValid =
    Boolean(submission.alternativeComparisonId) &&
    submission.alternativeComparisonId !== submission.diagnosisId;
  const altWords = submission.alternativeReasoning.trim().split(/\s+/).filter(Boolean).length;
  const uncertaintyWords = submission.remainingUncertainties.trim().split(/\s+/).filter(Boolean).length;

  const reasoningAdequate =
    mechanismWords >= 8 && altSelectedValid && altWords >= 6 && uncertaintyWords >= 3;

  const feedbackMessages: string[] = [];

  if (!diagnosisCorrect) {
    const chosenName = chosenHypothesis?.name ?? 'your selected explanation';
    const counterReason =
      chosenHypothesis?.whyLessSupported ??
      'Key laboratory and clinical findings in this patient contradict or are not fully explained by this hypothesis.';
    feedbackMessages.push(
      `Re-examine "${chosenName}": ${counterReason} Review the Evidence Board to compare which explanation accounts for both symptoms and objective lab data.`
    );
  } else {
    feedbackMessages.push(
      'Your selected primary explanation aligns strongly with the clinical history and diagnostic findings.'
    );
  }

  if (!evidenceCountMet) {
    feedbackMessages.push('Select at least 3 distinct pieces of evidence to support your scientific claim.');
  } else if (!hasKeyEvidence) {
    feedbackMessages.push(
      'You selected 3+ items, but at least 3 should directly substantiate the core physiological pattern rather than incidental findings.'
    );
  }

  if (!anatomyMatched) {
    feedbackMessages.push(
      'Review the Anatomy step and select the primary anatomical structures directly involved in this case.'
    );
  }

  if (!causalChainCorrect) {
    feedbackMessages.push(
      'Check the sequence of your physiological causal chain—trace the disturbance from initial trigger to patient symptoms.'
    );
  }

  if (!reasoningAdequate) {
    feedbackMessages.push(
      'Expand your physiological explanation, explain why an alternative hypothesis is less supported, and note remaining clinical uncertainties.'
    );
  }

  let score = 0;
  if (diagnosisCorrect) score += 30;
  if (hasKeyEvidence) score += 20;
  else if (evidenceCountMet) score += 10;
  if (anatomyMatched) score += 15;
  if (causalChainCorrect) score += 20;
  if (reasoningAdequate) score += 15;

  const passed =
    diagnosisCorrect && hasKeyEvidence && anatomyMatched && causalChainCorrect && reasoningAdequate;

  const mentorGuidance = passed
    ? 'Strong scientific synthesis. You are ready to present your findings at Grand Rounds.'
    : 'Medical investigation is iterative. Revise the sections highlighted above using your Evidence Board and lab interpretations—the diagnosis remains yours to prove.';

  return {
    passed,
    score,
    diagnosisCorrect,
    evidenceCountMet,
    relevantEvidenceCount: relevantSelected.length,
    anatomyMatched,
    causalChainCorrect,
    reasoningAdequate,
    feedbackMessages,
    mentorGuidance,
  };
}

export function createInitialCaseProgress(): CaseProgressState {
  return {
    currentStage: 1,
    highestStageReached: 1,
    askedQuestionIds: [],
    inspectedTermIds: [],
    wordBuilderSolved: false,
    inspectedStructureIds: [],
    anatomyChallengeSolved: false,
    completedLessonIds: [],
    orderedLabIds: [],
    evidenceBoard: {},
    completed: false,
  };
}

export function createInitialPlayerProgress(): PlayerProgress {
  return {
    investigatorName: 'Young Medical Investigator',
    scienceLevel: 'foundation',
    soundEnabled: false,
    activeCaseId: 'case-001',
    xp: 0,
    mastery: {
      'Medical terminology': 10,
      Anatomy: 10,
      Physiology: 10,
      'Cell biology': 10,
      Biochemistry: 10,
      Pathology: 10,
      'Laboratory interpretation': 10,
      'Evidence-based reasoning': 10,
      'Medical ethics': 15,
      'Research literacy': 10,
    },
    unlockedAchievements: [],
    termReviewTimestamps: {},
    cases: {
      'case-001': createInitialCaseProgress(),
      'case-002': createInitialCaseProgress(),
      'case-003': createInitialCaseProgress(),
    },
  };
}

export function recalculateProgressMetrics(progress: PlayerProgress): PlayerProgress {
  const caseList = Object.values(progress.cases);
  const c1 = progress.cases['case-001'];
  const c2 = progress.cases['case-002'];
  const c3 = progress.cases['case-003'];

  const totalQuestions = caseList.reduce((sum, c) => sum + c.askedQuestionIds.length, 0);
  const uniqueTerms = new Set(caseList.flatMap((c) => c.inspectedTermIds));
  const wordBuildersSolved = caseList.filter((c) => c.wordBuilderSolved).length;
  const anatomyChallenges = caseList.filter((c) => c.anatomyChallengeSolved).length;
  const totalStructures = caseList.reduce((sum, c) => sum + c.inspectedStructureIds.length, 0);
  const totalLessons = caseList.reduce((sum, c) => sum + c.completedLessonIds.length, 0);
  const totalLabs = caseList.reduce((sum, c) => sum + c.orderedLabIds.length, 0);
  const totalEvidencePlaced = caseList.reduce(
    (sum, c) => sum + Object.keys(c.evidenceBoard).length,
    0
  );
  const completedCount = caseList.filter((c) => c.completed).length;

  const xp =
    totalQuestions * 15 +
    uniqueTerms.size * 12 +
    wordBuildersSolved * 40 +
    anatomyChallenges * 50 +
    totalStructures * 10 +
    totalLessons * 35 +
    totalLabs * 20 +
    totalEvidencePlaced * 15 +
    completedCount * 200;

  const clampPct = (val: number) => Math.max(10, Math.min(100, Math.round(val)));

  const mastery: Record<MasteryCategory, number> = {
    'Medical terminology': clampPct(10 + uniqueTerms.size * 3.5 + wordBuildersSolved * 12),
    Anatomy: clampPct(10 + totalStructures * 4 + anatomyChallenges * 18),
    Physiology: clampPct(10 + totalLessons * 5 + completedCount * 12),
    'Cell biology': clampPct(10 + totalLessons * 4.5 + (c1?.completed ? 12 : 0) + (c3?.completed ? 15 : 0)),
    Biochemistry: clampPct(10 + ((c1?.completedLessonIds.length ?? 0) + (c3?.completedLessonIds.length ?? 0)) * 6),
    Pathology: clampPct(10 + completedCount * 24 + totalLabs * 2),
    'Laboratory interpretation': clampPct(10 + totalLabs * 5 + completedCount * 10),
    'Evidence-based reasoning': clampPct(10 + totalEvidencePlaced * 4 + completedCount * 14),
    'Medical ethics': clampPct(15 + totalQuestions * 3 + completedCount * 15),
    'Research literacy': clampPct(10 + totalLessons * 4 + completedCount * 12),
  };

  const unlocked = new Set(progress.unlockedAchievements);
  if (completedCount >= 1) unlocked.add('first-case-solved');
  if (uniqueTerms.size >= 10 && wordBuildersSolved >= 1) unlocked.add('master-medical-language');
  if (c1?.completed && c1.orderedLabIds.length >= 2) unlocked.add('blood-cell-investigator');
  if (anatomyChallenges >= 2) unlocked.add('anatomy-architect');
  if (totalEvidencePlaced >= 8) unlocked.add('evidence-detective');
  if (totalLessons >= 8) unlocked.add('cellular-scientist');
  if (c2?.completed) unlocked.add('future-surgeon');
  if (c1?.completed && c2?.completed && c3?.completed) unlocked.add('grand-rounds-scholar');

  return {
    ...progress,
    xp,
    mastery,
    unlockedAchievements: Array.from(unlocked),
  };
}

export function getNextSpacedRepetitionTerms(
  allTerms: MedicalTerm[],
  termReviewTimestamps: Record<string, number>,
  nowMs: number
): MedicalTerm[] {
  return [...allTerms].sort((a, b) => {
    const dueA = termReviewTimestamps[a.id] ?? 0;
    const dueB = termReviewTimestamps[b.id] ?? 0;
    const overdueA = dueA <= nowMs ? 0 : 1;
    const overdueB = dueB <= nowMs ? 0 : 1;
    if (overdueA !== overdueB) return overdueA - overdueB;
    return dueA - dueB;
  });
}
