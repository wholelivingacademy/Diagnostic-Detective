export type ScienceLevel = 'foundation' | 'advanced' | 'premed';

export type NavArea =
  | 'case-files'
  | 'hospital'
  | 'anatomy-atlas'
  | 'biomedical-lab'
  | 'medical-library'
  | 'evidence-board'
  | 'grand-rounds'
  | 'portfolio';

export type InvestigationStage =
  | 1 // Case Briefing
  | 2 // Patient Interview
  | 3 // Medical Terminology
  | 4 // Interactive Anatomy
  | 5 // Learn the Science
  | 6 // Laboratory Investigation
  | 7 // Evidence Board
  | 8 // Construct Scientific Conclusion
  | 9 // Grand Rounds
  | 10; // Case Mastery & Report

export type EvidenceClassification = 'supporting' | 'contradicting' | 'inconclusive';

export type MasteryCategory =
  | 'Medical terminology'
  | 'Anatomy'
  | 'Physiology'
  | 'Cell biology'
  | 'Biochemistry'
  | 'Pathology'
  | 'Laboratory interpretation'
  | 'Evidence-based reasoning'
  | 'Medical ethics'
  | 'Research literacy';

export interface MentorProfile {
  id: string;
  name: string;
  role: string;
  specialty: string;
  portraitUrl: string;
  philosophy: string;
  guidanceQuote: string;
}

export interface MedicalTerm {
  id: string;
  term: string;
  pronunciation: string;
  definition: string;
  roots: string;
  prefixesSuffixes: string;
  caseConnections: Record<string, string>;
  exampleUsage: string;
  category: string;
  wordParts?: {
    parts: string[];
    distractors: string[];
    hint: string;
  };
}

export interface InterviewQuestion {
  id: string;
  category:
    | 'Onset & Duration'
    | 'Associated Symptoms'
    | 'Medical History'
    | 'Family History'
    | 'Lifestyle & Environment'
    | 'Nutrition & Activity'
    | 'Normal Functioning';
  question: string;
  patientResponse: string;
  clinicalSignificance: string;
  isHighValue: boolean;
  unlockedEvidenceId?: string;
  highlightedTerms?: string[];
}

export interface AnatomyStructure {
  id: string;
  name: string;
  directionOrRegion: string;
  cavity: string;
  tissueType: string;
  bloodSupply: string;
  innervation: string;
  microscopicFeature: string;
  caseRelevance: string;
}

export interface AnatomyChallenge {
  prompt: string;
  targetStructureId: string;
  pathwayPrompt: string;
  correctPathwayOrder: string[];
  explanation: string;
}

export interface ScienceSourceLink {
  title: string;
  organization: string;
  url: string;
}

export interface ScienceLesson {
  id: string;
  number: number;
  title: string;
  discipline: string;
  summary: string;
  levels: {
    foundation: string;
    advanced: string;
    premed: string;
  };
  keyTerms: string[];
  interactiveLabId?: string;
  applicationQuestion: {
    prompt: string;
    options: string[];
    correctIndex: number;
    explanation: string;
    hint: string;
  };
  sources: ScienceSourceLink[];
}

export interface LabTest {
  id: string;
  name: string;
  category: 'Blood Chemistry' | 'Hematology' | 'Physiology' | 'Imaging & Microbiology';
  measures: string;
  unit: string;
  referenceInterval: string;
  referenceContextNote: string;
  patientResult: string;
  isAbnormal: boolean;
  isHighYield: boolean;
  scientificInterpretation: string;
  limitations: string;
  unlockedEvidenceId?: string;
}

export interface EvidenceItem {
  id: string;
  source: 'Patient Statement' | 'Symptom' | 'Clinical Observation' | 'Laboratory Result' | 'Anatomy' | 'Science Concept';
  title: string;
  detail: string;
  caseId: string;
}

export interface HypothesisOption {
  id: string;
  name: string;
  summary: string;
  isIntendedDiagnosis: boolean;
  expectedEvidenceIds: string[];
  contradictingEvidenceIds: string[];
  whyLessSupported?: string;
}

export interface CausalChainSpec {
  prompt: string;
  stepsInOrder: string[];
  compensatoryNote: string;
}

export interface ConclusionSubmission {
  diagnosisId: string;
  selectedEvidenceIds: string[];
  selectedStructureIds: string[];
  mechanismExplanation: string;
  causalChainOrder: string[];
  alternativeComparisonId: string;
  alternativeReasoning: string;
  remainingUncertainties: string;
  confidenceRating: number; // 1-5
}

export interface ConclusionEvaluation {
  passed: boolean;
  score: number; // 0-100
  diagnosisCorrect: boolean;
  evidenceCountMet: boolean;
  relevantEvidenceCount: number;
  anatomyMatched: boolean;
  causalChainCorrect: boolean;
  reasoningAdequate: boolean;
  feedbackMessages: string[];
  mentorGuidance: string;
}

export interface GrandRoundsReview {
  mentorId: string;
  openingStatement: string;
  intendedDiagnosisLabel: string;
  evidenceSummary: string;
  normalPhysiology: string;
  diseaseMechanism: string;
  competingExplanationsNote: string;
  additionalInfoNeeded: string;
  specialistsInvolved: string[];
  surgicalOrSafetyNote: string;
  reviewTopics: string[];
}

export interface CaseDefinition {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  specialty: string;
  bodySystem: 'Hematology & Cardiopulmonary' | 'Gastrointestinal & Surgery' | 'Endocrine & Renal';
  difficulty: 'Intermediate' | 'Advanced' | 'Pre-Med Honors';
  leadMentorId: string;
  patient: {
    name: string;
    age: number;
    pronouns: string;
    background: string;
    chiefComplaint: string;
    vitals: {
      heartRate: string;
      bloodPressure: string;
      respiratoryRate: string;
      temperature: string;
      spo2: string;
    };
    briefingNarrative: string[];
    mysteryPrompt: string;
  };
  interviewQuestions: InterviewQuestion[];
  caseTermIds: string[];
  wordBuilderTermId: string;
  anatomyDiagramType: 'cardiopulmonary' | 'abdominal' | 'endocrine';
  anatomyStructures: AnatomyStructure[];
  anatomyChallenge: AnatomyChallenge;
  scienceLessons: ScienceLesson[];
  labTests: LabTest[];
  evidenceItems: EvidenceItem[];
  hypotheses: HypothesisOption[];
  causalChain: CausalChainSpec;
  expectedStructureIds: string[];
  grandRounds: GrandRoundsReview;
}

export interface UpcomingCaseSummary {
  id: string;
  number: string;
  title: string;
  bodySystem: string;
  specialty: string;
  difficulty: 'Intermediate' | 'Advanced' | 'Pre-Med Honors';
  teaserSymptom: string;
  leadMentorId: string;
}

export interface EvidenceAssignment {
  hypothesisId: string;
  classification: EvidenceClassification;
}

export interface CaseProgressState {
  currentStage: InvestigationStage;
  highestStageReached: InvestigationStage;
  askedQuestionIds: string[];
  inspectedTermIds: string[];
  wordBuilderSolved: boolean;
  inspectedStructureIds: string[];
  anatomyChallengeSolved: boolean;
  completedLessonIds: string[];
  orderedLabIds: string[];
  evidenceBoard: Record<string, EvidenceAssignment>; // evidenceId -> assignment
  lastSubmission?: ConclusionSubmission;
  lastEvaluation?: ConclusionEvaluation;
  completed: boolean;
  completedAt?: string;
}

export interface AchievementDefinition {
  id: string;
  title: string;
  description: string;
  criterionLabel: string;
}

export interface PlayerProgress {
  investigatorName: string;
  scienceLevel: ScienceLevel;
  soundEnabled: boolean;
  activeCaseId: string;
  xp: number;
  mastery: Record<MasteryCategory, number>;
  unlockedAchievements: string[];
  termReviewTimestamps: Record<string, number>; // termId -> nextDueMs
  cases: Record<string, CaseProgressState>;
}
