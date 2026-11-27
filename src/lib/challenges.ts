/**
 * Deterministic, bounded challenge generation for the array activity
 * (multiplication as arrays and equal groups).
 */

export type ChallengeKind = "count" | "groups";

export interface Challenge {
  id: string;
  kind: ChallengeKind;
  prompt: string;
  explanation: string;
  /** The correct answer (always a positive integer). */
  answer: number;
  /** Visual model configuration. */
  rows?: number;
  columns?: number;
  groups?: number;
  groupSize?: number;
}

export const HINT_STAGES = [1, 2, 3] as const;
export type HintStage = (typeof HINT_STAGES)[number];

function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return function random(): number {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    let r = 0;
    for (let i = 0; i < 4; i += 1) {
      t = Math.imul(t ^ (t >>> 15), t | 1);
      r = Math.imul(r, t + Math.imul(t ^ (t >>> 7), t | 61)) ^ r;
    }
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function randomInt(random: () => number, min: number, max: number): number {
  return min + Math.floor(random() * (max - min + 1));
}

function toChallenge(
  id: string,
  kind: ChallengeKind,
  rows: number,
  columns: number,
  groups: number,
  groupSize: number,
): Challenge {
  const answer = kind === "count" ? rows * columns : groups * groupSize;
  const explanation =
    kind === "count"
      ? `There are ${rows} rows with ${columns} tiles each. Multiplication counts the tiles: ${rows} × ${columns} = ${answer} tiles.`
      : `There are ${groups} equal groups with ${groupSize} tiles each. The total is groups times group size: ${groups} × ${groupSize} = ${answer} tiles.`;
  const prompt =
    kind === "count"
      ? "How many tiles are in this array?"
      : `Ethan has ${groups} equal groups. Each group has ${groupSize} tiles. How many tiles is that in all?`;
  return {
    id,
    kind,
    prompt,
    explanation,
    answer,
    rows: kind === "count" ? rows : undefined,
    columns: kind === "count" ? columns : undefined,
    groups: kind === "groups" ? groups : undefined,
    groupSize: kind === "groups" ? groupSize : undefined,
  };
}

function generateChallenge(random: () => number, index: number): Challenge {
  if (index % 2 === 0) {
    const rows = randomInt(random, 2, 5);
    const columns = randomInt(random, 2, 5);
    return toChallenge(`ch-${index}`, "count", rows, columns, 0, 0);
  }
  const groups = randomInt(random, 2, 4);
  const groupSize = randomInt(random, 2, 6);
  return toChallenge(`ch-${index}`, "groups", 0, 0, groups, groupSize);
}

export function generateChallenges(seed: number, count = 8): Challenge[] {
  const random = mulberry32(seed);
  const challenges: Challenge[] = [];
  for (let i = 0; i < count; i += 1) {
    challenges.push(generateChallenge(random, i));
  }
  return challenges;
}

export function isCorrectAnswer(challenge: Challenge, rawValue: string): boolean {
  const normalized = rawValue.trim();
  if (!/^\d+$/.test(normalized)) {
    return false;
  }
  const value = Number.parseInt(normalized, 10);
  return Number.isFinite(value) && value > 0 && value === challenge.answer;
}

export function getHint(challenge: Challenge, stage: HintStage): string {
  if (stage <= 1) {
    if (challenge.kind === "count") {
      return "Look at the rows. Each row has the same number of tiles — count one row, then count the rows.";
    }
    return "Each group has the same number of tiles. Count the tiles in one group, then think about how many groups there are.";
  }
  if (stage === 2) {
    if (challenge.kind === "count") {
      return "Instead of counting tile by tile, try counting by rows or by columns — or use multiplication!";
    }
    return "Multiply the number of tiles in one group by the number of groups. That’s the total.";
  }
  if (challenge.kind === "count") {
    const rows = challenge.rows ?? 0;
    const columns = challenge.columns ?? 0;
    return `Here’s a worked example: ${rows} rows of ${columns} tiles. ${rows} × ${columns} = ${challenge.answer} tiles.`;
  }
  const groups = challenge.groups ?? 0;
  const groupSize = challenge.groupSize ?? 0;
  return `Here’s a worked example: ${groups} groups of ${groupSize} tiles. ${groups} × ${groupSize} = ${challenge.answer} tiles.`;
}
