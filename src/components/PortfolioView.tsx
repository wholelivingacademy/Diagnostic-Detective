import React, { useState } from 'react';
import { Award, Download, Printer, RotateCcw } from 'lucide-react';
import { PLAYABLE_CASES } from '../data/cases';
import { ACHIEVEMENTS, MASTERY_CATEGORIES } from '../engine/logic';
import { PlayerProgress } from '../types/game';

interface PortfolioViewProps {
  progress: PlayerProgress;
  onUpdateName: (name: string) => void;
  onResetProgress: () => void;
  onOpenCase: (caseId: string) => void;
}

export const PortfolioView: React.FC<PortfolioViewProps> = ({
  progress,
  onUpdateName,
  onResetProgress,
  onOpenCase,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  const completedCases = PLAYABLE_CASES.filter((c) => progress.cases[c.id]?.completed);

  const handleDownloadCaseReport = (caseId: string) => {
    const c = PLAYABLE_CASES.find((item) => item.id === caseId);
    const state = progress.cases[caseId];
    if (!c || !state) return;

    const lines = [
      'DIAGNOSTIC DETECTIVE: EDUCATIONAL CASE REPORT',
      '==============================================',
      `Investigator: ${progress.investigatorName}`,
      `Case ${c.number}: ${c.title}`,
      `Patient (Fictional): ${c.patient.name}, age ${c.patient.age}`,
      `Intended Diagnosis: ${c.grandRounds.intendedDiagnosisLabel}`,
      `Completion Date: ${state.completedAt ?? 'In Progress'}`,
      '',
      '--- PATIENT HISTORY & INTERVIEW ---',
      `Questions Investigated: ${state.askedQuestionIds.length} / ${c.interviewQuestions.length}`,
      '',
      '--- LABORATORY DATA (SIMULATED EDUCATIONAL VALUES) ---',
      ...c.labTests
        .filter((l) => state.orderedLabIds.includes(l.id))
        .map((l) => `* ${l.name}: ${l.patientResult} (Ref: ${l.referenceInterval})`),
      '',
      '--- SCIENTIFIC REASONING SUBMITTED ---',
      `Mechanism Explanation: ${state.lastSubmission?.mechanismExplanation ?? 'Not recorded'}`,
      `Alternative Compared: ${state.lastSubmission?.alternativeReasoning ?? 'Not recorded'}`,
      `Remaining Uncertainties: ${state.lastSubmission?.remainingUncertainties ?? 'Not recorded'}`,
      '',
      '--- GRAND ROUNDS SUMMARY ---',
      c.grandRounds.diseaseMechanism,
      '',
      '--- SUGGESTED REVIEW TOPICS ---',
      ...c.grandRounds.reviewTopics.map((t) => `* ${t}`),
      '',
      'Disclaimer: Fictional educational case study only. Does not qualify users to diagnose or treat real patients.',
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `diagnostic-detective-${c.id}-report.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <p className="text-xs font-medium text-teal-300">Young Medical Investigators Fellowship</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-50 sm:text-3xl">
            My Medical Portfolio
          </h1>
          <p className="mt-1 text-sm text-slate-300">
            Track scientific mastery across ten biomedical disciplines, earned distinctions, and completed Grand Rounds reports.
          </p>
        </div>

        <div className="no-print flex items-center gap-3">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-rose-500/50 hover:text-rose-200"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Progress</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 rounded-lg border border-rose-500/40 bg-rose-950/30 px-3 py-1.5 text-xs">
              <span className="text-rose-200">Reset all local progress?</span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="rounded bg-rose-600 px-2.5 py-1 font-semibold text-white hover:bg-rose-500"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded border border-slate-700 px-2.5 py-1 text-slate-300"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Investigator Summary Row */}
      <section className="grid gap-4 sm:grid-cols-4">
        <div className="rounded-xl border border-slate-800 bg-[#0F172A] p-4 sm:col-span-2">
          <label htmlFor="investigator-name" className="text-xs font-medium text-slate-400">
            Investigator Name (used on printed case reports)
          </label>
          <input
            id="investigator-name"
            type="text"
            value={progress.investigatorName}
            onChange={(e) => onUpdateName(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#08101E] px-3 py-2 text-sm font-medium text-slate-100 focus-visible:outline-2 focus-visible:outline-teal-400"
          />
        </div>
        <div className="rounded-xl border border-slate-800 bg-[#0F172A] p-4">
          <p className="text-xs text-slate-400">Scientific Experience</p>
          <p className="mt-1 font-mono-tabular text-2xl font-bold text-teal-300">
            {progress.xp} XP
          </p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-[#0F172A] p-4">
          <p className="text-xs text-slate-400">Cases Solved</p>
          <p className="mt-1 font-mono-tabular text-2xl font-bold text-amber-300">
            {completedCases.length} / {PLAYABLE_CASES.length}
          </p>
        </div>
      </section>

      {/* 10 Mastery Categories */}
      <section className="rounded-xl border border-slate-800 bg-[#0F172A] p-6">
        <h2 className="text-lg font-semibold text-slate-100">
          Biomedical &amp; Clinical Mastery Profile
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {MASTERY_CATEGORIES.map((category) => {
            const pct = progress.mastery[category] ?? 10;
            return (
              <div key={category} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-200">{category}</span>
                  <span className="font-mono-tabular text-teal-300">{pct}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full bg-teal-500 transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Achievements */}
      <section className="rounded-xl border border-slate-800 bg-[#0F172A] p-6">
        <div className="flex items-center gap-2">
          <Award className="h-5 w-5 text-amber-400" aria-hidden="true" />
          <h2 className="text-lg font-semibold text-slate-100">
            Fellowship Distinctions ({progress.unlockedAchievements.length} / {ACHIEVEMENTS.length})
          </h2>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ACHIEVEMENTS.map((ach) => {
            const unlocked = progress.unlockedAchievements.includes(ach.id);
            return (
              <div
                key={ach.id}
                className={`rounded-xl border p-4 ${
                  unlocked
                    ? 'border-amber-400/50 bg-amber-950/20'
                    : 'border-slate-800 bg-[#08101E] opacity-70'
                }`}
              >
                <p className="text-xs font-medium text-amber-300">
                  {unlocked ? 'Earned' : 'Locked'}
                </p>
                <h3 className="mt-1 text-sm font-semibold text-slate-100">{ach.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">{ach.description}</p>
                <p className="mt-2 text-[11px] text-slate-400">{ach.criterionLabel}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Completed Case Reports */}
      <section className="rounded-xl border border-slate-800 bg-[#0F172A] p-6">
        <h2 className="text-lg font-semibold text-slate-100">Completed Case Reports</h2>
        {completedCases.length === 0 ? (
          <p className="mt-2 text-sm text-slate-400">
            No cases completed yet. Complete Stage 10 in any Teaching Hospital investigation to archive your scientific report here.
          </p>
        ) : (
          <div className="mt-4 space-y-3">
            {completedCases.map((c) => (
              <div
                key={c.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-800 bg-[#08101E] p-4"
              >
                <div>
                  <p className="text-xs text-teal-300">
                    Case {c.number} · {c.grandRounds.intendedDiagnosisLabel}
                  </p>
                  <p className="text-base font-semibold text-slate-100">{c.title}</p>
                </div>
                <div className="no-print flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleDownloadCaseReport(c.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download Report</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800"
                  >
                    <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Print</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenCase(c.id)}
                    className="rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-teal-500"
                  >
                    Open Case
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
