import React from 'react';
import { BookOpen } from 'lucide-react';
import { getTermById } from '../../data/terminology';

interface TermButtonProps {
  termId: string;
  label?: string;
  inspected?: boolean;
  onInspectTerm: (termId: string) => void;
}

export const TermButton: React.FC<TermButtonProps> = ({
  termId,
  label,
  inspected = false,
  onInspectTerm,
}) => {
  const term = getTermById(termId);
  if (!term) {
    return <span>{label ?? termId}</span>;
  }

  return (
    <button
      type="button"
      onClick={() => onInspectTerm(termId)}
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 ${
        inspected
          ? 'border-teal-500/40 bg-teal-500/10 text-teal-200 hover:bg-teal-500/20'
          : 'border-amber-500/40 bg-amber-500/10 text-amber-200 hover:bg-amber-500/20'
      }`}
      title={`Inspect medical term: ${term.term}`}
    >
      <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{label ?? term.term}</span>
    </button>
  );
};
