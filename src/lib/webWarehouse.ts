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
  difficulty: ChallengeDifficulty;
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
  { id: "easy", label: "Easy", description: "One clear step with a helpful model." },
  { id: "medium", label: "Medium", description: "Connect two facts or follow a short plan." },
  { id: "hard", label: "Hard", description: "Solve a multi-step problem and combine your results." },
];

interface DifficultySettings {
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
    groupsMax: 4,
    factorMax: 5,
    arrayRowsMax: 4,
    arrayColumnsMax: 5,
    decomposeRowsMax: 6,
    decomposeColumnsMin: 2,
    decomposeColumnsMax: 3,
    tensMax: 3,
    inverseMax: 5,
    fluencyFactors: [0, 1, 2, 5, 10],
    fluencyMultiplierMin: 0,
    fluencyMultiplierMax: 5,
  },
  medium: {
    groupsMax: 5,
    factorMax: 7,
    arrayRowsMax: 5,
    arrayColumnsMax: 7,
    decomposeRowsMax: 7,
    decomposeColumnsMin: 3,
    decomposeColumnsMax: 6,
    tensMax: 4,
    inverseMax: 7,
    fluencyFactors: [3, 4, 6, 7, 8, 9],
    fluencyMultiplierMin: 2,
    fluencyMultiplierMax: 8,
  },
  hard: {
    groupsMax: 5,
    factorMax: 7,
    arrayRowsMax: 5,
    arrayColumnsMax: 7,
    decomposeRowsMax: 8,
    decomposeColumnsMin: 3,
    decomposeColumnsMax: 7,
    tensMax: 4,
    inverseMax: 7,
    fluencyFactors: [3, 4, 6, 7, 8, 9],
    fluencyMultiplierMin: 2,
    fluencyMultiplierMax: 8,
  },
};

export function challengeCountForDifficulty(
  mission: Mission,
  _difficulty: ChallengeDifficulty,
): number {
  return mission.challengeCount;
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
      `${groups} supply trucks arrive. Each truck carries ${tens} ${tens === 1 ? "stack" : "stacks"} of 10 boxes.`,
    question: "How many boxes arrive in all?",
    unit: "boxes",
    groupLabel: "Truck",
  },
  {
    setup: (groups, tens) =>
      `Eythen loads ${groups} carts with ${tens} ${tens === 1 ? "bundle" : "bundles"} of 10 web cartridges.`,
    question: "How many cartridges are loaded?",
    unit: "cartridges",
    groupLabel: "Cart",
  },
  {
    setup: (groups, tens) =>
      `The city store gets ${groups} deliveries. Each delivery has ${tens} ${tens === 1 ? "box" : "boxes"} of 10 snacks.`,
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

function pluralGroupLabel(label: string): string {
  const normalized = label.toLowerCase();
  return normalized.endsWith("x") ? `${normalized}es` : `${normalized}s`;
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
  return `${mission.id}-reasoning2-${difficulty}-${index}`;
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
  const firstTotal = groups * groupSize;
  let storyText = story.setup(groups, groupSize);
  let question = story.question;
  let answer = firstTotal;
  let explanationFrames = [
    `I made ${groups} equal groups of ${groupSize}, so ${groups} × ${groupSize} = ${firstTotal}.`,
    `I skip-counted ${groups} times by ${groupSize} and reached ${firstTotal}.`,
    `I used repeated addition: ${additionSentence(groups, groupSize)} = ${firstTotal}.`,
  ];
  let hint = `There are ${groups} groups. Each group has ${groupSize}. Count one group, then count the groups.`;
  let workedExample = `${groups} groups of ${groupSize} = ${groups} × ${groupSize} = ${firstTotal}.`;

  if (difficulty === "medium") {
    const extraPerGroup = 2;
    const addedTotal = groups * extraPerGroup;
    answer = firstTotal + addedTotal;
    storyText = `${storyText} A helper adds ${extraPerGroup} more ${story.unit} to every group.`;
    question = `How many ${story.unit} are there after the helper is done?`;
    explanationFrames = [
      `First I found the original amount: ${groups} × ${groupSize} = ${firstTotal}.`,
      `The helper adds ${extraPerGroup} to each of ${groups} groups, so that is ${groups} × ${extraPerGroup} = ${addedTotal} more.`,
      `I combined the two amounts: ${firstTotal} + ${addedTotal} = ${answer}.`,
    ];
    hint = `Find the original total first. Then count the extra ${extraPerGroup} items in each of the ${groups} groups.`;
    workedExample = `${groups} × ${groupSize} = ${firstTotal}; ${groups} × ${extraPerGroup} = ${addedTotal}; ${firstTotal} + ${addedTotal} = ${answer}.`;
  } else if (difficulty === "hard") {
    const secondGroups = randomInt(random, 2, 3);
    const secondGroupSize = randomInt(random, 2, 4);
    const secondTotal = secondGroups * secondGroupSize;
    answer = firstTotal + secondTotal;
    storyText = `${storyText} Another team prepares ${secondGroups} more groups with ${secondGroupSize} ${story.unit} in each group.`;
    question = `How many ${story.unit} are there altogether?`;
    explanationFrames = [
      `The first set has ${groups} × ${groupSize} = ${firstTotal}.`,
      `The second set has ${secondGroups} × ${secondGroupSize} = ${secondTotal}.`,
      `I added both totals: ${firstTotal} + ${secondTotal} = ${answer}.`,
    ];
    hint = `Find each set's total separately. Then add the two totals together.`;
    workedExample = `${groups} × ${groupSize} = ${firstTotal}; ${secondGroups} × ${secondGroupSize} = ${secondTotal}; ${firstTotal} + ${secondTotal} = ${answer}.`;
  }

  return {
    id: challengeId(mission, difficulty, index),
    missionId: mission.id,
    difficulty,
    skill: "equal-groups",
    standard: "3.ANR.3",
    story: storyText,
    question,
    answer,
    visual: {
      type: "groups",
      groups,
      groupSize,
      total: firstTotal,
      unit: story.unit,
      groupLabel: story.groupLabel,
    },
    strategies: ["equal-groups", "skip-count", "repeated-addition"],
    explanationFrames,
    hint,
    workedExample,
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
  const firstTotal = rows * columns;
  let storyText = story.setup(rows, columns);
  let question = story.question;
  let answer = firstTotal;
  let explanationFrames = [
    `I saw ${rows} rows of ${columns}, so ${rows} × ${columns} = ${firstTotal}.`,
    `I skip-counted ${rows} times by ${columns} and reached ${firstTotal}.`,
    `I flipped the array: ${columns} columns of ${rows} also makes ${firstTotal}.`,
  ];
  let hint = `There are ${rows} rows. Each row has ${columns}. Count one row, then count the rows.`;
  let workedExample = `${rows} rows of ${columns} = ${rows} × ${columns} = ${firstTotal}.`;

  if (difficulty === "medium") {
    const extraRowTotal = columns;
    answer = firstTotal + extraRowTotal;
    storyText = `${storyText} The team adds one more full row with ${columns} ${story.unit}.`;
    question = `How many ${story.unit} are there after the new row is added?`;
    explanationFrames = [
      `The first ${rows} rows hold ${rows} × ${columns} = ${firstTotal}.`,
      `The new row adds ${columns} more ${story.unit}.`,
      `I combined them: ${firstTotal} + ${columns} = ${answer}.`,
    ];
    hint = `Find the total in the rows already shown. Then add the ${columns} items in the new row.`;
    workedExample = `${rows} × ${columns} = ${firstTotal}; ${firstTotal} + ${columns} = ${answer}.`;
  } else if (difficulty === "hard") {
    const secondRows = randomInt(random, 2, 3);
    const secondColumns = randomInt(random, 2, 4);
    const secondTotal = secondRows * secondColumns;
    answer = firstTotal + secondTotal;
    storyText = `${storyText} A second array has ${secondRows} rows with ${secondColumns} ${story.unit} in each row.`;
    question = `How many ${story.unit} are in both arrays altogether?`;
    explanationFrames = [
      `The first array has ${rows} × ${columns} = ${firstTotal}.`,
      `The second array has ${secondRows} × ${secondColumns} = ${secondTotal}.`,
      `I added the two arrays: ${firstTotal} + ${secondTotal} = ${answer}.`,
    ];
    hint = `Find the number in each array separately. Then add the two totals.`;
    workedExample = `${rows} × ${columns} = ${firstTotal}; ${secondRows} × ${secondColumns} = ${secondTotal}; ${firstTotal} + ${secondTotal} = ${answer}.`;
  }

  return {
    id: challengeId(mission, difficulty, index),
    missionId: mission.id,
    difficulty,
    skill: "arrays",
    standard: "3.ANR.3",
    story: storyText,
    question,
    answer,
    visual: { type: "array", rows, columns, unit: story.unit },
    strategies: ["array-rows", "skip-count", "commutative"],
    explanationFrames,
    hint,
    workedExample,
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
  const firstPart = difficulty === "medium" ? randomInt(random, 3, 5) : 5;
  const secondPart = rows - firstPart;
  const total = rows * columns;
  const firstProduct = firstPart * columns;
  const secondProduct = secondPart * columns;
  let storyText = story.setup(rows, columns);
  let question = story.question;
  let answer = total;
  let explanationFrames = [
    `I broke ${rows} into ${firstPart} + ${secondPart}. ${firstPart} × ${columns} = ${firstProduct}, and ${secondPart} × ${columns} = ${secondProduct}. ${firstProduct} + ${secondProduct} = ${total}.`,
    `I knew ${firstPart} × ${columns} = ${firstProduct}, then added ${secondPart} more groups of ${columns}: ${firstProduct} + ${secondProduct} = ${total}.`,
    `I used a smaller fact and adjusted to reach ${total}.`,
  ];
  let hint = `Split the ${rows} rows into ${firstPart} rows and ${secondPart} rows. Find each part, then add.`;
  let workedExample = `${firstPart} × ${columns} = ${firstProduct}; ${secondPart} × ${columns} = ${secondProduct}; ${firstProduct} + ${secondProduct} = ${total}.`;

  if (difficulty === "medium") {
    answer = secondProduct;
    storyText = `An array has ${rows} rows with ${columns} ${story.unit} in each row. The first ${firstPart} rows are already counted.`;
    question = `How many ${story.unit} are in the remaining rows?`;
    explanationFrames = [
      `I found the rows still to count: ${rows} − ${firstPart} = ${secondPart}.`,
      `The remaining rows hold ${secondPart} × ${columns} = ${answer} ${story.unit}.`,
      `I split the array into a packed part and a part still to fill, then counted the second part.`,
    ];
    hint = `First find how many rows remain. Then multiply that row count by the number of ${story.unit} in each row.`;
    workedExample = `${rows} − ${firstPart} = ${secondPart} rows; ${secondPart} × ${columns} = ${answer} ${story.unit}.`;
  } else if (difficulty === "hard") {
    const secondRows = randomInt(random, 6, settings.decomposeRowsMax);
    const secondColumns = randomInt(random, settings.decomposeColumnsMin, settings.decomposeColumnsMax);
    const secondFirstPart = 5;
    const secondRemainingRows = secondRows - secondFirstPart;
    const secondFirstProduct = secondFirstPart * secondColumns;
    const secondRemainingProduct = secondRemainingRows * secondColumns;
    const secondTotal = secondRows * secondColumns;
    answer = total + secondTotal;
    storyText = `${story.setup(rows, columns)} A second array has ${secondRows} rows with ${secondColumns} ${story.unit} in each row.`;
    question = `How many ${story.unit} are in both arrays altogether?`;
    explanationFrames = [
      `For the first array, ${firstPart} × ${columns} = ${firstProduct} and ${secondPart} × ${columns} = ${secondProduct}, so it has ${total} ${story.unit}.`,
      `For the second array, ${secondFirstPart} × ${secondColumns} = ${secondFirstProduct} and ${secondRemainingRows} × ${secondColumns} = ${secondRemainingProduct}, so it has ${secondTotal} ${story.unit}.`,
      `I combined both arrays: ${total} + ${secondTotal} = ${answer} ${story.unit}.`,
    ];
    hint = `Decompose each array into easier parts. Find each array's total, then add the totals.`;
    workedExample = `First array: ${firstProduct} + ${secondProduct} = ${total}; second array: ${secondFirstProduct} + ${secondRemainingProduct} = ${secondTotal}; ${total} + ${secondTotal} = ${answer}.`;
  }

  return {
    id: challengeId(mission, difficulty, index),
    missionId: mission.id,
    difficulty,
    skill: "decompose",
    standard: "3.ANR.5",
    story: storyText,
    question,
    answer,
    visual: {
      type: "array",
      rows,
      columns,
      splitAfter: firstPart,
      unit: story.unit,
    },
    strategies: ["decompose", "add-a-group", "doubling"],
    explanationFrames,
    hint,
    workedExample,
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
  const firstTotal = groups * tens * 10;
  let storyText = story.setup(groups, tens);
  let question = story.question;
  let answer = firstTotal;
  let explanationFrames = [
    `${groups} × ${tens} tens = ${groups * tens} tens = ${firstTotal}.`,
    `I skip-counted ${groups} times by ${tens * 10} and reached ${firstTotal}.`,
    `I used repeated addition: ${additionSentence(groups, tens * 10)} = ${firstTotal}.`,
  ];
  let hint = `Think of ${tens * 10} as ${tens} tens. Multiply ${groups} × ${tens} = ${groups * tens}, then add the zero.`;
  let workedExample = `${groups} × ${tens * 10} = ${groups} × ${tens} tens = ${groups * tens} tens = ${firstTotal}.`;

  if (difficulty === "medium") {
    const extraTens = 2;
    const extraTotal = extraTens * 10;
    answer = firstTotal + extraTotal;
    storyText = `${storyText} A helper brings ${extraTens} more stacks of 10 ${story.unit}.`;
    question = `How many ${story.unit} are there altogether?`;
    explanationFrames = [
      `The first delivery brings ${groups} × ${tens} tens = ${firstTotal} ${story.unit}.`,
      `${extraTens} more stacks of 10 make ${extraTens} × 10 = ${extraTotal} ${story.unit}.`,
      `I add both amounts: ${firstTotal} + ${extraTotal} = ${answer} ${story.unit}.`,
    ];
    hint = `Find the number of ${story.unit} in the first delivery. Then count the extra stacks and add.`;
    workedExample = `${groups} × ${tens} × 10 = ${firstTotal}; ${extraTens} × 10 = ${extraTotal}; ${firstTotal} + ${extraTotal} = ${answer} ${story.unit}.`;
  } else if (difficulty === "hard") {
    const secondGroups = randomInt(random, 2, 3);
    const secondTens = randomInt(random, 2, 3);
    const secondTotal = secondGroups * secondTens * 10;
    answer = firstTotal + secondTotal;
    storyText = `${storyText} A second delivery includes ${secondGroups} loads of ${secondTens} stacks of 10 ${story.unit} each.`;
    question = `How many ${story.unit} arrived in both deliveries altogether?`;
    explanationFrames = [
      `The first delivery has ${groups} × ${tens} × 10 = ${firstTotal} ${story.unit}.`,
      `The second delivery has ${secondGroups} × ${secondTens} × 10 = ${secondTotal} ${story.unit}.`,
      `I combine both deliveries: ${firstTotal} + ${secondTotal} = ${answer} ${story.unit}.`,
    ];
    hint = `Work out the number of ${story.unit} in each delivery separately. Then add the totals.`;
    workedExample = `${groups} × ${tens} × 10 = ${firstTotal}; ${secondGroups} × ${secondTens} × 10 = ${secondTotal}; ${firstTotal} + ${secondTotal} = ${answer} ${story.unit}.`;
  }

  return {
    id: challengeId(mission, difficulty, index),
    missionId: mission.id,
    difficulty,
    skill: "tens",
    standard: "3.ANR.3",
    story: storyText,
    question,
    answer,
    visual: { type: "tens", groups, tensPerGroup: tens, unit: story.unit },
    strategies: ["place-value", "skip-count", "repeated-addition"],
    explanationFrames,
    hint,
    workedExample,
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
  const firstTotal = groups * groupSize;
  let storyText = story.setup(groups, groupSize);
  let question = story.question;
  let answer = groupSize;
  let total = firstTotal;
  let explanationFrames = [
    `I shared ${firstTotal} into ${groups} equal groups. Each group got ${groupSize}.`,
    `I thought: ${groups} × ? = ${firstTotal}. ${groups} × ${groupSize} = ${firstTotal}, so each group gets ${groupSize}.`,
    `I skip-counted ${groups} times by ${groupSize} to reach ${firstTotal}, so each group gets ${groupSize}.`,
  ];
  let hint = `Deal the ${firstTotal} items one at a time into ${groups} equal groups. How many does each group get?`;
  let workedExample = `${firstTotal} ÷ ${groups} = ${groupSize}. Each group gets ${groupSize}.`;

  if (difficulty === "medium") {
    const extraPerTeam = randomInt(random, 2, 3);
    const extraTotal = groups * extraPerTeam;
    total = firstTotal + extraTotal;
    answer = groupSize + extraPerTeam;
    storyText = `${story.setup(groups, groupSize)} A second delivery brings ${extraTotal} more ${story.unit}, shared equally into the same ${groups} groups.`;
    question = `How many ${story.unit} does each group get from both deliveries?`;
    explanationFrames = [
      `The first delivery gives each group ${firstTotal} ÷ ${groups} = ${groupSize} ${story.unit}.`,
      `The second delivery gives each group ${extraTotal} ÷ ${groups} = ${extraPerTeam} more ${story.unit}.`,
      `Each group gets ${groupSize} + ${extraPerTeam} = ${answer} ${story.unit} altogether.`,
    ];
    hint = `Find each group's share from each delivery. Then combine the two shares.`;
    workedExample = `${firstTotal} ÷ ${groups} = ${groupSize}; ${extraTotal} ÷ ${groups} = ${extraPerTeam}; ${groupSize} + ${extraPerTeam} = ${answer}.`;
  } else if (difficulty === "hard") {
    const extraPerTeam = randomInt(random, 2, 3);
    const usedPerTeam = 1;
    const extraTotal = groups * extraPerTeam;
    total = firstTotal + extraTotal;
    answer = groupSize + extraPerTeam - usedPerTeam;
    storyText = `${story.setup(groups, groupSize)} A second delivery brings ${extraTotal} more ${story.unit}, shared equally into the same ${groups} groups. Each group uses ${usedPerTeam} item.`;
    question = `How many ${story.unit} does each group have left?`;
    explanationFrames = [
      `The first delivery gives each group ${firstTotal} ÷ ${groups} = ${groupSize} ${story.unit}.`,
      `The second delivery gives each group ${extraTotal} ÷ ${groups} = ${extraPerTeam} more ${story.unit}.`,
      `After using ${usedPerTeam}, each group has ${groupSize} + ${extraPerTeam} − ${usedPerTeam} = ${answer} ${story.unit}.`,
    ];
    hint = `Find and combine each group's two shares. Then subtract the items each group used.`;
    workedExample = `${firstTotal} ÷ ${groups} = ${groupSize}; ${extraTotal} ÷ ${groups} = ${extraPerTeam}; ${groupSize} + ${extraPerTeam} − ${usedPerTeam} = ${answer}.`;
  }

  return {
    id: challengeId(mission, difficulty, index),
    missionId: mission.id,
    difficulty,
    skill: "fair-share",
    standard: "3.ANR.4",
    story: storyText,
    question,
    answer,
    visual: {
      type: "share",
      groups,
      total,
      unit: story.unit,
      groupLabel: story.groupLabel,
    },
    strategies: ["fair-share", "inverse", "skip-count"],
    explanationFrames,
    hint,
    workedExample,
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
  const firstTotal = groups * groupSize;
  const groupPlural = pluralGroupLabel(story.groupLabel);
  let storyText = story.setup(groups, groupSize);
  let question = story.question;
  let total = firstTotal;
  let answer = groups;
  let explanationFrames = [
    `I made groups of ${groupSize} from ${firstTotal}. ${firstTotal} ÷ ${groupSize} = ${groups}.`,
    `I used repeated subtraction: ${subtractionChain(firstTotal, groupSize)}.`,
    `I thought: ? × ${groupSize} = ${firstTotal}. ${groups} × ${groupSize} = ${firstTotal}.`,
  ];
  let hint = `Start at ${firstTotal} and subtract ${groupSize} until you reach 0. Count the groups.`;
  let workedExample = `${firstTotal} ÷ ${groupSize} = ${groups}. You can fill ${groups} groups.`;

  if (difficulty === "medium") {
    total = firstTotal + groupSize;
    answer = groups + 1;
    storyText = `${story.setup(groups, groupSize)} One more full ${story.groupLabel.toLowerCase()} arrives with ${groupSize} ${story.unit}.`;
    question = `How many ${groupPlural} can be filled now?`;
    explanationFrames = [
      `The first load fills ${firstTotal} ÷ ${groupSize} = ${groups} ${groupPlural}.`,
      `The extra ${groupSize} ${story.unit} fill one more ${story.groupLabel.toLowerCase()}.`,
      `There are ${groups} + 1 = ${answer} ${groupPlural} altogether.`,
    ];
    hint = `Find how many full groups the first load makes. Then count the extra full group.`;
    workedExample = `${firstTotal} ÷ ${groupSize} = ${groups}; ${groups} + 1 = ${answer} groups.`;
  } else if (difficulty === "hard") {
    const secondGroups = randomInt(random, 2, 3);
    const secondGroupSize = randomInt(random, 2, 4);
    const secondTotal = secondGroups * secondGroupSize;
    total = firstTotal + secondTotal;
    answer = groups + secondGroups;
    storyText = `${story.setup(groups, groupSize)} A second delivery has ${secondTotal} ${story.unit}, packed into ${groupPlural} of ${secondGroupSize}.`;
    question = `How many ${groupPlural} are needed for both deliveries?`;
    explanationFrames = [
      `The first delivery fills ${firstTotal} ÷ ${groupSize} = ${groups} ${groupPlural}.`,
      `The second delivery fills ${secondTotal} ÷ ${secondGroupSize} = ${secondGroups} ${groupPlural}.`,
      `I combine the groups: ${groups} + ${secondGroups} = ${answer} ${groupPlural}.`,
    ];
    hint = `Group each delivery using its own group size. Then add the number of groups.`;
    workedExample = `${firstTotal} ÷ ${groupSize} = ${groups}; ${secondTotal} ÷ ${secondGroupSize} = ${secondGroups}; ${groups} + ${secondGroups} = ${answer}.`;
  }

  return {
    id: challengeId(mission, difficulty, index),
    missionId: mission.id,
    difficulty,
    skill: "grouping",
    standard: "3.ANR.4",
    story: storyText,
    question,
    answer,
    visual: {
      type: "grouping",
      total,
      groupSize,
      unit: story.unit,
      groupLabel: story.groupLabel,
    },
    strategies: ["repeated-subtraction", "skip-count", "inverse"],
    explanationFrames,
    hint,
    workedExample,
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
  let storyText = story.setup(a, b, product);
  let questionText = question;
  let finalAnswer = answer;
  let explanationFrames = [
    `I used the fact family: ${a} × ${b} = ${product}, so the missing number is ${answer}.`,
    `I used the inverse fact: ${product} ÷ ${a} = ${b} and ${product} ÷ ${b} = ${a}.`,
    `I counted by ${answer === a ? b : a} ${answer} times to reach ${product}.`,
  ];
  let hint = `Use the fact family: ${a} × ${b} = ${product}.`;
  let workedExample = `${a} × ${b} = ${product}, so ${product} ÷ ${b} = ${a} and ${product} ÷ ${a} = ${b}.`;

  if (difficulty === "medium") {
    hidden = "b";
    const carts = 2;
    finalAnswer = b * carts;
    storyText = `${story.setup(a, b, product)} Use the hidden factor as the number of cartridges on each of ${carts} rescue carts.`;
    questionText = `How many cartridges are on the ${carts} carts altogether?`;
    explanationFrames = [
      `I found the hidden factor: ${product} ÷ ${a} = ${b}.`,
      `Each cart holds ${b} cartridges, so ${carts} carts hold ${carts} × ${b} = ${finalAnswer}.`,
      `I used the fact family first, then multiplied the missing factor by the number of carts.`,
    ];
    hint = `Solve the missing factor first. Then use that amount for each of the ${carts} carts.`;
    workedExample = `${a} × ? = ${product}; ? = ${b}; ${carts} × ${b} = ${finalAnswer}.`;
  } else if (difficulty === "hard") {
    hidden = "b";
    const carts = randomInt(random, 2, 3);
    const extraCartridges = randomInt(random, 2, 4);
    finalAnswer = b * carts + extraCartridges;
    storyText = `${story.setup(a, b, product)} Use the hidden factor as the number of cartridges on each of ${carts} rescue carts, then add ${extraCartridges} loose cartridges.`;
    questionText = "How many cartridges are there altogether?";
    explanationFrames = [
      `I found the hidden factor: ${product} ÷ ${a} = ${b}.`,
      `${carts} carts hold ${carts} × ${b} = ${carts * b} cartridges.`,
      `I add the loose cartridges: ${carts * b} + ${extraCartridges} = ${finalAnswer}.`,
    ];
    hint = `Find the hidden factor. Multiply it by the number of carts, then add the loose cartridges.`;
    workedExample = `${a} × ? = ${product}; ? = ${b}; ${carts} × ${b} + ${extraCartridges} = ${finalAnswer}.`;
  }

  return {
    id: challengeId(mission, difficulty, index),
    missionId: mission.id,
    difficulty,
    skill: "inverse",
    standard: "3.ANR.5",
    story: storyText,
    question: questionText,
    answer: finalAnswer,
    visual: { type: "fact-family", a, b, product, hidden },
    strategies: ["fact-family", "inverse", "skip-count"],
    explanationFrames,
    hint,
    workedExample,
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
  const firstTotal = a * b;
  let storyText = story.setup(a, b);
  let question = story.question;
  let answer = firstTotal;
  let explanationFrames = [
    `I know ${a} × ${b} = ${firstTotal} by heart.`,
    `I counted by ${b} ${a} times to reach ${firstTotal}.`,
    `I used a fact I know to get ${firstTotal}.`,
  ];
  let hint = `This is a fact to know by heart: ${a} × ${b}.`;
  let workedExample = `${a} × ${b} = ${firstTotal}.`;

  if (difficulty === "medium") {
    answer = firstTotal - b;
    storyText = `${story.setup(a, b)} One group uses all ${b} of its ${story.unit}.`;
    question = `How many ${story.unit} are left?`;
    explanationFrames = [
      `First I found the starting amount: ${a} × ${b} = ${firstTotal}.`,
      `One group uses ${b}, so I subtract: ${firstTotal} − ${b} = ${answer}.`,
      `That is the same as finding one fewer group: ${a - 1} × ${b} = ${answer}.`,
    ];
    hint = `Find the starting total. Then take away one full group of ${b}.`;
    workedExample = `${a} × ${b} = ${firstTotal}; ${firstTotal} − ${b} = ${answer}.`;
  } else if (difficulty === "hard") {
    const secondGroups = randomInt(random, 2, 3);
    const secondSize = randomInt(random, 2, 5);
    const secondTotal = secondGroups * secondSize;
    answer = firstTotal + secondTotal;
    storyText = `${story.setup(a, b)} A second crew prepares ${secondGroups} groups with ${secondSize} ${story.unit} in each group.`;
    question = `How many ${story.unit} are there altogether?`;
    explanationFrames = [
      `The first set has ${a} × ${b} = ${firstTotal} ${story.unit}.`,
      `The second crew has ${secondGroups} × ${secondSize} = ${secondTotal} ${story.unit}.`,
      `I add both products: ${firstTotal} + ${secondTotal} = ${answer}.`,
    ];
    hint = `Find the total in each set separately. Then add the two products.`;
    workedExample = `${a} × ${b} = ${firstTotal}; ${secondGroups} × ${secondSize} = ${secondTotal}; ${firstTotal} + ${secondTotal} = ${answer}.`;
  }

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
    difficulty,
    skill: "fluency",
    standard: "3.ANR.5",
    story: storyText,
    question,
    answer,
    visual: {
      type: "groups",
      groups: a,
      groupSize: b,
      total: firstTotal,
      unit: story.unit,
      groupLabel: story.groupLabel,
    },
    strategies,
    explanationFrames,
    hint,
    workedExample,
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

/** A short nudge that guides thinking without giving away the final answer. */
export function getStrategyHint(strategy: StrategyId, challenge: Challenge): string {
  if (challenge.difficulty !== "easy") {
    return challenge.hint;
  }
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
