import { createInitialCaseProgress, createInitialPlayerProgress } from '../engine/logic';
import { PlayerProgress } from '../types/game';

const STORAGE_KEY = 'diagnostic_detective_progress_v1';

export function loadProgress(): PlayerProgress {
  if (typeof window === 'undefined') {
    return createInitialPlayerProgress();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialPlayerProgress();
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    const base = createInitialPlayerProgress();

    return {
      ...base,
      ...parsed,
      mastery: {
        ...base.mastery,
        ...(parsed.mastery ?? {}),
      },
      cases: {
        'case-001': { ...createInitialCaseProgress(), ...(parsed.cases?.['case-001'] ?? {}) },
        'case-002': { ...createInitialCaseProgress(), ...(parsed.cases?.['case-002'] ?? {}) },
        'case-003': { ...createInitialCaseProgress(), ...(parsed.cases?.['case-003'] ?? {}) },
      },
      unlockedAchievements: Array.isArray(parsed.unlockedAchievements) ? parsed.unlockedAchievements : [],
      termReviewTimestamps: parsed.termReviewTimestamps ?? {},
    };
  } catch {
    return createInitialPlayerProgress();
  }
}

export function saveProgress(progress: PlayerProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearProgress(): PlayerProgress {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }
  return createInitialPlayerProgress();
}
