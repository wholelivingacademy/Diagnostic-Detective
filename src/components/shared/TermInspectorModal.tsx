import React from 'react';
import { BookOpen, X } from 'lucide-react';
import { getTermById } from '../../data/terminology';

interface TermInspectorModalProps {
  termId: string | null;
  activeCaseId: string;
  onClose: () => void;
}

export const TermInspectorModal: React.FC<TermInspectorModalProps> = ({
  termId,
  activeCaseId,
  onClose,
}) => {
  if (!termId) return null;
  const term = getTermById(termId);
  if (!term) return null;

  const caseConnection =
    term.caseConnections[activeCaseId] ??
    Object.values(term.caseConnections)[0] ??
    'Essential clinical vocabulary across hospital medicine.';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="term-modal-title"
    >
      <div className="w-full max-w-xl rounded-xl border border-slate-700/80 bg-[#0F172A] p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-teal-300">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>{term.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">{term.pronunciation}</span>
            </div>
            <h2 id="term-modal-title" className="mt-1 text-2xl font-semibold text-slate-50">
              {term.term}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${term.term} definition`}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-teal-400"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-200">
          <div>
            <h3 className="text-xs font-semibold tracking-wide text-slate-400">
              Clinical Definition
            </h3>
            <p className="mt-1 text-base text-slate-100">{term.definition}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3.5">
              <h3 className="text-xs font-semibold text-teal-300">Greek / Latin Roots</h3>
              <p className="mt-1 text-slate-200">{term.roots}</p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3.5">
              <h3 className="text-xs font-semibold text-amber-300">Prefixes &amp; Suffixes</h3>
              <p className="mt-1 text-slate-200">{term.prefixesSuffixes}</p>
            </div>
          </div>

          <div className="rounded-lg border border-teal-500/30 bg-teal-950/30 p-3.5">
            <h3 className="text-xs font-semibold text-teal-300">Connection to Case</h3>
            <p className="mt-1 text-slate-100">{caseConnection}</p>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-slate-400">Medical Usage Example</h3>
            <p className="mt-1 font-serif-editorial italic text-slate-300">
              &ldquo;{term.exampleUsage}&rdquo;
            </p>
          </div>
        </div>

        <div className="mt-6 flex justify-end border-t border-slate-800 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-500 focus-visible:outline-2 focus-visible:outline-teal-400"
          >
            Done Reviewing
          </button>
        </div>
      </div>
    </div>
  );
};
