/**
 * Deterministic, bounded challenge generation for the array activity
 * (multiplication as arrays and equal groups), the sharing activity
 * (division as equal distribution), and simple fraction activities.
 */

export type ChallengeKind = "count" | "groups" | "sharing" | "fraction";

export interface FractionModel {
  numerator: number;
  denominator: number;
}

export interface Challenge {
  id: string;
  kind: ChallengeKind;
  prompt: string;
  explanation: string;
  /** The correct answer (integer for count/groups/sharing, fraction numerator for fraction). */
  answer: number;
  /** Visual model configuration. */
  rows?: number;
  columns?: number;
  groups?: number;
  groupSize?: number;
  total?: number;
  fraction?: FractionModel;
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

function gcd(a: number, b: number): number {
  let x = a;
  let y = b;
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x;
}

function toChallenge(
  id: string,
  kind: ChallengeKind,
  rows: number,
  columns: number,
  groups: number,
  groupSize: number,
  total = 0,
  fraction?: FractionModel,
): Challenge {
  const answer =
    kind === "count" ? rows * columns : kind === "groups" ? groups * groupSize : kind === "sharing" ? total / groupSize : fraction ? fraction.numerator : 0;
  const explanation =
    kind === "count"
      ? `There are ${rows} rows with ${columns} tiles each. Multiplication counts the tiles: ${rows} × ${columns} = ${answer} tiles.`
      : kind === "groups"
        ? `There are ${groups} equal groups with ${groupSize} tiles each. The total is groups times group size: ${groups} × ${groupSize} = ${answer} tiles.`
        : kind === "sharing"
          ? `Eythen has ${total} tiles and shares them into equal groups of ${groupSize}. Division asks how many groups: ${total} ÷ ${groupSize} = ${answer}.`
          : `Eythen shades ${fraction?.numerator} of ${fraction?.denominator} equal parts. The fraction is ${fraction?.numerator}/${fraction?.denominator}.`;
  const prompt =
    kind === "count"
      ? "How many tiles are in this array?"
      : kind === "groups"
        ? `Eythen has ${groups} equal groups. Each group has ${groupSize} tiles. How many tiles is that in all?`
        : kind === "sharing"
          ? `Eythen has ${total} tiles. He puts them into equal groups of ${groupSize}. How many groups is that?`
          : `Eythen shades some parts of a whole. What fraction is shaded?`;
  return {
    id,
    kind,
    prompt,
    explanation,
    answer,
    rows: kind === "count" ? rows : undefined,
    columns: kind === "count" ? columns : undefined,
    groups: kind === "groups" ? groups : undefined,
    groupSize: kind === "groups" || kind === "sharing" ? groupSize : undefined,
    total: kind === "sharing" ? total : undefined,
    fraction: kind === "fraction" ? fraction : undefined,
  };
}

function generateChallenge(random: () => number, index: number): Challenge {
  const pattern = index % 4;
  if (pattern === 0) {
    const rows = randomInt(random, 2, 5);
    const columns = randomInt(random, 2, 5);
    return toChallenge(`ch-${index}`, "count", rows, columns, 0, 0);
  }
  if (pattern === 1) {
    const groups = randomInt(random, 2, 6);
    const groupSize = randomInt(random, 2, 10);
    return toChallenge(`ch-${index}`, "groups", 0, 0, groups, groupSize);
  }
  if (pattern === 2) {
    const groupSize = randomInt(random, 2, 6);
    const groups = randomInt(random, 2, 5);
    const total = groups * groupSize;
    return toChallenge(`ch-${index}`, "sharing", 0, 0, groups, groupSize, total);
  }
  const denominator = randomInt(random, 2, 8);
  const numerator = randomInt(random, 1, denominator);
  const divisor = gcd(numerator, denominator);
  const fraction = { numerator: numerator / divisor, denominator: denominator / divisor };
  return toChallenge(`ch-${index}`, "fraction", 0, 0, 0, 0, 0, fraction);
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
  if (challenge.fraction) {
    const match = /^(\d+)\/(\d+)$/.exec(normalized);
    if (!match) {
      return false;
    }
    const numerator = Number.parseInt(match[1], 10);
    const denominator = Number.parseInt(match[2], 10);
    return numerator === challenge.fraction.numerator && denominator === challenge.fraction.denominator;
  }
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
    if (challenge.kind === "groups") {
      return "Each group has the same number of tiles. Count the tiles in one group, then think about how many groups there are.";
    }
    if (challenge.kind === "sharing") {
      return `Eythen has ${challenge.total} tiles and wants equal groups of ${challenge.groupSize}. How many groups can he make?`;
    }
    return `Eythen has ${challenge.fraction?.numerator} of ${challenge.fraction?.denominator} equal parts shaded. How much is shaded?`;
  }
  if (stage === 2) {
    if (challenge.kind === "count") {
      return "Instead of counting tile by tile, try counting by rows or by columns — or use multiplication!";
    }
    if (challenge.kind === "groups") {
      return "Multiply the number of tiles in one group by the number of groups. That’s the total.";
    }
    if (challenge.kind === "sharing") {
      return `Division asks: how many groups of ${challenge.groupSize} fit into ${challenge.total}?`;
    }
    return "Count the equal parts, then write the shaded part as a fraction.";
  }
  if (challenge.kind === "count") {
    const rows = challenge.rows ?? 0;
    const columns = challenge.columns ?? 0;
    return `Here’s a worked example: ${rows} rows of ${columns} tiles. ${rows} × ${columns} = ${challenge.answer} tiles.`;
  }
  if (challenge.kind === "groups") {
    const groups = challenge.groups ?? 0;
    const groupSize = challenge.groupSize ?? 0;
    return `Here’s a worked example: ${groups} groups of ${groupSize} tiles. ${groups} × ${groupSize} = ${challenge.answer} tiles.`;
  }
  if (challenge.kind === "sharing") {
    const total = challenge.total ?? 0;
    const groupSize = challenge.groupSize ?? 0;
    return `Here’s a worked example: ${total} divided by ${groupSize} equals ${challenge.answer}. Eythen makes ${challenge.answer} groups.`;
  }
  const numerator = challenge.fraction?.numerator ?? 0;
  const denominator = challenge.fraction?.denominator ?? 0;
  return `Here’s a worked example: ${numerator} out of ${denominator} parts shaded is ${numerator}/${denominator}.`;
}
