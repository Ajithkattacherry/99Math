/**
 * Versioned local progress for the Spider-Man City revamp.
 *
 * Progress is player-scoped from the start (even though Phase 1 has one local
 * player) so teams and additional profiles can be added later without a
 * storage rewrite. No backend and no student data leave the browser.
 */

import type { StrategyId } from "./strategies";
import type { SuitId } from "./rewards";
import { WEB_POINTS } from "./rewards";

export type MissionStatus = "not-started" | "in-progress" | "completed";

export interface MissionProgress {
  status: MissionStatus;
  attempts: number;
  correct: number;
  hintsUsed: number;
  /** Unique strategy ids tried in this mission. */
  strategiesTried: StrategyId[];
  /** Unique challenge ids that have been explained. */
  explainedChallenges: string[];
  /** Unique challenge ids where a mistake was fixed. */
  mistakeChallenges: string[];
  /** Unique challenge ids solved at least once. */
  completedChallenges: string[];
  lastPlayedAt: number | null;
  completedAt: number | null;
}

export interface PlayerProfile {
  nickname: string;
  suit: SuitId;
  createdAt: number;
}

export interface ProgressState {
  version: 2;
  profile: PlayerProfile;
  webPoints: number;
  /** Reserved for Saturday challenges; the weekly suit unlocks at 1. */
  weeklyChallengeCompletions: number;
  missions: Record<string, MissionProgress>;
}

const STORAGE_KEY = "eythen-spider-quest:progress:v2";
const PROGRESS_VERSION = 2;
const DEFAULT_NICKNAME = "Eythen";

function emptyMission(): MissionProgress {
  return {
    status: "not-started",
    attempts: 0,
    correct: 0,
    hintsUsed: 0,
    strategiesTried: [],
    explainedChallenges: [],
    mistakeChallenges: [],
    completedChallenges: [],
    lastPlayedAt: null,
    completedAt: null,
  };
}

function defaultProfile(): PlayerProfile {
  return {
    nickname: DEFAULT_NICKNAME,
    suit: "classic",
    createdAt: Date.now(),
  };
}

export function createEmptyProgress(): ProgressState {
  return {
    version: PROGRESS_VERSION,
    profile: defaultProfile(),
    webPoints: 0,
    weeklyChallengeCompletions: 0,
    missions: {},
  };
}

function numberOrZero(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

function stringArray(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

function normalizeMission(value: unknown): MissionProgress {
  if (value === null || typeof value !== "object") {
    return emptyMission();
  }
  const record = value as Partial<MissionProgress>;
  const status: MissionStatus =
    record.status === "completed" || record.status === "in-progress" ? record.status : "not-started";
  return {
    status,
    attempts: numberOrZero(record.attempts),
    correct: numberOrZero(record.correct),
    hintsUsed: numberOrZero(record.hintsUsed),
    strategiesTried: stringArray(record.strategiesTried) as StrategyId[],
    explainedChallenges: stringArray(record.explainedChallenges),
    mistakeChallenges: stringArray(record.mistakeChallenges),
    completedChallenges: stringArray(record.completedChallenges),
    lastPlayedAt: typeof record.lastPlayedAt === "number" ? record.lastPlayedAt : null,
    completedAt: typeof record.completedAt === "number" ? record.completedAt : null,
  };
}

function normalizeProfile(value: unknown): PlayerProfile {
  if (value === null || typeof value !== "object") {
    return defaultProfile();
  }
  const record = value as Partial<PlayerProfile>;
  // The old point-based "stealth" suit was replaced by the Black Suit, which
  // now unlocks by finishing the Web Warehouse. Fall back safely to classic.
  const suit: SuitId =
    record.suit === "black" ||
    record.suit === "iron" ||
    record.suit === "classic" ||
    record.suit === "miles" ||
    record.suit === "future-foundation" ||
    record.suit === "golden" ||
    record.suit === "weekly"
      ? record.suit
      : "classic";
  return {
    nickname: typeof record.nickname === "string" && record.nickname.trim() ? record.nickname.trim() : DEFAULT_NICKNAME,
    suit,
    createdAt: typeof record.createdAt === "number" ? record.createdAt : Date.now(),
  };
}

export function loadProgress(): ProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createEmptyProgress();
    }
    const parsed = JSON.parse(raw) as Partial<ProgressState> | null;
    if (parsed === null || typeof parsed !== "object" || parsed.version !== PROGRESS_VERSION) {
      return createEmptyProgress();
    }
    const missions: Record<string, MissionProgress> = {};
    if (parsed.missions !== null && typeof parsed.missions === "object") {
      for (const [id, value] of Object.entries(parsed.missions)) {
        missions[id] = normalizeMission(value);
      }
    }
    return {
      version: PROGRESS_VERSION,
      profile: normalizeProfile(parsed.profile),
      webPoints: numberOrZero(parsed.webPoints),
      weeklyChallengeCompletions: numberOrZero(parsed.weeklyChallengeCompletions),
      missions,
    };
  } catch {
    // Corrupt or unavailable storage -> start fresh rather than crash.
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

export function getMissionProgress(state: ProgressState, missionId: string): MissionProgress {
  return state.missions[missionId] ?? emptyMission();
}

function withMission(
  state: ProgressState,
  missionId: string,
  updater: (mission: MissionProgress) => MissionProgress,
): ProgressState {
  const current = getMissionProgress(state, missionId);
  const next = updater(current);
  if (next === current) {
    return state;
  }
  return {
    ...state,
    missions: { ...state.missions, [missionId]: next },
  };
}

function addPoints(state: ProgressState, points: number): ProgressState {
  return points === 0 ? state : { ...state, webPoints: state.webPoints + points };
}

function uniqueAppend<T>(items: T[], item: T): T[] {
  return items.includes(item) ? items : [...items, item];
}

export function beginMission(state: ProgressState, missionId: string): ProgressState {
  return withMission(state, missionId, (mission) => ({
    ...mission,
    status: mission.status === "completed" ? "completed" : "in-progress",
    lastPlayedAt: Date.now(),
  }));
}

export function recordAttempt(
  state: ProgressState,
  missionId: string,
  result: { correct: boolean; challengeId: string },
): ProgressState {
  return withMission(state, missionId, (mission) => ({
    ...mission,
    status: mission.status === "completed" ? "completed" : "in-progress",
    attempts: mission.attempts + 1,
    correct: mission.correct + (result.correct ? 1 : 0),
    completedChallenges: result.correct
      ? uniqueAppend(mission.completedChallenges, result.challengeId)
      : mission.completedChallenges,
    lastPlayedAt: Date.now(),
  }));
}

export function recordHint(state: ProgressState, missionId: string): ProgressState {
  return withMission(state, missionId, (mission) => ({
    ...mission,
    hintsUsed: mission.hintsUsed + 1,
    lastPlayedAt: Date.now(),
  }));
}

export function recordStrategy(
  state: ProgressState,
  missionId: string,
  strategyId: StrategyId,
): ProgressState {
  const mission = getMissionProgress(state, missionId);
  if (mission.strategiesTried.includes(strategyId)) {
    return state;
  }
  const next = withMission(state, missionId, (current) => ({
    ...current,
    strategiesTried: [...current.strategiesTried, strategyId],
    lastPlayedAt: Date.now(),
  }));
  return addPoints(next, WEB_POINTS.newStrategy);
}

export function recordExplanation(
  state: ProgressState,
  missionId: string,
  challengeId: string,
): ProgressState {
  const mission = getMissionProgress(state, missionId);
  if (mission.explainedChallenges.includes(challengeId)) {
    return state;
  }
  const next = withMission(state, missionId, (current) => ({
    ...current,
    explainedChallenges: [...current.explainedChallenges, challengeId],
    lastPlayedAt: Date.now(),
  }));
  return addPoints(next, WEB_POINTS.explanation);
}

export function recordMistakeFixed(
  state: ProgressState,
  missionId: string,
  challengeId: string,
): ProgressState {
  const mission = getMissionProgress(state, missionId);
  if (mission.mistakeChallenges.includes(challengeId)) {
    return state;
  }
  const next = withMission(state, missionId, (current) => ({
    ...current,
    mistakeChallenges: [...current.mistakeChallenges, challengeId],
    lastPlayedAt: Date.now(),
  }));
  return addPoints(next, WEB_POINTS.mistakeFixed);
}

export function completeMission(state: ProgressState, missionId: string): ProgressState {
  const mission = getMissionProgress(state, missionId);
  if (mission.status === "completed") {
    return withMission(state, missionId, (current) => ({
      ...current,
      lastPlayedAt: Date.now(),
    }));
  }
  const next = withMission(state, missionId, (current) => ({
    ...current,
    status: "completed",
    completedAt: Date.now(),
    lastPlayedAt: Date.now(),
  }));
  return addPoints(next, WEB_POINTS.missionComplete);
}

/**
 * Record a completed Saturday challenge. No weekly challenge UI exists yet;
 * this keeps the weekly suit's unlock rule ready for the later phase.
 */
export function recordWeeklyChallenge(state: ProgressState): ProgressState {
  return {
    ...state,
    weeklyChallengeCompletions: state.weeklyChallengeCompletions + 1,
  };
}

export function updateProfile(
  state: ProgressState,
  updates: Partial<Pick<PlayerProfile, "nickname" | "suit">>,
): ProgressState {
  return {
    ...state,
    profile: {
      ...state.profile,
      ...updates,
      nickname:
        updates.nickname !== undefined && updates.nickname.trim()
          ? updates.nickname.trim()
          : state.profile.nickname,
    },
  };
}
