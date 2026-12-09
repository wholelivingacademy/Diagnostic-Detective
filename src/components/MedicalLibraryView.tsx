import React, { useMemo, useState } from 'react';
import { BookOpen, ExternalLink, RefreshCw, Search } from 'lucide-react';
import { MEDICAL_TERMS } from '../data/terminology';
import { getNextSpacedRepetitionTerms } from '../engine/logic';

interface MedicalLibraryViewProps {
  activeCaseId: string;
  termReviewTimestamps: Record<string, number>;
  onInspectTerm: (termId: string) => void;
  onRecordTermReview: (termId: string, mastered: boolean) => void;
}

const REFERENCE_SOURCES = [
  {
    name: 'OpenStax Anatomy and Physiology 2e',
    org: 'Rice University OpenStax',
    url: 'https://openstax.org/details/books/anatomy-and-physiology-2e',
    topic: 'Human organ systems, blood, cardiovascular, digestive, and endocrine physiology.',
  },
  {
    name: 'OpenStax Biology 2e',
    org: 'Rice University OpenStax',
    url: 'https://openstax.org/details/books/biology-2e',
    topic: 'Cellular respiration, ATP, proteins, homeostasis, and immune biology.',
  },
  {
    name: 'MedlinePlus Medical Encyclopedia',
    org: 'U.S. National Library of Medicine',
    url: 'https://medlineplus.gov/',
    topic: 'Clinical laboratory concepts and evidence-based medical terminology.',
  },
  {
    name: 'National Heart, Lung, and Blood Institute',
    org: 'NIH NHLBI',
    url: 'https://www.nhlbi.nih.gov/',
    topic: 'Anemia, hematology, oxygenation, and cardiopulmonary physiology.',
  },
  {
    name: 'National Institute of Diabetes and Digestive and Kidney Diseases',
    org: 'NIH NIDDK',
    url: 'https://www.niddk.nih.gov/',
    topic: 'Appendicitis, gastrointestinal anatomy, Type 1 diabetes, and renal physiology.',
  },
  {
    name: 'Khan Academy Health & Medicine',
    org: 'Khan Academy',
    url: 'https://www.khanacademy.org/science',
    topic: 'Pre-medical biology, cellular biochemistry, and circulatory physiology.',
  },
];

export const MedicalLibraryView: React.FC<MedicalLibraryViewProps> = ({
  termReviewTimestamps,
  onInspectTerm,
  onRecordTermReview,
}) => {
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [showAnswer, setShowAnswer] = useState(false);

  const categories = useMemo(
    () => ['all', ...Array.from(new Set(MEDICAL_TERMS.map((t) => t.category)))],
    []
  );

  const filteredTerms = MEDICAL_TERMS.filter((t) => {
    if (categoryFilter !== 'all' && t.category !== categoryFilter) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      t.term.toLowerCase().includes(q) ||
      t.definition.toLowerCase().includes(q) ||
      t.roots.toLowerCase().includes(q)
    );
  });

  const spacedQueue = useMemo(
    () => getNextSpacedRepetitionTerms(MEDICAL_TERMS, termReviewTimestamps, Date.now()),
    [termReviewTimestamps]
  );
  const currentCard = spacedQueue[0];

  return (
    <div className="space-y-8">
      <div className="border-b border-slate-800 pb-4">
        <p className="text-xs font-medium text-teal-300">Terminology &amp; Scientific Curriculum</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-50 sm:text-3xl">Medical Library</h1>
        <p className="mt-1 max-w-2xl text-sm text-slate-300">
          Search Greek and Latin clinical terminology, review scientific references, and practice spaced-repetition recall.
        </p>
      </div>

      {/* Spaced Repetition Review Deck */}
      {currentCard && (
        <section className="rounded-xl border border-teal-500/30 bg-[#0F172A] p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-teal-300">
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>Spaced-Repetition Terminology Review</span>
            </div>
            <span className="font-mono-tabular text-xs text-slate-400">
              {MEDICAL_TERMS.length} terms in curriculum
            </span>
          </div>

          <div className="mt-4 rounded-xl border border-slate-800 bg-[#08101E] p-5">
            <p className="text-xs text-slate-400">
              {currentCard.category} · {currentCard.pronunciation}
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-50">{currentCard.term}</h2>
            <p className="mt-1 text-xs text-teal-300">Roots: {currentCard.roots}</p>

            {showAnswer ? (
              <div className="mt-4 space-y-3 border-t border-slate-800 pt-4 text-sm text-slate-200">
                <p>{currentCard.definition}</p>
                <p className="text-xs text-amber-300">
                  Breakdown: {currentCard.prefixesSuffixes}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      onRecordTermReview(currentCard.id, false);
                      setShowAnswer(false);
                    }}
                    className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-xs font-medium text-amber-200 hover:bg-amber-500/20"
                  >
                    Review Again Soon
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onRecordTermReview(currentCard.id, true);
                      setShowAnswer(false);
                    }}
                    className="rounded-lg bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-500"
                  >
                    Confident · Schedule Later
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => setShowAnswer(true)}
                  className="rounded-lg bg-slate-800 px-4 py-2 text-xs font-medium text-slate-100 hover:bg-slate-700"
                >
                  Reveal Clinical Meaning
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Searchable Glossary */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[240px] flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label="Search medical library terms"
              placeholder="Search medical terms, roots, or definitions..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-[#0F172A] py-2.5 pl-9 pr-4 text-sm text-slate-100 placeholder:text-slate-500 focus-visible:outline-2 focus-visible:outline-teal-400"
            />
          </div>

          <select
            aria-label="Filter medical terms by category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-lg border border-slate-700 bg-[#0F172A] px-3 py-2.5 text-sm text-slate-200"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'All Categories' : cat}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTerms.map((term) => (
            <article
              key={term.id}
              className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0F172A] p-4"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="text-teal-300">{term.category}</span>
                  <span className="font-mono-tabular">{term.pronunciation}</span>
                </div>
                <h3 className="mt-1 text-lg font-semibold text-slate-50">{term.term}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {term.definition}
                </p>
                <p className="mt-2 text-[11px] text-slate-400">Roots: {term.roots}</p>
              </div>
              <button
                type="button"
                onClick={() => onInspectTerm(term.id)}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-teal-300 hover:text-teal-200"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open Full Root Breakdown</span>
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Reputable Scientific Sources */}
      <section className="rounded-xl border border-slate-800 bg-[#0F172A] p-6">
        <h2 className="text-lg font-semibold text-slate-100">
          Verified Educational &amp; Scientific References
        </h2>
        <p className="mt-1 text-xs text-slate-400">
          All generated educational medical content should undergo qualified expert review prior to public distribution.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {REFERENCE_SOURCES.map((src) => (
            <a
              key={src.name}
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-lg border border-slate-800 bg-[#08101E] p-3.5 transition-colors hover:border-teal-500/40"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-sm font-semibold text-slate-100 group-hover:text-teal-300">
                  {src.name}
                </span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
              </div>
              <p className="mt-0.5 text-xs text-teal-300">{src.org}</p>
              <p className="mt-1.5 text-xs text-slate-400">{src.topic}</p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};
