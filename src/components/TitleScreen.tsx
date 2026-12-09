import React, { useEffect } from 'react';
import { ArrowRight, Stethoscope } from 'lucide-react';
import { MENTORS } from '../data/mentors';

interface TitleScreenProps {
  hasSavedProgress: boolean;
  onStart: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({ hasSavedProgress, onStart }) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'BUTTON' || tag === 'A' || tag === 'INPUT') return;
        e.preventDefault();
        onStart();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onStart]);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#08111E] text-slate-100">
      {/* Full-bleed atmospheric teaching hospital photograph */}
      <img
        src="/src/assets/images/title_hospital_corridor_1796415477573.jpg"
        alt="International teaching hospital research corridor at dusk"
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#08111E] via-[#08111E]/90 to-[#08111E]/40"
        aria-hidden="true"
      />

      <main className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col justify-between px-6 py-10 sm:px-10 lg:py-14">
        {/* Top Wordmark Lockup */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <svg
              viewBox="0 0 40 40"
              className="h-10 w-10 shrink-0"
              aria-hidden="true"
            >
              <rect
                x="2"
                y="2"
                width="36"
                height="36"
                rx="9"
                fill="#0F172A"
                stroke="#14B8A6"
                strokeWidth="2"
              />
              <path
                d="M12,21 L17,21 L20,13 L23,27 L26,18 L29,21"
                fill="none"
                stroke="#2DD4BF"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="29" cy="12" r="2.2" fill="#F59E0B" />
            </svg>
            <span className="text-sm font-semibold tracking-wide text-slate-200">
              Young Medical Investigators Program
            </span>
          </div>
          <span className="hidden font-mono-tabular text-xs text-slate-400 sm:inline">
            Pre-Medical Clinical Reasoning Fellowship
          </span>
        </div>

        {/* Left Negative-Space Hero Composition */}
        <div className="my-auto max-w-2xl py-10">
          <p className="text-sm font-medium text-teal-300">
            Teaching Hospital Simulation · Ages 12–18 &amp; Pre-Med
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl">
            Diagnostic Detective
          </h1>
          <p className="mt-2 font-serif-editorial text-xl italic text-amber-300 sm:text-2xl">
            The Science of Medical Mysteries — Every symptom is a clue.
          </p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300">
            Step onto the clinical floor alongside surgeons, hematologists, radiologists, and
            biomedical researchers. Interview patients, decode medical terminology, explore
            anatomical structures, interpret laboratory evidence, and defend your scientific
            reasoning at Grand Rounds.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              data-start="true"
              onClick={onStart}
              className="inline-flex items-center gap-2.5 rounded-xl bg-teal-600 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-teal-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
            >
              <Stethoscope className="h-5 w-5" aria-hidden="true" />
              <span>
                {hasSavedProgress ? 'Resume Teaching Hospital' : 'Enter Teaching Hospital'}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="text-xs text-slate-400">
              Press Enter or Space to begin · Educational simulation only
            </span>
          </div>

          {/* Mentor Faculty Strip */}
          <div className="mt-10 border-t border-slate-800/90 pt-6">
            <p className="text-xs font-medium text-slate-400">Supervising Teaching Faculty</p>
            <div className="mt-3 flex flex-wrap items-center gap-4">
              {MENTORS.map((m) => (
                <div key={m.id} className="flex items-center gap-2.5">
                  <img
                    src={m.portraitUrl}
                    alt={m.name}
                    referrerPolicy="no-referrer"
                    className="h-9 w-9 rounded-full border border-slate-700 object-cover"
                  />
                  <div className="text-xs">
                    <p className="font-semibold text-slate-200">{m.name}</p>
                    <p className="text-slate-400">{m.specialty.split('&')[0].trim()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Quiet Educational Disclaimer */}
        <p className="text-xs text-slate-400">
          Press Enter to start · Uses fictional patient records and simulated educational data · Does not diagnose or treat real medical conditions.
        </p>
      </main>
    </div>
  );
};
