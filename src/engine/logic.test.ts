import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateOxygenCarryingCapacity,
  calculateOsmoticWaterShift,
  evaluateWordBuilder,
  evaluateConclusionSubmission,
  createInitialPlayerProgress,
  recalculateProgressMetrics,
  getNextSpacedRepetitionTerms,
} from './logic';
import { MEDICAL_TERMS } from '../data/terminology';
import { CASE_001 } from '../data/cases/case001';

test('Oxygen carrying capacity decreases proportionally with hemoglobin even at 98% SpO2', () => {
  const normal = calculateOxygenCarryingCapacity(14.5, 98);
  const maya = calculateOxygenCarryingCapacity(9.8, 98);

  assert.ok(normal.totalO2Content > 18.5);
  assert.ok(maya.totalO2Content < 14);
  assert.ok(maya.percentOfTypical < 75);
  assert.match(maya.clinicalSummary, /SpO2.*normal/i);
});

test('Osmotic water shift triggers above renal threshold ~180 mg/dL', () => {
  const normal = calculateOsmoticWaterShift(95);
  const elias = calculateOsmoticWaterShift(342);

  assert.equal(normal.exceedsRenalThreshold, false);
  assert.equal(normal.estimatedSpilloverMgDl, 0);

  assert.equal(elias.exceedsRenalThreshold, true);
  assert.equal(elias.estimatedSpilloverMgDl, 162);
  assert.equal(elias.osmoticLoadLevel, 'Marked Osmotic Diuresis');
});

test('Word builder validates exact root/suffix order and gives hints on mismatch', () => {
  const microcytic = MEDICAL_TERMS.find((t) => t.id === 'microcytic');
  assert.ok(microcytic && microcytic.wordParts);

  const right = evaluateWordBuilder(microcytic.wordParts.parts, microcytic);
  assert.equal(right.correct, true);

  const wrong = evaluateWordBuilder(['macro-', '-cytic'], microcytic);
  assert.equal(wrong.correct, false);
  assert.match(wrong.feedback, /Hint:/);
});

test('Conclusion evaluation rejects incorrect diagnosis without revealing answer and rewards full reasoning', () => {
  const wrongAttempt = evaluateConclusionSubmission(CASE_001, {
    diagnosisId: 'dehydration',
    selectedEvidenceIds: ['ev-1', 'ev-2'],
    selectedStructureIds: ['bone-marrow'],
    mechanismExplanation: 'Maybe she needs water.',
    causalChainOrder: [],
    alternativeComparisonId: 'inadequate-sleep',
    alternativeReasoning: 'Short note',
    remainingUncertainties: 'None',
    confidenceRating: 4,
  });

  assert.equal(wrongAttempt.passed, false);
  assert.equal(wrongAttempt.diagnosisCorrect, false);
  assert.ok(wrongAttempt.feedbackMessages.length >= 3);

  const intended = CASE_001.hypotheses.find((h) => h.isIntendedDiagnosis)!;
  const fullAttempt = evaluateConclusionSubmission(CASE_001, {
    diagnosisId: intended.id,
    selectedEvidenceIds: intended.expectedEvidenceIds.slice(0, 4),
    selectedStructureIds: CASE_001.expectedStructureIds,
    mechanismExplanation:
      'Low iron stores deplete ferritin and limit heme synthesis, lowering hemoglobin concentration and total oxygen-carrying capacity to exercising muscle.',
    causalChainOrder: CASE_001.causalChain.stepsInOrder,
    alternativeComparisonId: 'eib',
    alternativeReasoning:
      'Exercise-induced bronchoconstriction typically features wheezing or cough and would not explain a hemoglobin of 9.8 g/dL or ferritin of 5 ng/mL.',
    remainingUncertainties:
      'Further evaluation of dietary absorption and menstrual blood loss management by a physician.',
    confidenceRating: 5,
  });

  assert.equal(fullAttempt.passed, true);
  assert.equal(fullAttempt.score, 100);
});

test('Progress recalculation unlocks achievements and increments XP & mastery', () => {
  const progress = createInitialPlayerProgress();
  progress.cases['case-001'].completed = true;
  progress.cases['case-001'].orderedLabIds = ['cbc', 'ferritin', 'spo2'];
  progress.cases['case-001'].completedLessonIds = ['l1', 'l2', 'l3', 'l4', 'l5', 'l6', 'l7', 'l8'];
  progress.cases['case-001'].inspectedTermIds = MEDICAL_TERMS.slice(0, 10).map((t) => t.id);
  progress.cases['case-001'].wordBuilderSolved = true;

  const updated = recalculateProgressMetrics(progress);
  assert.ok(updated.xp > 500);
  assert.ok(updated.unlockedAchievements.includes('first-case-solved'));
  assert.ok(updated.unlockedAchievements.includes('blood-cell-investigator'));
  assert.ok(updated.unlockedAchievements.includes('master-medical-language'));
  assert.ok(updated.unlockedAchievements.includes('cellular-scientist'));
});

test('Spaced repetition prioritizes overdue or unseen terms first', () => {
  const now = 100000;
  const ordered = getNextSpacedRepetitionTerms(
    MEDICAL_TERMS.slice(0, 3),
    {
      [MEDICAL_TERMS[0].id]: now + 50000,
      [MEDICAL_TERMS[1].id]: now - 1000,
    },
    now
  );
  // Term 2 has 0 (unseen), Term 1 is overdue, Term 0 is future
  assert.equal(ordered[0].id, MEDICAL_TERMS[2].id);
  assert.equal(ordered[1].id, MEDICAL_TERMS[1].id);
  assert.equal(ordered[2].id, MEDICAL_TERMS[0].id);
});
