/**
 * Teacher-quality challenge generation for 3rd grade.
 *
 * Every problem is written like a real 3rd-grade teacher would write it:
 * concrete contexts (gardens, stickers, pizza, treasure), friendly language,
 * CCSS-aligned number ranges (within 100, factors ≤ 10), and clear worked
 * examples so a child can read, model, and solve independently.
 *
 * Covers:
 *  - count   — multiplication as arrays (rows × columns)
 *  - groups  — multiplication as equal groups (groups × group size)
 *  - sharing — division as equal groups (total ÷ group size)
 *  - fraction — unit fractions as parts of a whole
 */

export type ChallengeKind = "count" | "groups" | "sharing" | "fraction";

export interface FractionModel {
  numerator: number;
  denominator: number;
}

export interface Challenge {
  id: string;
  kind: ChallengeKind;
  /** Teacher-written, contextualized sentence that sets up the problem. */
  story: string;
  /** The question the child is asked to answer. */
  question: string;
  /** Backwards-compatible alias for `question`. */
  prompt: string;
  /** Teacher-friendly worked explanation shown after answering. */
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

const COUNT_STORIES: Array<{
  setup: (rows: number, columns: number) => string;
  question: string;
}> = [
  {
    setup: (rows, columns) =>
      `Eythen's garden has ${rows} rows of sunflowers. There are ${columns} sunflowers in each row.`,
    question: "How many sunflowers are there in all?",
  },
  {
    setup: (rows, columns) =>
      `Eythen has ${rows} pages of stickers. Each page has ${columns} stickers.`,
    question: "How many stickers does Eythen have?",
  },
  {
    setup: (rows, columns) =>
      `There are ${rows} trays of cookies. Each tray holds ${columns} cookies.`,
    question: "How many cookies are there in all?",
  },
  {
    setup: (rows, columns) =>
      `A robot factory builds ${columns} robots each hour for ${rows} hours.`,
    question: "How many robots does the factory build?",
  },
  {
    setup: (rows, columns) =>
      `Eythen lines up ${rows} rows of treasure chests. Each row has ${columns} chests.`,
    question: "How many treasure chests are there in all?",
  },
];

const GROUPS_STORIES: Array<{
  setup: (groups: number, groupSize: number) => string;
  question: string;
}> = [
  {
    setup: (groups, groupSize) =>
      `Eythen has ${groups} bags of marbles. Each bag holds ${groupSize} marbles.`,
    question: "How many marbles does Eythen have?",
  },
  {
    setup: (groups, groupSize) =>
      `There are ${groups} boxes of crayons. Each box has ${groupSize} crayons.`,
    question: "How many crayons are there in all?",
  },
  {
    setup: (groups, groupSize) =>
      `Eythen buys ${groups} packs of stickers. Each pack has ${groupSize} stickers.`,
    question: "How many stickers does Eythen buy?",
  },
  {
    setup: (groups, groupSize) =>
      `There are ${groups} baskets of apples. Each basket has ${groupSize} apples.`,
    question: "How many apples are there in all?",
  },
  {
    setup: (groups, groupSize) =>
      `A toy store has ${groups} shelves. Each shelf holds ${groupSize} toy cars.`,
    question: "How many toy cars are on the shelves?",
  },
];

const SHARING_STORIES: Array<{
  setup: (total: number, groupSize: number) => string;
  question: string;
  what: string;
}> = [
  {
    setup: (total, groupSize) =>
      `Eythen has ${total} stickers. He shares them equally among his friends, giving each friend ${groupSize} stickers.`,
    question: "How many friends get stickers?",
    what: "friends",
  },
  {
    setup: (total, groupSize) =>
      `There are ${total} crayons. Eythen puts them into boxes of ${groupSize}.`,
    question: "How many boxes does Eythen fill?",
    what: "boxes",
  },
  {
    setup: (total, groupSize) =>
      `Eythen finds ${total} gold coins. He puts them into piles of ${groupSize}.`,
    question: "How many piles does Eythen make?",
    what: "piles",
  },
  {
    setup: (total, groupSize) =>
      `Eythen bakes ${total} muffins. He packs them in bags of ${groupSize}.`,
    question: "How many bags does Eythen fill?",
    what: "bags",
  },
  {
    setup: (total, groupSize) =>
      `There are ${total} seashells. Eythen shares them into groups of ${groupSize}.`,
    question: "How many groups does Eythen make?",
    what: "groups",
  },
];

const FRACTION_STORIES: Array<{
  setup: (numerator: number, denominator: number) => string;
  question: string;
}> = [
  {
    setup: (numerator, denominator) =>
      `A pizza is cut into ${denominator} equal slices. ${numerator} slice${
        numerator === 1 ? "" : "s"
      } has pepperoni.`,
    question: "What fraction of the pizza has pepperoni?",
  },
  {
    setup: (numerator, denominator) =>
      `A chocolate bar is broken into ${denominator} equal pieces. ${numerator} piece${
        numerator === 1 ? "" : "s"
      } are dark chocolate.`,
    question: "What fraction of the chocolate bar is dark chocolate?",
  },
  {
    setup: (numerator, denominator) =>
      `A garden is divided into ${denominator} equal plots. ${numerator} plot${
        numerator === 1 ? "" : "s"
      } have tomatoes.`,
    question: "What fraction of the garden has tomatoes?",
  },
  {
    setup: (numerator, denominator) =>
      `Eythen colors ${numerator} of ${denominator} equal parts of a square blue.`,
    question: "What fraction of the square is blue?",
  },
];

export const HINT_STAGES = [1, 2, 3] as const;
export type HintStage = (typeof HINT_STAGES)[number];

function pick<T>(items: T[], random: () => number): T {
  return items[Math.floor(random() * items.length)];
}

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
  story: string,
  question: string,
  explanation: string,
  answer: number,
  rows?: number,
  columns?: number,
  groups?: number,
  groupSize?: number,
  total?: number,
  fraction?: FractionModel,
): Challenge {
  return {
    id,
    kind,
    story,
    question,
    prompt: question,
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
    const storyTpl = pick(COUNT_STORIES, random);
    const answer = rows * columns;
    return toChallenge(
      `ch-${index}`,
      "count",
      storyTpl.setup(rows, columns),
      storyTpl.question,
      `There are ${rows} rows with ${columns} in each row. Multiplication counts them: ${rows} × ${columns} = ${answer}.`,
      answer,
      rows,
      columns,
    );
  }
  if (pattern === 1) {
    const groups = randomInt(random, 2, 6);
    const groupSize = randomInt(random, 2, 10);
    const storyTpl = pick(GROUPS_STORIES, random);
    const answer = groups * groupSize;
    return toChallenge(
      `ch-${index}`,
      "groups",
      storyTpl.setup(groups, groupSize),
      storyTpl.question,
      `There are ${groups} equal groups with ${groupSize} in each group. ${groups} × ${groupSize} = ${answer}.`,
      answer,
      0,
      0,
      groups,
      groupSize,
    );
  }
  if (pattern === 2) {
    const groupSize = randomInt(random, 2, 6);
    const groups = randomInt(random, 2, 5);
    const total = groups * groupSize;
    const storyTpl = pick(SHARING_STORIES, random);
    return toChallenge(
      `ch-${index}`,
      "sharing",
      storyTpl.setup(total, groupSize),
      storyTpl.question,
      `Eythen has ${total} and makes equal groups of ${groupSize}. ${total} ÷ ${groupSize} = ${groups}. Eythen makes ${groups} groups.`,
      groups,
      0,
      0,
      groups,
      groupSize,
      total,
    );
  }
  const denominator = randomInt(random, 2, 8);
  const numerator = randomInt(random, 1, denominator);
  const divisor = gcd(numerator, denominator);
  const fraction = { numerator: numerator / divisor, denominator: denominator / divisor };
  const storyTpl = pick(FRACTION_STORIES, random);
  return toChallenge(
    `ch-${index}`,
    "fraction",
    storyTpl.setup(fraction.numerator, fraction.denominator),
    storyTpl.question,
    `${fraction.numerator} of ${fraction.denominator} equal parts are shaded, so the fraction is ${fraction.numerator}/${fraction.denominator}.`,
    fraction.numerator,
    0,
    0,
    0,
    0,
    0,
    fraction,
  );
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
      const rows = challenge.rows ?? 0;
      const columns = challenge.columns ?? 0;
      return `Look at the ${rows} rows. Each row has ${columns}. Count one row, then count the rows — or use multiplication!`;
    }
    if (challenge.kind === "groups") {
      const groups = challenge.groups ?? 0;
      const groupSize = challenge.groupSize ?? 0;
      return `Each group has ${groupSize}. Count the things in one group, then think about how many groups there are (${groups}).`;
    }
    if (challenge.kind === "sharing") {
      const total = challenge.total ?? 0;
      const groupSize = challenge.groupSize ?? 0;
      return `Eythen has ${total} and wants equal groups of ${groupSize}. How many groups can he make?`;
    }
    return `Eythen has ${challenge.fraction?.numerator} of ${challenge.fraction?.denominator} equal parts shaded. How much is shaded?`;
  }
  if (stage === 2) {
    if (challenge.kind === "count") {
      const rows = challenge.rows ?? 0;
      const columns = challenge.columns ?? 0;
      return `Instead of counting one by one, count by rows: ${rows} rows of ${columns}. That's ${rows} × ${columns}.`;
    }
    if (challenge.kind === "groups") {
      const groups = challenge.groups ?? 0;
      const groupSize = challenge.groupSize ?? 0;
      return `Multiply the number in one group (${groupSize}) by the number of groups (${groups}). That's the total.`;
    }
    if (challenge.kind === "sharing") {
      const total = challenge.total ?? 0;
      const groupSize = challenge.groupSize ?? 0;
      return `Division asks: how many groups of ${groupSize} fit into ${total}?`;
    }
    return "Count the equal parts, then write the shaded part as a fraction.";
  }
  if (challenge.kind === "count") {
    const rows = challenge.rows ?? 0;
    const columns = challenge.columns ?? 0;
    return `Worked example: ${rows} rows of ${columns}. ${rows} × ${columns} = ${challenge.answer}.`;
  }
  if (challenge.kind === "groups") {
    const groups = challenge.groups ?? 0;
    const groupSize = challenge.groupSize ?? 0;
    return `Worked example: ${groups} groups of ${groupSize}. ${groups} × ${groupSize} = ${challenge.answer}.`;
  }
  if (challenge.kind === "sharing") {
    const total = challenge.total ?? 0;
    const groupSize = challenge.groupSize ?? 0;
    return `Worked example: ${total} ÷ ${groupSize} = ${challenge.answer}. Eythen makes ${challenge.answer} groups.`;
  }
  const numerator = challenge.fraction?.numerator ?? 0;
  const denominator = challenge.fraction?.denominator ?? 0;
  return `Worked example: ${numerator} out of ${denominator} parts shaded is ${numerator}/${denominator}.`;
}
