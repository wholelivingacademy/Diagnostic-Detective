import React, { useState } from 'react';
import { MentorProfile } from '../../types/game';

interface MentorCardProps {
  mentor: MentorProfile;
  note?: string;
  compact?: boolean;
}

export const MentorCard: React.FC<MentorCardProps> = ({ mentor, note, compact = false }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="flex items-start gap-4 rounded-xl border border-slate-800 bg-[#0F172A] p-4">
      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-slate-700 bg-slate-800">
        {!imgFailed ? (
          <img
            src={mentor.portraitUrl}
            alt={mentor.name}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-slate-800 text-sm font-semibold text-teal-300">
            {mentor.name
              .split(' ')
              .slice(1)
              .map((n) => n[0])
              .join('')}
          </div>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-slate-100">{mentor.name}</p>
        <p className="text-xs text-teal-300">{mentor.role}</p>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          {note ?? mentor.guidanceQuote}
        </p>
        {!compact && (
          <p className="mt-2 text-xs leading-relaxed text-slate-400">{mentor.philosophy}</p>
        )}
      </div>
    </div>
  );
};
