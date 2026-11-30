/**
 * Challenge generation for the Web Warehouse district.
 *
 * Every challenge is written like a short Grade 3 word problem, carries its
 * 2026 NC standard, offers two or three strategies, and includes a visual
 * model, a hint, explanation frames, and a worked example. Nothing here uses
 * a timer or rewards speed.
 */

import type { StandardCode } from "../data/standards";
import type { Mission, SkillId } from "../data/missions";
import type { StrategyId } from "./strategies";

export type VisualModel =
  | {
      type: "groups";
      groups: number;
      groupSize: number;
      total: number;
      unit: string;
      groupLabel: string;
    }
  | {
      type: "array";
      rows: number;
      columns: number;
      splitAfter?: number;
      unit: string;
    }
  | {
      type: "tens";
      groups: number;
      tensPerGroup: number;
      unit: string;
    }
  | {
      type: "share";
      groups: number;
      total: number;
      unit: string;
      groupLabel: string;
    }
  | {
      type: "grouping";
      total: number;
      groupSize: number;
      unit: string;
      groupLabel: string;
    }
  | {
      type: "fact-family";
      a: number;
      b: number;
      product: number;
      hidden: "a" | "b";
    };

export interface Challenge {
  id: string;
  missionId: string;
  skill: SkillId;
  standard: StandardCode;
  story: string;
  question: string;
  answer: number;
  visual: VisualModel;
  strategies: StrategyId[];
  explanationFrames: string[];
  hint: string;
  workedExample: string;
}

export type ChallengeDifficulty = "easy" | "medium" | "hard";

export const DIFFICULTY_OPTIONS: {
  id: ChallengeDifficulty;
  label: string;
  description: string;
}[] = [
  { id: "easy", label: "Easy", description: "Smaller numbers and practice facts." },
  { id: "medium", label: "Medium", description: "More number combinations to solve." },
  { id: "hard", label: "Hard", description: "Larger factors and trickier facts." },
];

interface DifficultySettings {
  extraChallenges: number;
  groupsMax: number;
  factorMax: number;
  arrayRowsMax: number;
  arrayColumnsMax: number;
  decomposeRowsMax: number;
  decomposeColumnsMin: number;
  decomposeColumnsMax: number;
  tensMax: number;
  inverseMax: number;
  fluencyFactors: number[];
  fluencyMultiplierMin: number;
  fluencyMultiplierMax: number;
}

const DIFFICULTY_SETTINGS: Record<ChallengeDifficulty, DifficultySettings> = {
  easy: {
    extraChallenges: 0,
    groupsMax: 4,
    factorMax: 5,
    arrayRowsMax: 4,
    arrayColumnsMax: 5,
    decomposeRowsMax: 7,
    decomposeColumnsMin: 2,
    decomposeColumnsMax: 5,
    tensMax: 3,
    inverseMax: 5,
    fluencyFactors: [0, 1, 2, 5, 10],
    fluencyMultiplierMin: 0,
    fluencyMultiplierMax: 5,
  },
  medium: {
    extraChallenges: 2,
    groupsMax: 6,
    factorMax: 10,
    arrayRowsMax: 6,
    arrayColumnsMax: 10,
    decomposeRowsMax: 9,
    decomposeColumnsMin: 4,
    decomposeColumnsMax: 9,
    tensMax: 6,
    inverseMax: 9,
    fluencyFactors: [0, 1, 2, 5, 10],
    fluencyMultiplierMin: 0,
    fluencyMultiplierMax: 10,
  },
  hard: {
    extraChallenges: 4,
    groupsMax: 10,
    factorMax: 10,
    arrayRowsMax: 10,
    arrayColumnsMax: 10,
    decomposeRowsMax: 10,
    decomposeColumnsMin: 6,
    decomposeColumnsMax: 10,
    tensMax: 10,
    inverseMax: 10,
    fluencyFactors: [3, 4, 6, 7, 8, 9],
    fluencyMultiplierMin: 2,
    fluencyMultiplierMax: 10,
  },
};

export function challengeCountForDifficulty(
  mission: Mission,
  difficulty: ChallengeDifficulty,
): number {
  return mission.challengeCount + DIFFICULTY_SETTINGS[difficulty].extraChallenges;
}

interface StoryTemplate {
  setup: (a: number, b: number) => string;
  question: string;
  unit: string;
  groupLabel: string;
}

interface InverseStoryTemplate {
  setup: (a: number, b: number, product: number) => string;
}

const EQUAL_GROUP_STORIES: StoryTemplate[] = [
  {
    setup: (groups, groupSize) =>
      `Eythen loads ${groups} rescue carts. Each cart carries ${groupSize} supply crates.`,
    question: "How many supply crates are loaded in all?",
    unit: "supply crates",
    groupLabel: "Cart",
  },
  {
    setup: (groups, groupSize) =>
      `There are ${groups} web-supply bins. Each bin holds ${groupSize} cartridges.`,
    question: "How many cartridges are there in all?",
    unit: "cartridges",
    groupLabel: "Bin",
  },
  {
    setup: (groups, groupSize) =>
      `Eythen packs ${groups} backpacks for rescue teams. Each backpack has ${groupSize} energy bars.`,
    question: "How many energy bars are packed?",
    unit: "energy bars",
    groupLabel: "Backpack",
  },
  {
    setup: (groups, groupSize) =>
      `The city has ${groups} rooftop gardens. Each garden has ${groupSize} flower pots.`,
    question: "How many flower pots are there?",
    unit: "flower pots",
    groupLabel: "Garden",
  },
];

const ARRAY_STORIES: StoryTemplate[] = [
  {
    setup: (rows, columns) =>
      `The Web Warehouse stacks ${rows} shelves of web cartridges. Each shelf holds ${columns} cartridges.`,
    question: "How many cartridges are stacked in all?",
    unit: "cartridges",
    groupLabel: "Shelf",
  },
  {
    setup: (rows, columns) =>
      `Eythen builds ${rows} rows of solar panels on a rooftop. Each row has ${columns} panels.`,
    question: "How many solar panels are there?",
    unit: "solar panels",
    groupLabel: "Row",
  },
  {
    setup: (rows, columns) =>
      `A rescue map has ${rows} rows of safe-zone tiles. Each row has ${columns} tiles.`,
    question: "How many safe-zone tiles are there?",
    unit: "safe-zone tiles",
    groupLabel: "Row",
  },
  {
    setup: (rows, columns) =>
      `The city garage has ${rows} rows of parking spots. Each row has ${columns} spots.`,
    question: "How many parking spots are there?",
    unit: "parking spots",
    groupLabel: "Row",
  },
];

const DECOMPOSE_STORIES: StoryTemplate[] = [
  {
    setup: (rows, columns) =>
      `A crate wall has ${rows} rows of ${columns} crates. Eythen splits the wall into a 5-row part and a ${rows - 5}-row part.`,
    question: "How many crates are on the wall?",
    unit: "crates",
    groupLabel: "Row",
  },
  {
    setup: (rows, columns) =>
      `Eythen counts a ${rows} by ${columns} array of web tiles. The array can be split into 5 and ${rows - 5}.`,
    question: "How many web tiles are there?",
    unit: "web tiles",
    groupLabel: "Row",
  },
  {
    setup: (rows, columns) =>
      `A rooftop garden has ${rows} rows of ${columns} planters. Eythen counts 5 rows first, then the rest.`,
    question: "How many planters are there?",
    unit: "planters",
    groupLabel: "Row",
  },
];

const TENS_STORIES: StoryTemplate[] = [
  {
    setup: (groups, tens) =>
      `${groups} supply trucks arrive. Each truck carries ${tens} stacks of 10 boxes.`,
    question: "How many boxes arrive in all?",
    unit: "boxes",
    groupLabel: "Truck",
  },
  {
    setup: (groups, tens) =>
      `Eythen loads ${groups} carts with ${tens} bundles of 10 web cartridges.`,
    question: "How many cartridges are loaded?",
    unit: "cartridges",
    groupLabel: "Cart",
  },
  {
    setup: (groups, tens) =>
      `The city store gets ${groups} deliveries. Each delivery has ${tens} boxes of 10 snacks.`,
    question: "How many snacks are delivered?",
    unit: "snacks",
    groupLabel: "Delivery",
  },
];

const FAIR_SHARE_STORIES: StoryTemplate[] = [
  {
    setup: (groups, groupSize) =>
      `${groups * groupSize} supply packs are shared equally among ${groups} rescue teams.`,
    question: "How many packs does each team get?",
    unit: "supply packs",
    groupLabel: "Team",
  },
  {
    setup: (groups, groupSize) =>
      `Eythen divides ${groups * groupSize} web cartridges equally into ${groups} bins.`,
    question: "How many cartridges go in each bin?",
    unit: "cartridges",
    groupLabel: "Bin",
  },
  {
    setup: (groups, groupSize) =>
      `${groups * groupSize} energy bars are shared equally among ${groups} helpers.`,
    question: "How many bars does each helper get?",
    unit: "energy bars",
    groupLabel: "Helper",
  },
];

const GROUPING_STORIES: StoryTemplate[] = [
  {
    setup: (groups, groupSize) =>
      `${groups * groupSize} supply packs are packed into crates of ${groupSize}.`,
    question: "How many crates are filled?",
    unit: "supply packs",
    groupLabel: "Crate",
  },
  {
    setup: (groups, groupSize) =>
      `Eythen puts ${groups * groupSize} web cartridges into boxes of ${groupSize}.`,
    question: "How many boxes are filled?",
    unit: "cartridges",
    groupLabel: "Box",
  },
  {
    setup: (groups, groupSize) =>
      `${groups * groupSize} snack bars are packed into bags of ${groupSize}.`,
    question: "How many bags are filled?",
    unit: "snack bars",
    groupLabel: "Bag",
  },
];

const INVERSE_STORIES: InverseStoryTemplate[] = [
  {
    setup: (a, b, product) =>
      `The web code shows a fact family with ${a}, ${b}, and ${product}. One number is hidden.`,
  },
  {
    setup: (a, b, product) =>
      `A city sign shows ${a} × ${b} = ${product}. Eythen needs the missing fact-family number.`,
  },
  {
    setup: (a, b, product) =>
      `A rescue drone is missing one number from the family ${a}, ${b}, ${product}.`,
  },
];

const FLUENCY_STORIES: StoryTemplate[] = [
  {
    setup: (groups, groupSize) =>
      `Web practice! Eythen packs ${groups} boxes with ${groupSize} cartridges each.`,
    question: "How many cartridges are packed?",
    unit: "cartridges",
    groupLabel: "Box",
  },
  {
    setup: (groups, groupSize) =>
      `${groups} rescue teams each carry ${groupSize} web canisters.`,
    question: "How many canisters are there?",
    unit: "canisters",
    groupLabel: "Team",
  },
  {
    setup: (groups, groupSize) =>
      `Eythen stacks ${groups} rows of ${groupSize} web tiles.`,
    question: "How many web tiles are there?",
    unit: "web tiles",
    groupLabel: "Row",
  },
];

function pick<T>(items: T[], random: () => number): T {
  return items[Math.floor(random() * items.length)];
}

function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return function random(): number {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randomInt(random: () => number, min: number, max: number): number {
  return min + Math.floor(random() * (max - min + 1));
}

function additionSentence(times: number, value: number): string {
  if (times <= 0) {
    return "0";
  }
  return Array.from({ length: times }, () => value).join(" + ");
}

function subtractionChain(total: number, step: number): string {
  const parts: string[] = [];
  let current = total;
  while (current > 0 && step > 0) {
    const next = current - step;
    parts.push(`${current} − ${step} = ${next}`);
    current = next;
  }
  return parts.join(", ");
}

function challengeId(
  mission: Mission,
  difficulty: ChallengeDifficulty,
  index: number,
): string {
  return `${mission.id}-${difficulty}-${index}`;
}

function equalGroupsChallenge(
  mission: Mission,
  random: () => number,
  difficulty: ChallengeDifficulty,
  index: number,
): Challenge {
  const settings = DIFFICULTY_SETTINGS[difficulty];
  const story = pick(EQUAL_GROUP_STORIES, random);
  const groups = randomInt(random, 2, settings.groupsMax);
  const groupSize = randomInt(random, 2, settings.factorMax);
  const total = groups * groupSize;
  return {
    id: challengeId(mission, difficulty, index),
    missionId: mission.id,
    skill: "equal-groups",
    standard: "3.ANR.3",
    story: story.setup(groups, groupSize),
    question: story.question,
    answer: total,
    visual: {
      type: "groups",
      groups,
      groupSize,
      total,
      unit: story.unit,
      groupLabel: story.groupLabel,
    },
    strategies: ["equal-groups", "skip-count", "repeated-addition"],
    explanationFrames: [
      `I made ${groups} equal groups of ${groupSize}, so ${groups} × ${groupSize} = ${total}.`,
      `I skip-counted ${groups} times by ${groupSize} and reached ${total}.`,
      `I used repeated addition: ${additionSentence(groups, groupSize)} = ${total}.`,
    ],
    hint: `There are ${groups} groups. Each group has ${groupSize}. Count one group, then count the groups.`,
    workedExample: `${groups} groups of ${groupSize} = ${groups} × ${groupSize} = ${total}.`,
  };
}

function arraysChallenge(
  mission: Mission,
  random: () => number,
  difficulty: ChallengeDifficulty,
  index: number,
): Challenge {
  const settings = DIFFICULTY_SETTINGS[difficulty];
  const story = pick(ARRAY_STORIES, random);
  const rows = randomInt(random, 2, settings.arrayRowsMax);
  const columns = randomInt(random, 2, settings.arrayColumnsMax);
  const total = rows * columns;
  return {
    id: challengeId(mission, difficulty, index),
    missionId: mission.id,
    skill: "arrays",
    standard: "3.ANR.3",
    story: story.setup(rows, columns),
    question: story.question,
    answer: total,
    visual: { type: "array", rows, columns, unit: story.unit },
    strategies: ["array-rows", "skip-count", "commutative"],
    explanationFrames: [
      `I saw ${rows} rows of ${columns}, so ${rows} × ${columns} = ${total}.`,
      `I skip-counted ${rows} times by ${columns} and reached ${total}.`,
      `I flipped the array: ${columns} columns of ${rows} also makes ${total}.`,
    ],
    hint: `There are ${rows} rows. Each row has ${columns}. Count one row, then count the rows.`,
    workedExample: `${rows} rows of ${columns} = ${rows} × ${columns} = ${total}.`,
  };
}

function decomposeChallenge(
  mission: Mission,
  random: () => number,
  difficulty: ChallengeDifficulty,
  index: number,
): Challenge {
  const settings = DIFFICULTY_SETTINGS[difficulty];
  const story = pick(DECOMPOSE_STORIES, random);
  const rows = randomInt(random, 6, settings.decomposeRowsMax);
  const columns = randomInt(
    random,
    settings.decomposeColumnsMin,
    settings.decomposeColumnsMax,
  );
  const total = rows * columns;
  const firstPart = 5;
  const secondPart = rows - firstPart;
  const firstProduct = firstPart * columns;
  const secondProduct = secondPart * columns;
  return {
    id: challengeId(mission, difficulty, index),
    missionId: mission.id,
    skill: "decompose",
    standard: "3.ANR.5",
    story: story.setup(rows, columns),
    question: story.question,
    answer: total,
    visual: {
      type: "array",
      rows,
      columns,
      splitAfter: firstPart,
      unit: story.unit,
    },
    strategies: ["decompose", "add-a-group", "doubling"],
    explanationFrames: [
      `I broke ${rows} into 5 + ${secondPart}. 5 × ${columns} = ${firstProduct}, and ${secondPart} × ${columns} = ${secondProduct}. ${firstProduct} + ${secondProduct} = ${total}.`,
      `I knew 5 × ${columns} = ${firstProduct}, then added ${secondPart} more groups of ${columns}: ${firstProduct} + ${secondProduct} = ${total}.`,
      `I used a smaller fact and adjusted to reach ${total}.`,
    ],
    hint: `Split the ${rows} rows into 5 rows and ${secondPart} rows. Find each part, then add.`,
    workedExample: `5 × ${columns} = ${firstProduct}; ${secondPart} × ${columns} = ${secondProduct}; ${firstProduct} + ${secondProduct} = ${total}.`,
  };
}

function tensChallenge(
  mission: Mission,
  random: () => number,
  difficulty: ChallengeDifficulty,
  index: number,
): Challenge {
  const settings = DIFFICULTY_SETTINGS[difficulty];
  const story = pick(TENS_STORIES, random);
  const groups = randomInt(random, 2, settings.groupsMax);
  const tens = randomInt(random, 1, settings.tensMax);
  const total = groups * tens * 10;
  return {
    id: challengeId(mission, difficulty, index),
    missionId: mission.id,
    skill: "tens",
    standard: "3.ANR.3",
    story: story.setup(groups, tens),
    question: story.question,
    answer: total,
    visual: { type: "tens", groups, tensPerGroup: tens, unit: story.unit },
    strategies: ["place-value", "skip-count", "repeated-addition"],
    explanationFrames: [
      `${groups} × ${tens} tens = ${groups * tens} tens = ${total}.`,
      `I skip-counted ${groups} times by ${tens * 10} and reached ${total}.`,
      `I used repeated addition: ${additionSentence(groups, tens * 10)} = ${total}.`,
    ],
    hint: `Think of ${tens * 10} as ${tens} tens. Multiply ${groups} × ${tens} = ${groups * tens}, then add the zero.`,
    workedExample: `${groups} × ${tens * 10} = ${groups} × ${tens} tens = ${groups * tens} tens = ${total}.`,
  };
}

function fairShareChallenge(
  mission: Mission,
  random: () => number,
  difficulty: ChallengeDifficulty,
  index: number,
): Challenge {
  const settings = DIFFICULTY_SETTINGS[difficulty];
  const story = pick(FAIR_SHARE_STORIES, random);
  const groups = randomInt(random, 2, settings.groupsMax);
  const groupSize = randomInt(random, 2, settings.factorMax);
  const total = groups * groupSize;
  return {
    id: challengeId(mission, difficulty, index),
    missionId: mission.id,
    skill: "fair-share",
    standard: "3.ANR.4",
    story: story.setup(groups, groupSize),
    question: story.question,
    answer: groupSize,
    visual: {
      type: "share",
      groups,
      total,
      unit: story.unit,
      groupLabel: story.groupLabel,
    },
    strategies: ["fair-share", "inverse", "skip-count"],
    explanationFrames: [
      `I shared ${total} into ${groups} equal groups. Each group got ${groupSize}.`,
      `I thought: ${groups} × ? = ${total}. ${groups} × ${groupSize} = ${total}, so each group gets ${groupSize}.`,
      `I skip-counted ${groups} times by ${groupSize} to reach ${total}, so each group gets ${groupSize}.`,
    ],
    hint: `Deal the ${total} items one at a time into ${groups} equal groups. How many does each group get?`,
    workedExample: `${total} ÷ ${groups} = ${groupSize}. Each group gets ${groupSize}.`,
  };
}

function groupingChallenge(
  mission: Mission,
  random: () => number,
  difficulty: ChallengeDifficulty,
  index: number,
): Challenge {
  const settings = DIFFICULTY_SETTINGS[difficulty];
  const story = pick(GROUPING_STORIES, random);
  const groups = randomInt(random, 2, settings.groupsMax);
  const groupSize = randomInt(random, 2, settings.factorMax);
  const total = groups * groupSize;
  return {
    id: challengeId(mission, difficulty, index),
    missionId: mission.id,
    skill: "grouping",
    standard: "3.ANR.4",
    story: story.setup(groups, groupSize),
    question: story.question,
    answer: groups,
    visual: {
      type: "grouping",
      total,
      groupSize,
      unit: story.unit,
      groupLabel: story.groupLabel,
    },
    strategies: ["repeated-subtraction", "skip-count", "inverse"],
    explanationFrames: [
      `I made groups of ${groupSize} from ${total}. ${total} ÷ ${groupSize} = ${groups}.`,
      `I used repeated subtraction: ${subtractionChain(total, groupSize)}.`,
      `I thought: ? × ${groupSize} = ${total}. ${groups} × ${groupSize} = ${total}.`,
    ],
    hint: `Start at ${total} and subtract ${groupSize} until you reach 0. Count the groups.`,
    workedExample: `${total} ÷ ${groupSize} = ${groups}. You can fill ${groups} groups.`,
  };
}

function inverseChallenge(
  mission: Mission,
  random: () => number,
  difficulty: ChallengeDifficulty,
  index: number,
): Challenge {
  const settings = DIFFICULTY_SETTINGS[difficulty];
  const story = pick(INVERSE_STORIES, random);
  const a = randomInt(random, 2, settings.inverseMax);
  const b = randomInt(random, 2, settings.inverseMax);
  const product = a * b;
  const variant = randomInt(random, 0, 3);
  let question: string;
  let answer: number;
  let hidden: "a" | "b";
  if (variant === 0) {
    hidden = "b";
    question = `${a} × ? = ${product}`;
    answer = b;
  } else if (variant === 1) {
    hidden = "a";
    question = `? × ${b} = ${product}`;
    answer = a;
  } else if (variant === 2) {
    hidden = "a";
    question = `${product} ÷ ${b} = ?`;
    answer = a;
  } else {
    hidden = "b";
    question = `${product} ÷ ${a} = ?`;
    answer = b;
  }
  const countBy = answer === a ? b : a;
  return {
    id: challengeId(mission, difficulty, index),
    missionId: mission.id,
    skill: "inverse",
    standard: "3.ANR.5",
    story: story.setup(a, b, product),
    question,
    answer,
    visual: { type: "fact-family", a, b, product, hidden },
    strategies: ["fact-family", "inverse", "skip-count"],
    explanationFrames: [
      `I used the fact family: ${a} × ${b} = ${product}, so the missing number is ${answer}.`,
      `I used the inverse fact: ${product} ÷ ${a} = ${b} and ${product} ÷ ${b} = ${a}.`,
      `I counted by ${countBy} ${answer} times to reach ${product}.`,
    ],
    hint: `Use the fact family: ${a} × ${b} = ${product}.`,
    workedExample: `${a} × ${b} = ${product}, so ${product} ÷ ${b} = ${a} and ${product} ÷ ${a} = ${b}.`,
  };
}

function fluencyChallenge(
  mission: Mission,
  random: () => number,
  difficulty: ChallengeDifficulty,
  index: number,
): Challenge {
  const settings = DIFFICULTY_SETTINGS[difficulty];
  const story = pick(FLUENCY_STORIES, random);
  const a = pick(settings.fluencyFactors, random);
  const b = randomInt(
    random,
    settings.fluencyMultiplierMin,
    settings.fluencyMultiplierMax,
  );
  const total = a * b;
  let strategies: StrategyId[];
  if (a === 2) {
    strategies = ["doubling", "skip-count", "recall"];
  } else if (a === 5) {
    strategies = ["skip-count", "add-a-group", "recall"];
  } else if (a === 10) {
    strategies = ["place-value", "skip-count", "recall"];
  } else {
    strategies = ["recall", "skip-count", "equal-groups"];
  }
  return {
    id: challengeId(mission, difficulty, index),
    missionId: mission.id,
    skill: "fluency",
    standard: "3.ANR.5",
    story: story.setup(a, b),
    question: story.question,
    answer: total,
    visual: {
      type: "groups",
      groups: a,
      groupSize: b,
      total,
      unit: story.unit,
      groupLabel: story.groupLabel,
    },
    strategies,
    explanationFrames: [
      `I know ${a} × ${b} = ${total} by heart.`,
      `I counted by ${b} ${a} times to reach ${total}.`,
      `I used a fact I know to get ${total}.`,
    ],
    hint: `This is a fact to know by heart: ${a} × ${b}.`,
    workedExample: `${a} × ${b} = ${total}.`,
  };
}

function generateChallenge(
  mission: Mission,
  random: () => number,
  difficulty: ChallengeDifficulty,
  index: number,
): Challenge {
  switch (mission.skill) {
    case "equal-groups":
      return equalGroupsChallenge(mission, random, difficulty, index);
    case "arrays":
      return arraysChallenge(mission, random, difficulty, index);
    case "decompose":
      return decomposeChallenge(mission, random, difficulty, index);
    case "tens":
      return tensChallenge(mission, random, difficulty, index);
    case "fair-share":
      return fairShareChallenge(mission, random, difficulty, index);
    case "grouping":
      return groupingChallenge(mission, random, difficulty, index);
    case "inverse":
      return inverseChallenge(mission, random, difficulty, index);
    case "fluency":
      return fluencyChallenge(mission, random, difficulty, index);
  }
}

export function generateMissionChallenges(
  mission: Mission,
  seed: number,
  difficulty: ChallengeDifficulty = "medium",
): Challenge[] {
  const random = mulberry32(seed);
  return Array.from(
    { length: challengeCountForDifficulty(mission, difficulty) },
    (_, index) => generateChallenge(mission, random, difficulty, index),
  );
}

export function isCorrectAnswer(challenge: Challenge, rawValue: string): boolean {
  const normalized = rawValue.trim();
  if (!/^\d+$/.test(normalized)) {
    return false;
  }
  return Number.parseInt(normalized, 10) === challenge.answer;
}

function factParts(challenge: Challenge): { a: number; b: number; product: number } {
  const visual = challenge.visual;
  switch (visual.type) {
    case "groups":
      return { a: visual.groups, b: visual.groupSize, product: visual.total };
    case "array":
      return { a: visual.rows, b: visual.columns, product: visual.rows * visual.columns };
    case "tens":
      return {
        a: visual.groups,
        b: visual.tensPerGroup * 10,
        product: visual.groups * visual.tensPerGroup * 10,
      };
    case "share":
      return { a: visual.groups, b: visual.total / visual.groups, product: visual.total };
    case "grouping":
      return { a: visual.total / visual.groupSize, b: visual.groupSize, product: visual.total };
    case "fact-family":
      return { a: visual.a, b: visual.b, product: visual.product };
  }
}

/**
 * A short, strategy-specific nudge. It guides the next step without replacing
 * the visual model or the child's own thinking.
 */
export function getStrategyHint(strategy: StrategyId, challenge: Challenge): string {
  const { a, b, product } = factParts(challenge);

  switch (strategy) {
    case "equal-groups":
      return `There are ${a} equal groups with ${b} in each group. Count one group, then count the groups.`;
    case "skip-count":
      if (b === 0 || a === 0) {
        return "When one factor is 0, the product is 0.";
      }
      return `Count by ${b}: ${b}, ${b * 2}, ${b * 3}, ... until you reach ${product}.`;
    case "repeated-addition":
      return `Use repeated addition: ${additionSentence(a, b)} = ${product}.`;
    case "array-rows":
      return `There are ${a} rows. Each row has ${b}. Count one row, then count the rows.`;
    case "commutative":
      return `Flip the array: ${a} × ${b} is the same as ${b} × ${a} = ${product}.`;
    case "decompose": {
      const visual = challenge.visual;
      if (visual.type === "array" && visual.splitAfter) {
        const second = visual.rows - visual.splitAfter;
        return `Split the ${visual.rows} rows into ${visual.splitAfter} rows and ${second} rows. Find ${visual.splitAfter} × ${visual.columns} and ${second} × ${visual.columns}, then add.`;
      }
      return `Break one factor into easier parts, multiply each part, and add the products.`;
    }
    case "doubling":
      if (a > 0 && a % 2 === 0) {
        return `${a} is 2 × ${a / 2}. Find ${a / 2} × ${b} = ${(a / 2) * b}, then double it to get ${product}.`;
      }
      return `Find a fact you know close to ${a} × ${b}, then double or adjust.`;
    case "add-a-group":
      if (a <= 0) {
        return "0 groups means 0.";
      }
      return `${a} × ${b} = ${a - 1} × ${b} + ${b} = ${(a - 1) * b} + ${b} = ${product}.`;
    case "subtract-a-group":
      return `${a} × ${b} = ${a + 1} × ${b} − ${b} = ${(a + 1) * b} − ${b} = ${product}.`;
    case "near-squares":
      return `Use a square fact close to ${a} × ${b}, then add or subtract one group.`;
    case "place-value":
      if (challenge.visual.type === "tens") {
        return `${b} is ${b / 10} tens. ${a} × ${b / 10} tens = ${a * (b / 10)} tens = ${product}.`;
      }
      return `Break the number into tens and ones.`;
    case "fair-share":
      return `Deal the ${product} items one at a time into ${a} equal groups.`;
    case "repeated-subtraction":
      return `Start at ${product} and subtract ${b} until you reach 0. Count the subtractions.`;
    case "inverse": {
      const visual = challenge.visual;
      if (visual.type === "fact-family") {
        const known = visual.hidden === "a" ? visual.b : visual.a;
        return `Think: ${known} × ? = ${visual.product}. What number times ${known} makes ${visual.product}?`;
      }
      if (visual.type === "share") {
        return `Think: ${visual.groups} × ? = ${visual.total}. How many in each group?`;
      }
      if (visual.type === "grouping") {
        return `Think: ? × ${visual.groupSize} = ${visual.total}. How many groups fit?`;
      }
      return `Use the related multiplication fact to find the missing number.`;
    }
    case "fact-family": {
      const visual = challenge.visual;
      if (visual.type === "fact-family") {
        return `The fact family uses ${visual.a}, ${visual.b}, and ${visual.product}. Write the related facts, then find the missing number.`;
      }
      return `The fact family uses ${a}, ${b}, and ${product}. Write the related multiplication and division facts.`;
    }
    case "recall":
      return `This is a fact to know by heart: ${a} × ${b} = ${product}.`;
  }
}
