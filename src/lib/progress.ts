/**
 * Player progress with a local cache and mergeable per-device snapshots.
 *
 * Version 3 adds per-device counters and an idempotent reward ledger so
 * snapshots from a phone and tablet can be merged without losing attempts or
 * awarding the same effort reward twice. Version 2 browser data is migrated on
 * load.
 */

import type { StrategyId } from "./strategies";
import type { SuitId } from "./rewards";
import { WEB_POINTS } from "./rewards";
import { LEGACY_DEFAULT_LEARNER_NICKNAME } from "./learnerText";
import { MISSIONS, type Mission } from "../data/missions";
import { DIFFICULTY_OPTIONS, challengeIdPrefixForDifficulty } from "../lib/difficulty";

export type MissionStatus = "not-started" | "in-progress" | "completed";

export interface MissionCounters {
  attempts: number;
  correct: number;
  hintsUsed: number;
}

export interface MissionProgress extends MissionCounters {
  status: MissionStatus;
  /** Cumulative counters keyed by browser installation, for conflict-safe merges. */
  countersByDevice: Record<string, MissionCounters>;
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
  updatedAt: number;
}

export interface ProgressState {
  version: 3;
  profile: PlayerProfile;
  /** Points earned before the version-3 reward ledger was introduced. */
  basePoints: number;
  /** Unique effort award id -> points. Merging this map deduplicates awards. */
  rewardLedger: Record<string, number>;
  webPoints: number;
  weeklyChallengeCompletions: number;
  weeklyChallengeIds: string[];
  missions: Record<string, MissionProgress>;
  /** A global reset marker; stale device snapshots from before it are ignored. */
  resetAt: number;
  updatedAt: number;
}

const STORAGE_KEY = "eythen-spider-quest:progress:v3";
const LEGACY_STORAGE_KEY = "eythen-spider-quest:progress:v2";
const DEVICE_ID_KEY = "eythen-spider-quest:device:v1";
const ACCOUNT_STORAGE_PREFIX = "eythen-spider-quest:progress:v3:account:";
const ACTIVE_ACCOUNT_KEY = "eythen-spider-quest:progress:v3:active-account";
const PROGRESS_VERSION = 3;

function numberOrZero(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

function nonNegativeNumber(value: unknown): number {
  return Math.max(0, numberOrZero(value));
}

function stringArray(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];
}

function uniqueSortedStrings(value: unknown): string[] {
  return [...new Set(stringArray(value))].sort();
}

const DIFFICULTY_IDS = new Set(["easy", "medium", "hard"]);

/**
 * Challenge IDs changed when reasoning tiers were introduced:
 *   ww-equal-groups-0            (pre-tier, easiest)
 *   ww-equal-groups-easy-0       (first tier release)
 *   ww-equal-groups-reasoning2-easy-0 (current for existing tiers)
 *   pp-unit-fractions-reasoning3-medium-0 (revised fraction reasoning)
 * Map the older forms onto the current form so saved and synced progress keeps
 * counting toward the right tier instead of showing 0/6.
 */
function normalizeChallengeId(challengeId: string): string {
  if (challengeId.includes("-reasoning2-")) {
    return challengeId;
  }
  for (const mission of MISSIONS) {
    const prefix = `${mission.id}-`;
    if (!challengeId.startsWith(prefix)) {
      continue;
    }
    const rest = challengeId.slice(prefix.length).split("-");
    if (
      rest.length === 2 &&
      DIFFICULTY_IDS.has(rest[0]) &&
      /^\d+$/.test(rest[1]) &&
      Number(rest[1]) < mission.challengeCount
    ) {
      return `${mission.id}-reasoning2-${rest[0]}-${rest[1]}`;
    }
    if (
      rest.length === 1 &&
      /^\d+$/.test(rest[0]) &&
      Number(rest[0]) < mission.challengeCount
    ) {
      return `${mission.id}-reasoning2-easy-${rest[0]}`;
    }
  }
  return challengeId;
}

function normalizeChallengeIds(value: unknown): string[] {
  return [...new Set(stringArray(value).map(normalizeChallengeId))].sort();
}

function objectRecord(value: unknown): Record<string, unknown> {
  return value !== null && typeof value === "object"
    ? (value as Record<string, unknown>)
    : {};
}

export function getLocalDeviceId(): string {
  try {
    const saved = window.localStorage.getItem(DEVICE_ID_KEY);
    if (saved) {
      return saved;
    }
    const generated = window.crypto?.randomUUID?.() ??
      `device-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    window.localStorage.setItem(DEVICE_ID_KEY, generated);
    return generated;
  } catch {
    return "temporary-device";
  }
}

function emptyCounters(): MissionCounters {
  return { attempts: 0, correct: 0, hintsUsed: 0 };
}

function normalizeCounterMap(value: unknown): Record<string, MissionCounters> {
  const result: Record<string, MissionCounters> = {};
  for (const [deviceId, rawCounters] of Object.entries(objectRecord(value)).sort(([a], [b]) => a.localeCompare(b))) {
    const counters = objectRecord(rawCounters);
    result[deviceId] = {
      attempts: nonNegativeNumber(counters.attempts),
      correct: nonNegativeNumber(counters.correct),
      hintsUsed: nonNegativeNumber(counters.hintsUsed),
    };
  }
  return result;
}

function totalsFromCounters(
  countersByDevice: Record<string, MissionCounters>,
): MissionCounters {
  return Object.values(countersByDevice).reduce(
    (total, counters) => ({
      attempts: total.attempts + counters.attempts,
      correct: total.correct + counters.correct,
      hintsUsed: total.hintsUsed + counters.hintsUsed,
    }),
    emptyCounters(),
  );
}

function emptyMission(): MissionProgress {
  return {
    status: "not-started",
    attempts: 0,
    correct: 0,
    hintsUsed: 0,
    countersByDevice: {},
    strategiesTried: [],
    explainedChallenges: [],
    mistakeChallenges: [],
    completedChallenges: [],
    lastPlayedAt: null,
    completedAt: null,
  };
}

function normalizeMission(value: unknown, deviceId: string): MissionProgress {
  const record = objectRecord(value);
  const status: MissionStatus =
    record.status === "completed" || record.status === "in-progress"
      ? record.status
      : "not-started";
  const countersByDevice = normalizeCounterMap(record.countersByDevice);

  // A v2 mission only stored totals. Attribute those totals to this browser so
  // later merges can add work from a different browser without double-counting.
  if (Object.keys(countersByDevice).length === 0) {
    const legacyCounters = {
      attempts: nonNegativeNumber(record.attempts),
      correct: nonNegativeNumber(record.correct),
      hintsUsed: nonNegativeNumber(record.hintsUsed),
    };
    if (Object.values(legacyCounters).some((count) => count > 0)) {
      countersByDevice[deviceId] = legacyCounters;
    }
  }
  const totals = totalsFromCounters(countersByDevice);

  return {
    status,
    ...totals,
    countersByDevice,
    strategiesTried: uniqueSortedStrings(record.strategiesTried) as StrategyId[],
    explainedChallenges: normalizeChallengeIds(record.explainedChallenges),
    mistakeChallenges: normalizeChallengeIds(record.mistakeChallenges),
    completedChallenges: normalizeChallengeIds(record.completedChallenges),
    lastPlayedAt: typeof record.lastPlayedAt === "number" ? record.lastPlayedAt : null,
    completedAt: typeof record.completedAt === "number" ? record.completedAt : null,
  };
}

function defaultProfile(): PlayerProfile {
  const now = Date.now();
  return {
    nickname: "",
    suit: "classic",
    createdAt: now,
    updatedAt: 0,
  };
}

function normalizeProfile(value: unknown): PlayerProfile {
  const record = objectRecord(value);
  const validSuit =
    record.suit === "black" ||
    record.suit === "iron" ||
    record.suit === "classic" ||
    record.suit === "miles" ||
    record.suit === "future-foundation" ||
    record.suit === "golden" ||
    record.suit === "weekly";
  const createdAt = numberOrZero(record.createdAt) || Date.now();
  const updatedAt =
    typeof record.updatedAt === "number" && Number.isFinite(record.updatedAt)
      ? Math.max(0, record.updatedAt)
      : createdAt;
  const savedNickname =
    typeof record.nickname === "string" ? record.nickname.trim() : "";
  return {
    // Older builds assigned Eythen as the untouched default with updatedAt 0.
    // Keep a name saved through the Hero screen, including an explicitly chosen
    // "Eythen", because updateProfile records a nonzero timestamp.
    nickname:
      savedNickname === LEGACY_DEFAULT_LEARNER_NICKNAME && updatedAt === 0
        ? ""
        : savedNickname,
    suit: validSuit ? record.suit as SuitId : "classic",
    createdAt,
    updatedAt,
  };
}

function normalizeRewardLedger(value: unknown): Record<string, number> {
  const result: Record<string, number> = {};
  for (const [awardId, points] of Object.entries(objectRecord(value)).sort(([a], [b]) => a.localeCompare(b))) {
    result[awardId] = nonNegativeNumber(points);
  }
  return result;
}

function pointTotal(basePoints: number, ledger: Record<string, number>): number {
  return basePoints + Object.values(ledger).reduce((total, points) => total + points, 0);
}

export function normalizeProgressState(
  value: unknown,
  fallbackDeviceId = getLocalDeviceId(),
): ProgressState {
  const record = objectRecord(value);
  const isCurrentVersion = record.version === PROGRESS_VERSION;
  const profile = normalizeProfile(record.profile);
  const missions: Record<string, MissionProgress> = {};
  for (const [missionId, mission] of Object.entries(objectRecord(record.missions))) {
    missions[missionId] = normalizeMission(mission, fallbackDeviceId);
  }

  const rewardLedger = normalizeRewardLedger(record.rewardLedger);
  const basePoints = isCurrentVersion
    ? nonNegativeNumber(record.basePoints ?? (numberOrZero(record.webPoints) - Object.values(rewardLedger).reduce((sum, points) => sum + points, 0)))
    : nonNegativeNumber(record.webPoints);
  const weeklyChallengeIds = uniqueSortedStrings(record.weeklyChallengeIds);
  if (weeklyChallengeIds.length === 0) {
    const legacyCompletions = nonNegativeNumber(record.weeklyChallengeCompletions);
    for (let index = 0; index < legacyCompletions; index += 1) {
      weeklyChallengeIds.push(`legacy:${fallbackDeviceId}:${index}`);
    }
  }

  return {
    version: PROGRESS_VERSION,
    profile,
    basePoints,
    rewardLedger,
    webPoints: pointTotal(basePoints, rewardLedger),
    weeklyChallengeCompletions: weeklyChallengeIds.length,
    weeklyChallengeIds,
    missions,
    resetAt: nonNegativeNumber(record.resetAt),
    updatedAt: numberOrZero(record.updatedAt) || profile.updatedAt,
  };
}

export function createEmptyProgress(): ProgressState {
  const now = Date.now();
  return {
    version: PROGRESS_VERSION,
    profile: defaultProfile(),
    basePoints: 0,
    rewardLedger: {},
    webPoints: 0,
    weeklyChallengeCompletions: 0,
    weeklyChallengeIds: [],
    missions: {},
    resetAt: 0,
    updatedAt: now,
  };
}

function hasAllTiersComplete(missionProgress: MissionProgress, mission: Mission): boolean {
  // Check if all three difficulty tiers (easy, medium, hard) have 6/6 challenges solved
  const challengeCount = mission.challengeCount; // should be 6
  let allComplete = true;

  for (const difficulty of DIFFICULTY_OPTIONS.map((d) => d.id)) {
    const prefix = challengeIdPrefixForDifficulty({ id: mission.id, skill: mission.skill }, difficulty);
    const solved = missionProgress.completedChallenges.filter((id) =>
      id.startsWith(prefix),
    ).length;
    if (solved < challengeCount) {
      allComplete = false;
      break;
    }
  }
  return allComplete;
}

function migrateProgressState(state: ProgressState): ProgressState {
  // Migration: Ensure mission completion gating matches new all-tier rules.
  // Previously, completing any single tier (6/6) marked the mission as completed.
  // Now, all three tiers (Beginner/Champion/Legend, 6/6 each = 18 total) must be complete.
  const migrated: ProgressState = { ...state };
  const missionIds = Object.keys(state.missions);

  for (const missionId of missionIds) {
    const mission = MISSIONS.find((m) => m.id === missionId);
    if (!mission) continue;

    const missionProgress = state.missions[missionId];

    // If mission was previously marked "completed", verify all tiers are truly complete
    if (missionProgress.status === "completed") {
      if (!hasAllTiersComplete(missionProgress, mission)) {
        // Under new rules, mission is not truly complete until all tiers are 6/6
        // Change status to "in-progress" but keep existing progress data
        migrated.missions[missionId] = {
          ...missionProgress,
          status: "in-progress",
        };
      }
    }
  }

  return migrated;
}

export function loadProgress(): ProgressState {
  try {
    const currentRaw = window.localStorage.getItem(STORAGE_KEY);
    if (currentRaw) {
      const rawState = JSON.parse(currentRaw);
      // Run migration before normalizing
      const migratedState = migrateProgressState(rawState);
      return normalizeProgressState(migratedState);
    }
    const legacyRaw = window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacyRaw) {
      const rawState = JSON.parse(legacyRaw);
      // Run migration before normalizing
      const migratedState = migrateProgressState(rawState);
      return normalizeProgressState(migratedState);
    }
    return createEmptyProgress();
  } catch {
    // Corrupt or unavailable storage -> start fresh rather than crash.
    return createEmptyProgress();
  }
}

export function loadProgressForUser(userId: string): ProgressState | null {
  try {
    const raw = window.localStorage.getItem(`${ACCOUNT_STORAGE_PREFIX}${userId}`);
    return raw ? normalizeProgressState(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}

export function activeProgressUser(): string | null {
  try {
    return window.localStorage.getItem(ACTIVE_ACCOUNT_KEY);
  } catch {
    return null;
  }
}

export function saveProgress(state: ProgressState, userId?: string): void {
  try {
    const serialized = JSON.stringify(state);
    window.localStorage.setItem(STORAGE_KEY, serialized);
    if (userId) {
      window.localStorage.setItem(`${ACCOUNT_STORAGE_PREFIX}${userId}`, serialized);
      window.localStorage.setItem(ACTIVE_ACCOUNT_KEY, userId);
    }
  } catch {
    // Storage may be unavailable (private mode, quota); progress just won't persist.
  }
}

export function resetProgress(
  previous?: ProgressState,
  clearSyncedAccount = false,
): ProgressState {
  const empty = createEmptyProgress();
  empty.resetAt = clearSyncedAccount
    ? Math.max(Date.now(), (previous?.resetAt ?? 0) + 1)
    : previous?.resetAt ?? 0;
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
    updatedAt: Date.now(),
    missions: { ...state.missions, [missionId]: next },
  };
}

function addPoints(state: ProgressState, awardId: string, points: number): ProgressState {
  if (state.rewardLedger[awardId] !== undefined) {
    return state;
  }
  const rewardLedger = { ...state.rewardLedger, [awardId]: points };
  return {
    ...state,
    rewardLedger,
    webPoints: pointTotal(state.basePoints, rewardLedger),
    updatedAt: Date.now(),
  };
}

function uniqueAppend<T>(items: T[], item: T): T[] {
  return items.includes(item) ? items : [...items, item];
}

function updateMissionCounters(
  mission: MissionProgress,
  updates: Partial<MissionCounters>,
): MissionProgress {
  const deviceId = getLocalDeviceId();
  const current = mission.countersByDevice[deviceId] ?? emptyCounters();
  const nextCounters = { ...current };
  for (const key of ["attempts", "correct", "hintsUsed"] as const) {
    nextCounters[key] += updates[key] ?? 0;
  }
  const countersByDevice = {
    ...mission.countersByDevice,
    [deviceId]: nextCounters,
  };
  return { ...mission, ...totalsFromCounters(countersByDevice), countersByDevice };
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
    ...updateMissionCounters(mission, {
      attempts: 1,
      correct: result.correct ? 1 : 0,
    }),
    status: mission.status === "completed" ? "completed" : "in-progress",
    completedChallenges: result.correct
      ? uniqueAppend(mission.completedChallenges, result.challengeId)
      : mission.completedChallenges,
    lastPlayedAt: Date.now(),
  }));
}

export function recordHint(state: ProgressState, missionId: string): ProgressState {
  return withMission(state, missionId, (mission) => ({
    ...updateMissionCounters(mission, { hintsUsed: 1 }),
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
  return addPoints(next, `strategy:${missionId}:${strategyId}`, WEB_POINTS.newStrategy);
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
  return addPoints(next, `explanation:${missionId}:${challengeId}`, WEB_POINTS.explanation);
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
  return addPoints(next, `mistake-fixed:${missionId}:${challengeId}`, WEB_POINTS.mistakeFixed);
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
  return addPoints(next, `mission-complete:${missionId}`, WEB_POINTS.missionComplete);
}

/** Record a completed Saturday challenge; challenge identifiers dedupe sync awards. */
export function recordWeeklyChallenge(
  state: ProgressState,
  challengeId = `weekly-${Date.now()}-${Math.random().toString(36).slice(2)}`,
): ProgressState {
  if (state.weeklyChallengeIds.includes(challengeId)) {
    return state;
  }
  const weeklyChallengeIds = [...state.weeklyChallengeIds, challengeId];
  return {
    ...state,
    weeklyChallengeIds,
    weeklyChallengeCompletions: weeklyChallengeIds.length,
    updatedAt: Date.now(),
  };
}

export function updateProfile(
  state: ProgressState,
  updates: Partial<Pick<PlayerProfile, "nickname" | "suit">>,
): ProgressState {
  const now = Date.now();
  return {
    ...state,
    profile: {
      ...state.profile,
      ...updates,
      nickname:
        updates.nickname !== undefined
          ? updates.nickname.trim()
          : state.profile.nickname,
      updatedAt: now,
    },
    updatedAt: now,
  };
}

function mergeCounters(
  left: Record<string, MissionCounters>,
  right: Record<string, MissionCounters>,
): Record<string, MissionCounters> {
  const result: Record<string, MissionCounters> = {};
  for (const deviceId of [...new Set([...Object.keys(left), ...Object.keys(right)])].sort()) {
    const a = left[deviceId] ?? emptyCounters();
    const b = right[deviceId] ?? emptyCounters();
    result[deviceId] = {
      attempts: Math.max(a.attempts, b.attempts),
      correct: Math.max(a.correct, b.correct),
      hintsUsed: Math.max(a.hintsUsed, b.hintsUsed),
    };
  }
  return result;
}

function mergeMission(left: MissionProgress | undefined, right: MissionProgress | undefined): MissionProgress {
  const a = left ?? emptyMission();
  const b = right ?? emptyMission();
  const countersByDevice = mergeCounters(a.countersByDevice, b.countersByDevice);
  const statusRank: Record<MissionStatus, number> = {
    "not-started": 0,
    "in-progress": 1,
    completed: 2,
  };
  const status = statusRank[a.status] >= statusRank[b.status] ? a.status : b.status;
  return {
    ...totalsFromCounters(countersByDevice),
    countersByDevice,
    status,
    strategiesTried: [...new Set([...a.strategiesTried, ...b.strategiesTried])].sort(),
    explainedChallenges: [...new Set([...a.explainedChallenges, ...b.explainedChallenges])].sort(),
    mistakeChallenges: [...new Set([...a.mistakeChallenges, ...b.mistakeChallenges])].sort(),
    completedChallenges: [...new Set([...a.completedChallenges, ...b.completedChallenges])].sort(),
    lastPlayedAt: Math.max(a.lastPlayedAt ?? 0, b.lastPlayedAt ?? 0) || null,
    completedAt: Math.max(a.completedAt ?? 0, b.completedAt ?? 0) || null,
  };
}

function mergeRewardLedgers(
  left: Record<string, number>,
  right: Record<string, number>,
): Record<string, number> {
  const result = { ...left };
  for (const [awardId, points] of Object.entries(right)) {
    result[awardId] = Math.max(result[awardId] ?? 0, points);
  }
  return Object.fromEntries(Object.entries(result).sort(([a], [b]) => a.localeCompare(b)));
}

export function mergeProgress(left: ProgressState, right: ProgressState): ProgressState {
  const a = normalizeProgressState(left);
  const b = normalizeProgressState(right);
  const resetAt = Math.max(a.resetAt, b.resetAt);
  const candidates = [a, b].filter((state) => state.resetAt === resetAt);
  const profile = candidates
    .map((state) => state.profile)
    .sort((a, b) =>
      a.updatedAt - b.updatedAt || JSON.stringify(a).localeCompare(JSON.stringify(b)),
    )
    .at(-1)!;
  const missionIds = [...new Set(candidates.flatMap((state) => Object.keys(state.missions)))].sort();
  const missions: Record<string, MissionProgress> = {};
  for (const missionId of missionIds) {
    const records = candidates
      .map((state) => state.missions[missionId])
      .filter((mission): mission is MissionProgress => mission !== undefined);
    missions[missionId] = records.slice(1).reduce(mergeMission, records[0]);
  }
  const basePoints = Math.max(...candidates.map((state) => state.basePoints));
  const rewardLedger = candidates.slice(1).reduce(
    (ledger, candidate) => mergeRewardLedgers(ledger, candidate.rewardLedger),
    candidates[0].rewardLedger,
  );
  const weeklyChallengeIds = [...new Set(candidates.flatMap((state) => state.weeklyChallengeIds))].sort();
  const updatedAt = Math.max(...candidates.map((state) => state.updatedAt));

  return {
    version: PROGRESS_VERSION,
    profile,
    basePoints,
    rewardLedger,
    webPoints: pointTotal(basePoints, rewardLedger),
    weeklyChallengeCompletions: weeklyChallengeIds.length,
    weeklyChallengeIds,
    missions,
    resetAt,
    updatedAt,
  };
}

export function progressStatesEqual(left: ProgressState, right: ProgressState): boolean {
  return JSON.stringify(left) === JSON.stringify(right);
}
