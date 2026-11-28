/**
 * Versioned local progress storage for Eythen's Math Quest.
 * Progress lives in browser localStorage; there is no backend in the first release.
 */

export type ActivityStatus = "not-started" | "in-progress" | "completed";

export interface ActivityProgress {
  status: ActivityStatus;
  attempts: number;
  hintsUsed: number;
  correctAnswers: number;
  completedAt: number | null;
  lastPlayedAt: number | null;
  stars: number;
  points: number;
}

export interface RoundReward {
  stars: number;
  points: number;
  timeBonus: boolean;
}

export interface ProgressState {
  version: 1;
  activities: Record<string, ActivityProgress>;
}

const STORAGE_KEY = "eythen-math-quest:progress:v1";
const PROGRESS_VERSION = 1;

const NOT_STARTED: ActivityProgress = {
  status: "not-started",
  attempts: 0,
  hintsUsed: 0,
  correctAnswers: 0,
  completedAt: null,
  lastPlayedAt: null,
  stars: 0,
  points: 0,
};

export function createEmptyProgress(): ProgressState {
  return { version: PROGRESS_VERSION, activities: {} };
}

export function loadProgress(): ProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createEmptyProgress();
    }
    const parsed = JSON.parse(raw) as ProgressState;
    const isValid =
      parsed !== null &&
      typeof parsed === "object" &&
      parsed.version === PROGRESS_VERSION &&
      parsed.activities !== null &&
      typeof parsed.activities === "object";
    if (!isValid) {
      return createEmptyProgress();
    }
    return { version: PROGRESS_VERSION, activities: parsed.activities };
  } catch {
    // Corrupt or unavailable storage -> start fresh rather than crash the app.
    return createEmptyProgress();
  }
}

export function saveProgress(state: ProgressState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage may be unavailable (private mode, quota); progress just won't persist.
  }
}

export function resetProgress(): ProgressState {
  const empty = createEmptyProgress();
  saveProgress(empty);
  return empty;
}

export function getProgress(state: ProgressState, activityId: string): ActivityProgress {
  const stored = state.activities[activityId];
  if (stored && stored.status) {
    return stored;
  }
  return NOT_STARTED;
}

export function beginActivityProgress(progress: ActivityProgress): ActivityProgress {
  return {
    ...progress,
    status: "in-progress",
    lastPlayedAt: Date.now(),
  };
}

export interface ChallengeResult {
  correct: boolean;
  /** Hints consumed for this attempt. */
  hintsUsed: number;
  /** Whether the learner attempted (submitted an answer) this round. */
  attempted: boolean;
}

export function recordChallengeProgress(
  progress: ActivityProgress,
  result: ChallengeResult,
): ActivityProgress {
  if (!result.attempted) {
    return progress;
  }
  return {
    ...progress,
    status: progress.status === "completed" ? "completed" : "in-progress",
    attempts: progress.attempts + 1,
    hintsUsed: progress.hintsUsed + Math.max(0, result.hintsUsed),
    correctAnswers: progress.correctAnswers + (result.correct ? 1 : 0),
    completedAt: result.correct ? progress.completedAt ?? Date.now() : progress.completedAt,
    lastPlayedAt: Date.now(),
  };
}

export function completeActivityProgress(progress: ActivityProgress, reward?: RoundReward): ActivityProgress {
  const stars = reward?.stars ?? progress.stars;
  const points = reward ? progress.points + reward.points : progress.points;
  return {
    ...progress,
    status: "completed",
    completedAt: Date.now(),
    lastPlayedAt: Date.now(),
    stars,
    points,
  };
}

export function updateProgress(
  state: ProgressState,
  activityId: string,
  updater: (progress: ActivityProgress) => ActivityProgress,
): ProgressState {
  const nextActivity = updater(getProgress(state, activityId));
  return {
    version: PROGRESS_VERSION,
    activities: { ...state.activities, [activityId]: nextActivity },
  };
}
