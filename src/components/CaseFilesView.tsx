import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, FolderOpen, Lock } from 'lucide-react';
import { PLAYABLE_CASES } from '../data/cases';
import { UPCOMING_CASES } from '../data/cases/upcomingCases';
import { getMentorById } from '../data/mentors';
import { CaseProgressState } from '../types/game';

interface CaseFilesViewProps {
  activeCaseId: string;
  caseProgressMap: Record<string, CaseProgressState>;
  onSelectCase: (caseId: string) => void;
}

export const CaseFilesView: React.FC<CaseFilesViewProps> = ({
  activeCaseId,
  caseProgressMap,
  onSelectCase,
}) => {
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');
  const [specialtyFilter, setSpecialtyFilter] = useState<string>('all');

  const filteredPlayable = PLAYABLE_CASES.filter((c) => {
    if (difficultyFilter !== 'all' && c.difficulty !== difficultyFilter) return false;
    if (specialtyFilter !== 'all' && !c.specialty.toLowerCase().includes(specialtyFilter)) return false;
    return true;
  });

  const filteredUpcoming = UPCOMING_CASES.filter((c) => {
    if (difficultyFilter !== 'all' && c.difficulty !== difficultyFilter) return false;
    if (specialtyFilter !== 'all' && !c.specialty.toLowerCase().includes(specialtyFilter)) return false;
    return true;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <p className="text-xs font-medium text-teal-300">Teaching Hospital Case Archive</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-50 sm:text-3xl">
            Clinical Case Files
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-300">
            Select an active investigation to interview the patient, explore anatomy, examine lab specimens, and defend your reasoning at Grand Rounds.
          </p>
        </div>

        {/* Interactive Filter Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-[#0F172A] p-1">
            {(['all', 'Intermediate', 'Advanced', 'Pre-Med Honors'] as const).map((diff) => (
              <button
                key={diff}
                type="button"
                onClick={() => setDifficultyFilter(diff)}
                className={`whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  difficultyFilter === diff
                    ? 'bg-teal-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {diff === 'all' ? 'All Levels' : diff}
              </button>
            ))}
          </div>

          <select
            aria-label="Filter cases by specialty"
            value={specialtyFilter}
            onChange={(e) => setSpecialtyFilter(e.target.value)}
            className="rounded-lg border border-slate-700 bg-[#0F172A] px-3 py-2 text-xs font-medium text-slate-200 focus-visible:outline-2 focus-visible:outline-teal-400"
          >
            <option value="all">All Specialties</option>
            <option value="hematology">Hematology &amp; Sports</option>
            <option value="surgery">General Surgery</option>
            <option value="endocrinology">Endocrinology</option>
            <option value="pulmonology">Pulmonology</option>
            <option value="infectious">Infectious Diseases</option>
          </select>
        </div>
      </div>

      {/* Playable Cases */}
      <section aria-labelledby="active-cases-heading">
        <div className="mb-4 flex items-center gap-2">
          <FolderOpen className="h-4 w-4 text-teal-400" aria-hidden="true" />
          <h2 id="active-cases-heading" className="text-lg font-semibold text-slate-100">
            Active Clinical Investigations ({filteredPlayable.length})
          </h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {filteredPlayable.map((c) => {
            const state = caseProgressMap[c.id];
            const mentor = getMentorById(c.leadMentorId);
            const isActive = c.id === activeCaseId;
            const stagePct = state?.completed ? 100 : Math.round(((state?.highestStageReached ?? 1) / 10) * 100);

            return (
              <article
                key={c.id}
                className={`flex flex-col justify-between rounded-xl border p-5 transition-colors ${
                  isActive
                    ? 'border-teal-500/60 bg-[#0F1D32]'
                    : 'border-slate-800 bg-[#0F172A] hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <span className="font-mono-tabular font-semibold text-teal-300">
                      Case {c.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{c.specialty}</span>
                    <span aria-hidden="true">·</span>
                    <span>{c.difficulty}</span>
                  </div>

                  <h3 className="mt-2 text-xl font-semibold text-slate-50">{c.title}</h3>
                  <p className="mt-1 text-sm text-slate-300">{c.subtitle}</p>

                  <div className="mt-4 rounded-lg border border-slate-800/80 bg-[#08101E] p-3 text-xs text-slate-300">
                    <p className="font-semibold text-slate-100">
                      Patient: {c.patient.name}, age {c.patient.age}
                    </p>
                    <p className="mt-1 line-clamp-3 leading-relaxed text-slate-400">
                      {c.patient.chiefComplaint}
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="flex items-center gap-2.5 text-xs text-slate-300">
                    <img
                      src={mentor.portraitUrl}
                      alt={mentor.name}
                      referrerPolicy="no-referrer"
                      className="h-8 w-8 rounded-full border border-slate-700 object-cover"
                    />
                    <span>
                      Supervisor: <strong className="font-medium text-slate-100">{mentor.name}</strong>
                    </span>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400">
                        {state?.completed ? (
                          <span className="inline-flex items-center gap-1 text-emerald-300">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Case Completed
                          </span>
                        ) : (
                          `Stage ${state?.currentStage ?? 1} of 10`
                        )}
                      </span>
                      <span className="font-mono-tabular text-slate-300">{stagePct}%</span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        className="h-full bg-teal-500 transition-all"
                        style={{ width: `${stagePct}%` }}
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectCase(c.id)}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-500 focus-visible:outline-2 focus-visible:outline-teal-400"
                  >
                    <span>
                      {state?.completed
                        ? 'Review / Replay Case'
                        : (state?.highestStageReached ?? 1) > 1
                          ? 'Continue Investigation'
                          : 'Open Case File'}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Expandable Future Cases */}
      <section aria-labelledby="upcoming-cases-heading">
        <div className="mb-4 flex items-center gap-2">
          <Clock className="h-4 w-4 text-amber-400" aria-hidden="true" />
          <h2 id="upcoming-cases-heading" className="text-lg font-semibold text-slate-100">
            Upcoming Fellowship Rotations ({filteredUpcoming.length})
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredUpcoming.map((uc) => (
            <article
              key={uc.id}
              className="flex flex-col justify-between rounded-xl border border-slate-800/80 bg-[#0B1322] p-4"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono-tabular">
                    Case {uc.number} · {uc.specialty}
                  </span>
                  <span className="inline-flex items-center gap-1 text-amber-300">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    Upcoming
                  </span>
                </div>
                <h3 className="mt-1.5 text-base font-semibold text-slate-100">{uc.title}</h3>
                <p className="mt-1 text-xs text-slate-400">
                  {uc.bodySystem} · {uc.difficulty}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                  {uc.teaserSymptom}
                </p>
              </div>
              <p className="mt-3 border-t border-slate-800/80 pt-2.5 text-[11px] text-slate-400">
                Faculty Lead: {getMentorById(uc.leadMentorId).name}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
