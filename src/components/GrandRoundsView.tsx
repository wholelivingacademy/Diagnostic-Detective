import React from 'react';
import { ArrowRight, Award, Lock, Printer, ShieldAlert, Users } from 'lucide-react';
import { getMentorById } from '../data/mentors';
import { PLAYABLE_CASES } from '../data/cases';
import { CaseDefinition, CaseProgressState } from '../types/game';
import { MentorCard } from './shared/MentorCard';

interface GrandRoundsViewProps {
  activeCase: CaseDefinition;
  caseProgress: CaseProgressState;
  caseProgressMap: Record<string, CaseProgressState>;
  onGoToStage8: () => void;
  onGoToMasteryReport: () => void;
  onSelectCaseForRounds: (caseId: string) => void;
}

export const GrandRoundsView: React.FC<GrandRoundsViewProps> = ({
  activeCase,
  caseProgress,
  caseProgressMap,
  onGoToStage8,
  onGoToMasteryReport,
  onSelectCaseForRounds,
}) => {
  const mentor = getMentorById(activeCase.grandRounds.mentorId);
  const canViewDefense = caseProgress.completed || Boolean(caseProgress.lastEvaluation?.passed);

  const solvedCases = PLAYABLE_CASES.filter(
    (c) => caseProgressMap[c.id]?.completed || caseProgressMap[c.id]?.lastEvaluation?.passed
  );

  if (!canViewDefense) {
    return (
      <div className="space-y-6">
        <div className="rounded-xl border border-slate-800 bg-[#0F172A] p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-medium text-amber-300">
            <Lock className="h-4 w-4" aria-hidden="true" />
            <span>Grand Rounds Defense Locked · Diagnosis Protected</span>
          </div>
          <h1 className="mt-2 text-2xl font-bold text-slate-50">
            Grand Rounds Presentation Theater
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
            To preserve scientific inquiry, the supervising physician does not reveal the diagnosis for{' '}
            <strong className="text-slate-100">
              Case {activeCase.number}: {activeCase.title}
            </strong>{' '}
            until you submit and validate your reasoning in Stage 8 (Construct a Scientific Conclusion).
          </p>

          <div className="mt-6">
            <MentorCard
              mentor={mentor}
              note="Gather your clinical interview notes, inspect the anatomy and laboratory values, organize clues on the Evidence Board, and present your scientific conclusion when ready."
            />
          </div>

          <div className="mt-6">
            <button
              type="button"
              onClick={onGoToStage8}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-500"
            >
              <span>Return to Investigation Conclusion</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {solvedCases.length > 0 && (
          <div className="rounded-xl border border-slate-800 bg-[#0F172A] p-6">
            <h2 className="text-base font-semibold text-slate-100">
              Completed Grand Rounds Archives
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {solvedCases.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onSelectCaseForRounds(c.id)}
                  className="rounded-lg border border-teal-500/40 bg-teal-500/10 px-3.5 py-2 text-xs font-medium text-teal-200 hover:bg-teal-500/20"
                >
                  Case {c.number}: {c.title}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  const gr = activeCase.grandRounds;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <p className="text-xs font-medium text-teal-300">
            Grand Rounds Case Review · Case {activeCase.number}
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-50 sm:text-3xl">
            {activeCase.title} — {gr.intendedDiagnosisLabel}
          </h1>
        </div>
        <div className="no-print flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>Print Review</span>
          </button>
          <button
            type="button"
            onClick={onGoToMasteryReport}
            className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-500"
          >
            <Award className="h-4 w-4" aria-hidden="true" />
            <span>Open Mastery &amp; Case Report</span>
          </button>
        </div>
      </div>

      <MentorCard mentor={mentor} note={gr.openingStatement} />

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-xl border border-slate-800 bg-[#0F172A] p-5">
          <h2 className="text-base font-semibold text-teal-300">
            Why the Evidence Supports {gr.intendedDiagnosisLabel}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-200">{gr.evidenceSummary}</p>
        </section>

        <section className="rounded-xl border border-slate-800 bg-[#0F172A] p-5">
          <h2 className="text-base font-semibold text-amber-300">
            Why Competing Explanations Are Less Strongly Supported
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-200">
            {gr.competingExplanationsNote}
          </p>
        </section>

        <section className="rounded-xl border border-slate-800 bg-[#0F172A] p-5">
          <h2 className="text-base font-semibold text-slate-100">Normal Organ Physiology</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">{gr.normalPhysiology}</p>
        </section>

        <section className="rounded-xl border border-slate-800 bg-[#0F172A] p-5">
          <h2 className="text-base font-semibold text-slate-100">
            How Disease Disrupts Physiology
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">{gr.diseaseMechanism}</p>
        </section>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-xl border border-slate-800 bg-[#0F172A] p-5">
          <h2 className="text-base font-semibold text-slate-100">
            Additional Information a Real Physician Would Gather
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">{gr.additionalInfoNeeded}</p>
        </section>

        <section className="rounded-xl border border-slate-800 bg-[#0F172A] p-5">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-teal-400" aria-hidden="true" />
            <h2 className="text-base font-semibold text-slate-100">
              Medical Specialists Involved
            </h2>
          </div>
          <ul className="mt-3 space-y-1.5 text-sm text-slate-300">
            {gr.specialistsInvolved.map((sp) => (
              <li key={sp}>· {sp}</li>
            ))}
          </ul>
        </section>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-950/20 p-4 text-sm text-amber-100">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
        <p>{gr.surgicalOrSafetyNote}</p>
      </div>
    </div>
  );
};
