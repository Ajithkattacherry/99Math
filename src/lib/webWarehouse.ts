/**
 * Challenge generation for the city districts.
 *
 * Every challenge is written like a short Grade 3 word problem, carries its
 * 2026 NC standard, offers two or three strategies, and includes a visual
 * model, a hint, explanation frames, and a worked example. Nothing here uses
 * a timer or rewards speed.
 */

import type { StandardCode } from "../data/standards";
import type { Mission, SkillId } from "../data/missions";
import {
  challengeIdPrefixForDifficulty,
  challengeCountForDifficulty,
  type ChallengeDifficulty,
} from "./difficulty";
import type { StrategyId } from "./strategies";

export { challengeCountForDifficulty, DIFFICULTY_OPTIONS } from "./difficulty";
export type { ChallengeDifficulty } from "./difficulty";

export interface Fraction {
  numerator: number;
  denominator: number;
}

export type PlaceName = "thousands" | "hundreds" | "tens" | "ones";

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
    }
  | {
      type: "fraction-bar";
      parts: number;
      shaded: number;
      unit: string;
    }
  | {
      type: "fraction-circle";
      parts: number;
      shaded: number;
      unit: string;
    }
  | {
      type: "fraction-number-line";
      denominator: number;
      mark: number;
      unit: string;
    }
  | {
      type: "fraction-pair";
      left: Fraction;
      right: Fraction;
      unit: string;
    }
  | {
      type: "fraction-equivalent";
      from: Fraction;
      toParts: number;
      unit: string;
    }
  | {
      type: "place-value-chart";
      value: number;
      highlight?: PlaceName;
      unit: string;
    }
  | {
      type: "base-ten-blocks";
      thousands: number;
      hundreds: number;
      tens: number;
      ones: number;
      unit: string;
    }
  | {
      type: "expanded-form";
      value: number;
      parts: number[];
      missingIndex?: number;
      unit: string;
    }
  | {
      type: "split-calculation";
      a: number;
      b: number;
      operation: "+" | "−";
      nextStep?: { operation: "+" | "−"; value: number };
      unit: string;
    }
  | {
      type: "rounding-line";
      value: number;
      lower: number;
      upper: number;
      step: number;
      unit: string;
    }
  | {
      type: "estimate";
      rows: { original: number; rounded: number }[];
      operations: ("+" | "−")[];
      unit: string;
    }
  | {
      type: "clock";
      hours: number;
      minutes: number;
      unit: string;
      label?: string;
    }
  | {
      type: "clock-pair";
      start: ClockTime;
      end: ClockTime;
      unit: string;
      startLabel: string;
      endLabel: string;
    }
  | {
      type: "clock-duration";
      start: ClockTime;
      minutes: number;
      unit: string;
      label: string;
    }
  | {
      type: "ruler";
      scaleMax: number;
      unit: string;
      lines: { label: string; start: number; end: number }[];
    }
  | {
      type: "measure";
      kind: "capacity" | "mass" | "length";
      primary: { amount: number; unit: string; label: string; repeat?: number };
      secondary?: { amount: number; unit: string; label: string };
      note?: string;
      unit: string;
    };

export interface ClockTime {
  hours: number;
  minutes: number;
}

export type ChallengeAnswer = number | Fraction | ClockTime;

export interface Challenge {
  id: string;
  missionId: string;
  difficulty: ChallengeDifficulty;
  skill: SkillId;
  standard: StandardCode;
  story: string;
  question: string;
  answer: ChallengeAnswer;
  visual: VisualModel;
  strategies: StrategyId[];
  explanationFrames: string[];
  hint: string;
  workedExample: string;
}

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

interface FractionDifficultySettings {
  /** Largest number of equal parts a whole is cut into. */
  slicePartsMax: number;
  /** Denominators used for number-line and comparison challenges. */
  denominators: number[];
  /** Denominators for the smaller pizza in an equivalent-fraction pair. */
  equivalentBases: number[];
  /** How many times more parts the equivalent whole has. */
  equivalentMultipliers: number[];
}

const FRACTION_DIFFICULTY_SETTINGS: Record<
  ChallengeDifficulty,
  FractionDifficultySettings
> = {
  easy: {
    slicePartsMax: 6,
    denominators: [2, 3, 4, 5, 6],
    equivalentBases: [2, 3, 4, 5],
    equivalentMultipliers: [2],
  },
  medium: {
    slicePartsMax: 8,
    denominators: [4, 5, 6, 8],
    equivalentBases: [2, 3, 4],
    equivalentMultipliers: [2, 3],
  },
  hard: {
    slicePartsMax: 10,
    denominators: [6, 7, 8, 10],
    equivalentBases: [2, 3],
    equivalentMultipliers: [2, 3, 4],
  },
};

interface ClockDifficultySettings {
  /** Minute choices for "read the clock" challenges. */
  minuteChoices: number[];
  /** Minute choices for the start of an elapsed-time challenge. */
  startMinuteChoices: number[];
  /** Duration choices, in minutes. */
  durations: number[];
  /** Hard challenges ask for the finish time instead of the minutes. */
  askFinishTime: boolean;
}

const CLOCK_DIFFICULTY_SETTINGS: Record<ChallengeDifficulty, ClockDifficultySettings> = {
  easy: {
    minuteChoices: [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55],
    startMinuteChoices: [0, 5, 10, 15, 20, 25, 30],
    durations: [5, 10, 15, 20, 25, 30],
    askFinishTime: false,
  },
  medium: {
    minuteChoices: Array.from({ length: 60 }, (_, index) => index),
    startMinuteChoices: [25, 30, 35, 40, 45, 50, 55],
    durations: [20, 25, 30, 35, 40, 45, 50, 55],
    askFinishTime: false,
  },
  hard: {
    minuteChoices: Array.from({ length: 60 }, (_, index) => index).filter(
      (minute) => minute % 5 !== 0 || minute > 30,
    ),
    startMinuteChoices: Array.from({ length: 60 }, (_, index) => index),
    durations: [25, 30, 35, 40, 45, 50, 55],
    askFinishTime: true,
  },
};

interface MeasureDifficultySettings {
  rulerMax: number;
  lineMin: number;
  lineMax: number;
  startMax: number;
  /** Hard length challenges ask for a unit conversion. */
  conversionChance: number;
}

const MEASURE_DIFFICULTY_SETTINGS: Record<ChallengeDifficulty, MeasureDifficultySettings> = {
  easy: { rulerMax: 12, lineMin: 3, lineMax: 10, startMax: 0, conversionChance: 0 },
  medium: { rulerMax: 18, lineMin: 4, lineMax: 12, startMax: 4, conversionChance: 0 },
  hard: { rulerMax: 18, lineMin: 5, lineMax: 14, startMax: 4, conversionChance: 0.5 },
};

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

interface TellTimeStory {
  setup: (time: ClockTime) => string;
  question: string;
}

const TELL_TIME_STORIES: TellTimeStory[] = [
  {
    setup: () => "The Clock Tower clock shows the time the web lift leaves.",
    question: "What time does the clock show?",
  },
  {
    setup: () => "Eythen checks the tower clock before the rooftop rescue drill.",
    question: "What time is shown on the clock?",
  },
  {
    setup: () => "The city train leaves when the tower clock looks like this.",
    question: "What time does the train leave?",
  },
  {
    setup: () => "A web drone sends back a picture of the Clock Tower face.",
    question: "Write the time shown on the clock.",
  },
];

interface ElapsedStory {
  setup: (start: ClockTime, end: ClockTime, minutes: number) => string;
  question: string;
}

const ELAPSED_STORIES: ElapsedStory[] = [
  {
    setup: (start, end) =>
      `The web lift leaves at ${formatClockTime(start)} and arrives at ${formatClockTime(end)}.`,
    question: "How many minutes is the ride?",
  },
  {
    setup: (start, end) =>
      `Eythen starts a rescue drill at ${formatClockTime(start)} and finishes at ${formatClockTime(end)}.`,
    question: "How many minutes long is the drill?",
  },
  {
    setup: (start, end) =>
      `A tower repair begins at ${formatClockTime(start)} and ends at ${formatClockTime(end)}.`,
    question: "How many minutes does the repair take?",
  },
];

interface FinishTimeStory {
  setup: (start: ClockTime, minutes: number) => string;
  question: string;
}

const FINISH_TIME_STORIES: FinishTimeStory[] = [
  {
    setup: (start, minutes) =>
      `Eythen starts repairing the tower at ${formatClockTime(start)}. The repair takes ${minutes} minutes.`,
    question: "What time does Eythen finish?",
  },
  {
    setup: (start, minutes) =>
      `A web drill begins at ${formatClockTime(start)} and lasts ${minutes} minutes.`,
    question: "What time does the drill end?",
  },
];

interface LengthStory {
  setup: (lines: { label: string; start: number; end: number }[]) => string;
  question: string;
}

const LENGTH_STORIES: LengthStory[] = [
  {
    setup: () => "Eythen measures a new web line on the ruler.",
    question: "How many inches long is the web line?",
  },
  {
    setup: () => "A safety rope lies across the ruler in the tower workshop.",
    question: "How many inches long is the rope?",
  },
  {
    setup: () => "The crew stretches a web strand along the ruler to check its length.",
    question: "How many inches long is the strand?",
  },
];

const COMPARE_LENGTH_STORIES: LengthStory[] = [
  {
    setup: () =>
      "Two web lines, Line A and Line B, are measured on the same ruler.",
    question: "How many inches longer is Line A than Line B?",
  },
  {
    setup: () =>
      "Line A and Line B are safety ropes laid along the ruler.",
    question: "How much longer is Line A?",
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

function formatClockTime(time: ClockTime): string {
  return `${time.hours}:${String(time.minutes).padStart(2, "0")}`;
}

function addClockMinutes(start: ClockTime, minutes: number): ClockTime {
  const total = ((start.hours % 12) * 60 + start.minutes + minutes) % (12 * 60);
  const hours = Math.floor(total / 60) % 12 || 12;
  return { hours, minutes: total % 60 };
}

function nextHourLabel(hour: number): string {
  return String(hour === 12 ? 1 : hour + 1);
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
  return `${challengeIdPrefixForDifficulty(mission, difficulty)}${index}`;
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

function fractionText(fraction: Fraction): string {
  return `${fraction.numerator}/${fraction.denominator}`;
}

function compareFractionValues(left: Fraction, right: Fraction): number {
  return left.numerator * right.denominator - right.numerator * left.denominator;
}

const SLICE_STORIES: {
  unit: string;
  topping: string;
  setup: (parts: number, shaded: number) => string;
}[] = [
  {
    unit: "pizza",
    topping: "cheese",
    setup: (parts, shaded) =>
      `Eythen cuts a rescue pizza into ${parts} equal slices and adds cheese to ${shaded} of them.`,
  },
  {
    unit: "pizza",
    topping: "mushrooms",
    setup: (parts, shaded) =>
      `A rescue pizza is cut into ${parts} equal slices. ${shaded} ${
        shaded === 1 ? "slice has" : "slices have"
      } mushrooms.`,
  },
  {
    unit: "cookie",
    topping: "sprinkles",
    setup: (parts, shaded) =>
      `Eythen bakes a giant cookie and cuts it into ${parts} equal pieces. ${shaded} ${
        shaded === 1 ? "piece has" : "pieces have"
      } sprinkles.`,
  },
];

function unitFractionsChallenge(
  mission: Mission,
  random: () => number,
  difficulty: ChallengeDifficulty,
  index: number,
): Challenge {
  const settings = FRACTION_DIFFICULTY_SETTINGS[difficulty];
  const parts = difficulty === "hard"
    ? randomInt(random, 6, settings.slicePartsMax)
    : randomInt(random, 2, settings.slicePartsMax);
  const story = pick(SLICE_STORIES, random);
  const isMedium = difficulty === "medium";
  const isHard = difficulty === "hard";
  let shaded = randomInt(random, 1, parts - 1);
  let storyText = story.setup(parts, shaded);
  let answer: Fraction;
  let question: string;
  let explanationFrames: string[];
  let hint: string;
  let workedExample: string;

  if (isHard) {
    const firstToppingCount = randomInt(random, 1, Math.floor((parts - 1) / 2));
    const secondToppingCount = randomInt(random, 1, parts - firstToppingCount - 1);
    const secondTopping = story.unit === "pizza" ? "pepperoni" : "chocolate chips";
    shaded = firstToppingCount + secondToppingCount;
    storyText = `A ${story.unit} is cut into ${parts} equal slices. ${firstToppingCount} slices have ${story.topping}, and ${secondToppingCount} different slices have ${secondTopping}.`;
    answer = { numerator: parts - shaded, denominator: parts };
    question = `What fraction of the ${story.unit} has no toppings?`;
    explanationFrames = [
      `The whole ${story.unit} has ${parts} equal slices, so the denominator is ${parts}.`,
      `${firstToppingCount} slices have ${story.topping} and ${secondToppingCount} different slices have ${secondTopping}. Add them: ${firstToppingCount} + ${secondToppingCount} = ${shaded} topped slices.`,
      `Subtract the topped slices from the whole: ${parts} − ${shaded} = ${parts - shaded} slices with no toppings.`,
      `The fraction with no toppings is ${parts - shaded}/${parts}.`,
    ];
    hint = `First add the slices with the two toppings. Then subtract that total from ${parts} to find the untopped slices. Use ${parts} as the denominator.`;
    workedExample = `${firstToppingCount} + ${secondToppingCount} = ${shaded}; ${parts} − ${shaded} = ${parts - shaded}, so ${parts - shaded}/${parts} has no toppings.`;
  } else {
    const askingRemaining = isMedium;
    answer = {
      numerator: askingRemaining ? parts - shaded : shaded,
      denominator: parts,
    };
    question = askingRemaining
      ? `What fraction of the ${story.unit} has no ${story.topping}?`
      : `What fraction of the ${story.unit} has ${story.topping}?`;
    explanationFrames = askingRemaining
      ? [
          `The whole ${story.unit} has ${parts} equal parts, so the denominator is ${parts}.`,
          `${shaded} ${shaded === 1 ? "part has" : "parts have"} ${story.topping}. Subtract from the whole: ${parts} − ${shaded} = ${parts - shaded}.`,
          `The fraction with no ${story.topping} is ${parts - shaded}/${parts}.`,
        ]
      : [
          `The whole ${story.unit} has ${parts} equal parts, so the denominator is ${parts}.`,
          `${shaded} ${shaded === 1 ? "part has" : "parts have"} ${story.topping}, so the numerator is ${shaded}.`,
          `The fraction is ${shaded}/${parts}.`,
        ];
    hint = askingRemaining
      ? `The whole has ${parts} equal parts. Subtract the ${shaded} parts with ${story.topping} from ${parts}, then write the answer over ${parts}.`
      : `Count every equal part for the denominator. Count the parts with ${story.topping} for the numerator.`;
    workedExample = askingRemaining
      ? `${parts} − ${shaded} = ${parts - shaded}; ${parts - shaded} out of ${parts} equal parts is ${parts - shaded}/${parts}.`
      : `${shaded} out of ${parts} equal parts is ${shaded}/${parts}.`;
  }

  const visual =
    index % 2 === 0
      ? { type: "fraction-circle" as const, parts, shaded, unit: story.unit }
      : { type: "fraction-bar" as const, parts, shaded, unit: story.unit };

  return {
    id: challengeId(mission, difficulty, index),
    missionId: mission.id,
    difficulty,
    skill: "unit-fractions",
    standard: "3.ANR.7",
    story: storyText,
    question,
    answer,
    visual,
    strategies: ["fraction-parts", "unit-fractions", "number-line"],
    explanationFrames,
    hint,
    workedExample,
  };
}

const STREET_STORIES = [
  (spaces: number) =>
    `A new street runs from 0 to 1. It is split into ${spaces} equal spaces. A star marks the web signal.`,
  (spaces: number) =>
    `A rescue drone flies one whole block from 0 to 1. The block has ${spaces} equal spaces. A star shows where the drone stopped.`,
  (spaces: number) =>
    `Eythen maps a web line from 0 to 1 on the city grid. The line has ${spaces} equal spaces. The star marks the signal.`,
];

function fractionNumberLineChallenge(
  mission: Mission,
  random: () => number,
  difficulty: ChallengeDifficulty,
  index: number,
): Challenge {
  const settings = FRACTION_DIFFICULTY_SETTINGS[difficulty];
  const denominator = pick(settings.denominators, random);
  let mark: number;
  let storyText: string;
  let question: string;
  let answer: Fraction;
  let explanationFrames: string[];
  let hint: string;
  let workedExample: string;
  const story = pick(STREET_STORIES, random);

  if (difficulty === "hard") {
    const start = randomInt(random, 1, denominator - 2);
    const forward = randomInt(random, 1, Math.min(3, denominator - start));
    const afterForward = start + forward;
    const backward = randomInt(random, 1, Math.min(3, afterForward - 1));
    mark = afterForward - backward;
    storyText = `A web signal moves along a line from 0 to 1, split into ${denominator} equal spaces. It starts at ${start}/${denominator}, moves forward ${forward} spaces, then back ${backward} spaces.`;
    answer = { numerator: mark, denominator };
    question = `Where is the signal after both moves? Write the fraction of the whole.`;
    explanationFrames = [
      `Each space is 1/${denominator} of the whole.`,
      `Start at ${start}/${denominator} and move forward ${forward} spaces: ${start} + ${forward} = ${afterForward}.`,
      `Then move back ${backward} spaces: ${afterForward} − ${backward} = ${mark}.`,
      `The signal ends ${mark} spaces from 0, at ${mark}/${denominator}.`,
    ];
    hint = `First add the forward spaces to ${start}. Then subtract the ${backward} spaces it moves back. The denominator stays ${denominator}.`;
    workedExample = `${start} + ${forward} = ${afterForward}; ${afterForward} − ${backward} = ${mark}, so the signal ends at ${mark}/${denominator}.`;
  } else {
    mark = randomInt(random, 1, denominator - 1);
    storyText = story(denominator);
    const askingRemaining = difficulty === "medium";
    answer = {
      numerator: askingRemaining ? denominator - mark : mark,
      denominator,
    };
    question = askingRemaining
      ? "What fraction of the whole is between the star and 1?"
      : "What fraction is the star at?";
    explanationFrames = askingRemaining
      ? [
          `The whole line from 0 to 1 has ${denominator} equal spaces.`,
          `The star is at ${mark}/${denominator}, leaving ${denominator} − ${mark} = ${denominator - mark} spaces to reach 1.`,
          `The fraction between the star and 1 is ${denominator - mark}/${denominator}.`,
        ]
      : [
          `The distance from 0 to 1 is one whole, split into ${denominator} equal spaces.`,
          `Each space is 1/${denominator} of the whole.`,
          `The star is ${mark} ${mark === 1 ? "space" : "spaces"} from 0, so it marks ${mark}/${denominator}.`,
        ];
    hint = askingRemaining
      ? `Count the spaces from the star to 1. There are ${denominator} spaces in all, and the star is ${mark} spaces from 0.`
      : `Count the spaces, not just the tick marks. There are ${denominator} equal spaces from 0 to 1.`;
    workedExample = askingRemaining
      ? `${denominator} − ${mark} = ${denominator - mark}; the remaining part is ${denominator - mark}/${denominator}.`
      : `The star is ${mark} out of ${denominator} equal spaces, so it marks ${mark}/${denominator}.`;
  }

  return {
    id: challengeId(mission, difficulty, index),
    missionId: mission.id,
    difficulty,
    skill: "fraction-number-line",
    standard: "3.ANR.7",
    story: storyText,
    question,
    answer,
    visual: {
      type: "fraction-number-line",
      denominator,
      mark,
      unit: "block",
    },
    strategies: ["number-line", "fraction-parts", "unit-fractions"],
    explanationFrames,
    hint,
    workedExample,
  };
}

function equivalentFractionsChallenge(
  mission: Mission,
  random: () => number,
  difficulty: ChallengeDifficulty,
  index: number,
): Challenge {
  const settings = FRACTION_DIFFICULTY_SETTINGS[difficulty];
  const base = pick(settings.equivalentBases, random);
  const multiplier = pick(settings.equivalentMultipliers, random);
  const numerator = randomInt(
    random,
    1,
    difficulty === "hard" ? Math.max(1, Math.floor(base / 2)) : base - 1,
  );
  const toParts = base * multiplier;
  const from = { numerator, denominator: base };
  const shaded = numerator * multiplier;
  const unshaded = toParts - shaded;
  const answer: number | Fraction = difficulty === "hard"
    ? unshaded - shaded
    : difficulty === "medium"
      ? { numerator: unshaded, denominator: toParts }
      : { numerator: shaded, denominator: toParts };
  const question = difficulty === "hard"
    ? "How many more equal slices are not shaded than shaded on the bottom pizza?"
    : difficulty === "medium"
      ? "What fraction of the bottom pizza is not shaded?"
      : `How many of the bottom pizza's ${toParts} equal slices should be shaded to show the same amount?`;
  const explanationFrames = difficulty === "hard"
    ? [
        `The top pizza shows ${numerator}/${base}.`,
        `The bottom pizza has ${toParts} parts, ${multiplier} times as many as ${base}. So ${numerator} × ${multiplier} = ${shaded} slices are shaded.`,
        `Find the unshaded slices: ${toParts} − ${shaded} = ${unshaded}.`,
        `Compare the two amounts: ${unshaded} − ${shaded} = ${unshaded - shaded}.`,
      ]
    : difficulty === "medium"
      ? [
          `The top pizza shows ${numerator}/${base}.`,
          `The bottom has ${multiplier} times as many slices, so ${numerator} × ${multiplier} = ${shaded} slices are shaded.`,
          `Subtract from all ${toParts} slices: ${toParts} − ${shaded} = ${unshaded} unshaded slices.`,
          `The unshaded fraction is ${unshaded}/${toParts}.`,
        ]
      : [
          `The top pizza shows ${numerator}/${base}.`,
          `The bottom pizza has ${toParts} parts, which is ${multiplier} times as many as ${base}.`,
          `Multiply the numerator by ${multiplier}: ${numerator} × ${multiplier} = ${shaded}, so ${shaded}/${toParts} is the same amount.`,
        ];
  const hint = difficulty === "hard"
    ? `First scale ${numerator}/${base} to find the shaded slices. Then find the unshaded slices and subtract the shaded count from that.`
    : difficulty === "medium"
      ? `Scale the shaded count by ${multiplier}, then subtract it from all ${toParts} slices. Write the unshaded count over ${toParts}.`
      : `The bottom pizza is cut into ${multiplier} times as many slices. Shade ${multiplier} times as many slices to keep the same amount.`;
  const workedExample = difficulty === "hard"
    ? `${numerator} × ${multiplier} = ${shaded}; ${toParts} − ${shaded} = ${unshaded}; ${unshaded} − ${shaded} = ${unshaded - shaded} more unshaded slices.`
    : difficulty === "medium"
      ? `${numerator} × ${multiplier} = ${shaded}; ${toParts} − ${shaded} = ${unshaded}, so ${unshaded}/${toParts} is unshaded.`
      : `${numerator}/${base} = (${numerator} × ${multiplier})/(${base} × ${multiplier}) = ${shaded}/${toParts}.`;

  return {
    id: challengeId(mission, difficulty, index),
    missionId: mission.id,
    difficulty,
    skill: "equivalent-fractions",
    standard: "3.ANR.7",
    story: `Two pizzas are the same size. The top pizza is cut into ${base} equal slices and ${numerator} ${
      numerator === 1 ? "is" : "are"
    } shaded. The bottom pizza is cut into ${toParts} equal slices.`,
    question,
    answer,
    visual: {
      type: "fraction-equivalent",
      from,
      toParts,
      unit: "pizza",
    },
    strategies: ["equivalent-fractions", "fraction-parts", "number-line"],
    explanationFrames,
    hint,
    workedExample,
  };
}

function compareFractionsChallenge(
  mission: Mission,
  random: () => number,
  difficulty: ChallengeDifficulty,
  index: number,
): Challenge {
  const settings = FRACTION_DIFFICULTY_SETTINGS[difficulty];
  let left: Fraction;
  let right: Fraction;
  let reasoning: string;

  if (difficulty === "easy") {
    const denominator = pick(
      settings.denominators.filter((value) => value >= 3),
      random,
    );
    const first = randomInt(random, 1, denominator - 1);
    let second = randomInt(random, 1, denominator - 1);
    while (second === first) {
      second = randomInt(random, 1, denominator - 1);
    }
    left = { numerator: first, denominator };
    right = { numerator: second, denominator };
    reasoning = `Both pizzas are cut into ${denominator} equal slices. The fraction with more shaded slices has the greater numerator.`;
  } else if (difficulty === "medium") {
    const numerator = randomInt(random, 1, 3);
    let firstDenominator = pick(settings.denominators, random);
    let secondDenominator = pick(settings.denominators, random);
    while (
      firstDenominator === secondDenominator ||
      numerator >= firstDenominator ||
      numerator >= secondDenominator
    ) {
      firstDenominator = pick(settings.denominators, random);
      secondDenominator = pick(settings.denominators, random);
    }
    left = { numerator, denominator: firstDenominator };
    right = { numerator, denominator: secondDenominator };
    reasoning = `Both fractions count ${numerator} ${
      numerator === 1 ? "slice" : "slices"
    }. The pizza cut into fewer slices has larger slices, so the smaller denominator is greater.`;
  } else {
    const bigDenominator = pick(settings.denominators, random);
    let smallDenominator = pick(settings.denominators, random);
    while (smallDenominator === bigDenominator) {
      smallDenominator = pick(settings.denominators, random);
    }
    const moreThanHalf = {
      numerator: Math.floor(bigDenominator / 2) + 1,
      denominator: bigDenominator,
    };
    const lessThanHalf = {
      numerator: randomInt(random, 1, Math.max(1, Math.ceil(smallDenominator / 2) - 1)),
      denominator: smallDenominator,
    };
    left = moreThanHalf;
    right = lessThanHalf;
    reasoning = `Compare each fraction to 1/2. ${fractionText(moreThanHalf)} is more than 1/2, and ${fractionText(lessThanHalf)} is less than 1/2.`;
  }

  if (random() < 0.5) {
    const swap = left;
    left = right;
    right = swap;
  }

  const leftText = fractionText(left);
  const rightText = fractionText(right);
  const greater = compareFractionValues(left, right) > 0 ? left : right;
  const smaller = greater === left ? right : left;
  const greaterText = fractionText(greater);

  return {
    id: challengeId(mission, difficulty, index),
    missionId: mission.id,
    difficulty,
    skill: "compare-fractions",
    standard: "3.ANR.7",
    story: `Team A has ${leftText} of a pizza. Team B has ${rightText} of a same-size pizza.`,
    question: "Which team has the greater fraction of pizza? Type the greater fraction.",
    answer: greater,
    visual: {
      type: "fraction-pair",
      left,
      right,
      unit: "pizza",
    },
    strategies: ["compare-fractions", "fraction-parts", "number-line"],
    explanationFrames: [
      reasoning,
      `${leftText} and ${rightText} describe parts of the same-size whole.`,
      `${greaterText} is greater than ${fractionText(smaller)}.`,
    ],
    hint: `Both wholes are the same size. Compare the shaded amounts in the two bars, or compare each fraction to 1/2.`,
    workedExample: `The greater fraction is ${greaterText}.`,
  };
}

function formatNumber(value: number): string {
  return value.toLocaleString("en-US");
}

function countLabel(count: number, singular: string): string {
  return `${count} ${count === 1 ? singular : `${singular}s`}`;
}

function placeValueOf(place: PlaceName): number {
  switch (place) {
    case "thousands":
      return 1000;
    case "hundreds":
      return 100;
    case "tens":
      return 10;
    case "ones":
      return 1;
  }
}

function digitsOf(value: number): Record<PlaceName, number> {
  return {
    thousands: Math.floor(value / 1000) % 10,
    hundreds: Math.floor(value / 100) % 10,
    tens: Math.floor(value / 10) % 10,
    ones: value % 10,
  };
}

function expandedParts(value: number, places: PlaceName[]): number[] {
  const digits = digitsOf(value);
  return places.map((place) => digits[place] * placeValueOf(place));
}

function expandedText(value: number): string {
  const parts = expandedParts(value, ["thousands", "hundreds", "tens", "ones"]).filter(
    (part) => part > 0,
  );
  return parts.length > 0 ? parts.map(formatNumber).join(" + ") : "0";
}

function placeValueChallenge(
  mission: Mission,
  random: () => number,
  difficulty: ChallengeDifficulty,
  index: number,
): Challenge {
  if (difficulty === "easy") {
    const value = randomInt(random, 120, 989);
    const digits = digitsOf(value);
    const places = (["hundreds", "tens", "ones"] as PlaceName[]).filter(
      (place) => digits[place] > 0,
    );
    const highlight = pick(places, random);
    const digit = digits[highlight];
    const answer = digit * placeValueOf(highlight);

    return {
      id: challengeId(mission, difficulty, index),
      missionId: mission.id,
      difficulty,
      skill: "place-value",
      standard: "3.ANR.1",
      story: `The Tower Digits sign shows ${formatNumber(value)}. A spotlight shines on the ${digit} in the ${highlight} place.`,
      question: `What is the value of the ${digit}?`,
      answer,
      visual: {
        type: "place-value-chart",
        value,
        highlight,
        unit: "tower sign",
      },
      strategies: ["place-value", "expanded-form", "partial-sums"],
      explanationFrames: [
        `The ${highlight} place is worth ${formatNumber(placeValueOf(highlight))}.`,
        `${digit} × ${formatNumber(placeValueOf(highlight))} = ${formatNumber(answer)}.`,
        `So the ${digit} is worth ${formatNumber(answer)} in this number.`,
      ],
      hint: `Find the ${highlight} place. A digit is worth its digit times the value of its place.`,
      workedExample: `${digit} in the ${highlight} place = ${digit} × ${formatNumber(
        placeValueOf(highlight),
      )} = ${formatNumber(answer)}.`,
    };
  }

  if (difficulty === "medium") {
    const thousands = randomInt(random, 1, 9);
    const hundreds = randomInt(random, 0, 9);
    const tens = randomInt(random, 0, 9);
    const ones = randomInt(random, 0, 9);
    const value = thousands * 1000 + hundreds * 100 + tens * 10 + ones;

    return {
      id: challengeId(mission, difficulty, index),
      missionId: mission.id,
      difficulty,
      skill: "place-value",
      standard: "3.ANR.1",
      story: `A skyline tower lists its digits by place: ${countLabel(
        thousands,
        "thousand",
      )}, ${countLabel(hundreds, "hundred")}, ${countLabel(
        tens,
        "ten",
      )}, and ${countLabel(ones, "one")}.`,
      question: "What number is on the tower?",
      answer: value,
      visual: {
        type: "base-ten-blocks",
        thousands,
        hundreds,
        tens,
        ones,
        unit: "tower blocks",
      },
      strategies: ["place-value", "expanded-form", "partial-sums"],
      explanationFrames: [
        `${countLabel(thousands, "thousand")} = ${formatNumber(thousands * 1000)}.`,
        `${countLabel(hundreds, "hundred")} = ${formatNumber(
          hundreds * 100,
        )}, ${countLabel(tens, "ten")} = ${formatNumber(tens * 10)}, and ${countLabel(
          ones,
          "one",
        )} = ${ones}.`,
        `Add the parts: ${formatNumber(value)}.`,
      ],
      hint: "Write one digit in each place: thousands, hundreds, tens, then ones.",
      workedExample: `${countLabel(thousands, "thousand")} + ${countLabel(
        hundreds,
        "hundred",
      )} + ${countLabel(tens, "ten")} + ${countLabel(ones, "one")} = ${formatNumber(
        value,
      )}.`,
    };
  }

  const base = randomInt(random, 2400, 8600);
  const added = randomInt(random, 2, 8) * 100;
  const removed = randomInt(random, 1, 4) * 100;
  const answer = base + added - removed;

  return {
    id: challengeId(mission, difficulty, index),
    missionId: mission.id,
    difficulty,
    skill: "place-value",
    standard: "3.ANR.1",
    story: `A tower has ${formatNumber(base)} windows. A crew adds ${formatNumber(
      added,
    )} more windows, then covers ${formatNumber(removed)} windows with web screens.`,
    question: "How many windows are not covered?",
    answer,
    visual: {
      type: "split-calculation",
      a: base,
      b: added,
      operation: "+",
      nextStep: { operation: "−", value: removed },
      unit: "windows",
    },
    strategies: ["place-value", "expanded-form", "partial-sums"],
    explanationFrames: [
      `Start with ${formatNumber(base)} windows.`,
      `Add ${formatNumber(added)}: ${formatNumber(base)} + ${formatNumber(added)} = ${formatNumber(
        base + added,
      )}.`,
      `Subtract ${formatNumber(removed)}: ${formatNumber(base + added)} − ${formatNumber(
        removed,
      )} = ${formatNumber(answer)}.`,
    ],
    hint:
      "Add the new windows first, then subtract the covered ones. Both changes are multiples of 100, so watch the hundreds place.",
    workedExample: `${formatNumber(base)} + ${formatNumber(added)} = ${formatNumber(
      base + added,
    )}; ${formatNumber(base + added)} − ${formatNumber(removed)} = ${formatNumber(answer)}.`,
  };
}

function expandedFormChallenge(
  mission: Mission,
  random: () => number,
  difficulty: ChallengeDifficulty,
  index: number,
): Challenge {
  const places: PlaceName[] =
    difficulty === "easy"
      ? ["hundreds", "tens", "ones"]
      : ["thousands", "hundreds", "tens", "ones"];
  const parts = places.map((place) => randomInt(random, 1, 9) * placeValueOf(place));
  const value = parts.reduce((sum, part) => sum + part, 0);

  if (difficulty === "hard") {
    const missingIndex = randomInt(random, 0, parts.length - 1);
    const answer = parts[missingIndex];
    const shown = parts
      .map((part, partIndex) =>
        partIndex === missingIndex ? "___" : formatNumber(part),
      )
      .join(" + ");

    return {
      id: challengeId(mission, difficulty, index),
      missionId: mission.id,
      difficulty,
      skill: "expanded-form",
      standard: "3.ANR.1",
      story: `The elevator code is broken into place-value parts: ${shown} = ${formatNumber(
        value,
      )}.`,
      question: "Which number belongs in the blank?",
      answer,
      visual: {
        type: "expanded-form",
        value,
        parts,
        missingIndex,
        unit: "elevator code",
      },
      strategies: ["expanded-form", "place-value", "partial-sums"],
      explanationFrames: [
        `The full number is ${formatNumber(value)}.`,
        `The parts you can see add to ${formatNumber(value - answer)}.`,
        `The missing part is ${formatNumber(answer)}: ${formatNumber(value - answer)} + ${formatNumber(
          answer,
        )} = ${formatNumber(value)}.`,
      ],
      hint: "Compare the parts you know with the whole number. The blank is the part still missing.",
      workedExample: `${formatNumber(value)} − ${formatNumber(value - answer)} = ${formatNumber(
        answer,
      )}.`,
    };
  }

  const displayParts =
    difficulty === "medium" && random() < 0.5 ? [...parts].reverse() : parts;

  return {
    id: challengeId(mission, difficulty, index),
    missionId: mission.id,
    difficulty,
    skill: "expanded-form",
    standard: "3.ANR.1",
    story: `The elevator panel shows ${displayParts.map(formatNumber).join(" + ")}.`,
    question: "What floor number does the panel show?",
    answer: value,
    visual: {
      type: "expanded-form",
      value,
      parts: displayParts,
      unit: "elevator code",
    },
    strategies: ["expanded-form", "place-value", "partial-sums"],
    explanationFrames: [
      `Each part is the value of one digit: ${displayParts.map(formatNumber).join(" + ")}.`,
      `Add the parts place by place to reach ${formatNumber(value)}.`,
      `The standard form is ${formatNumber(value)}.`,
    ],
    hint:
      difficulty === "easy"
        ? "Add the hundreds, tens, and ones."
        : "Add the thousands, hundreds, tens, and ones. The order of the parts does not change the total.",
    workedExample: `${displayParts.map(formatNumber).join(" + ")} = ${formatNumber(value)}.`,
  };
}

function hasCarry(a: number, b: number): boolean {
  let left = a;
  let right = b;
  while (left > 0 || right > 0) {
    if ((left % 10) + (right % 10) > 9) {
      return true;
    }
    left = Math.floor(left / 10);
    right = Math.floor(right / 10);
  }
  return false;
}

function hasBorrow(a: number, b: number): boolean {
  let left = a;
  let right = b;
  while (left > 0 || right > 0) {
    if (left % 10 < right % 10) {
      return true;
    }
    left = Math.floor(left / 10);
    right = Math.floor(right / 10);
  }
  return false;
}

function pickAdditionPair(
  random: () => number,
  needsCarry: boolean,
): [number, number] {
  for (let attempt = 0; attempt < 300; attempt += 1) {
    const a = randomInt(random, 120, needsCarry ? 760 : 520);
    const b = randomInt(random, 120, 430);
    if (a + b <= 999 && hasCarry(a, b) === needsCarry) {
      return [a, b];
    }
  }
  return needsCarry ? [368, 275] : [243, 152];
}

function pickSubtractionPair(
  random: () => number,
  needsBorrow: boolean,
): [number, number] {
  for (let attempt = 0; attempt < 300; attempt += 1) {
    const a = randomInt(random, 320, 985);
    const b = randomInt(random, 120, 480);
    if (a > b && a - b >= 100 && hasBorrow(a, b) === needsBorrow) {
      return [a, b];
    }
  }
  return needsBorrow ? [603, 278] : [586, 243];
}

function addSubtractChallenge(
  mission: Mission,
  random: () => number,
  difficulty: ChallengeDifficulty,
  index: number,
): Challenge {
  if (difficulty !== "hard") {
    const addition = index % 2 === 0;
    const [a, b] = addition
      ? pickAdditionPair(random, difficulty === "medium")
      : pickSubtractionPair(random, difficulty === "medium");
    const answer = addition ? a + b : a - b;
    const operation = addition ? "+" : "−";
    const story = addition
      ? `A rooftop crew carries ${formatNumber(
          a,
        )} supply boxes up one tower and ${formatNumber(b)} boxes up another.`
      : `A tower has ${formatNumber(
          a,
        )} steps to the roof. Eythen climbs ${formatNumber(b)} of them.`;
    const question = addition
      ? "How many supply boxes are carried in all?"
      : "How many steps are left to the roof?";

    return {
      id: challengeId(mission, difficulty, index),
      missionId: mission.id,
      difficulty,
      skill: "add-subtract",
      standard: "3.ANR.2",
      story,
      question,
      answer,
      visual: {
        type: "split-calculation",
        a,
        b,
        operation,
        unit: addition ? "supply boxes" : "steps",
      },
      strategies: ["partial-sums", "regroup", "count-up"],
      explanationFrames: addition
        ? [
            `Break the numbers apart by place: ${formatNumber(a)} = ${expandedText(
              a,
            )} and ${formatNumber(b)} = ${expandedText(b)}.`,
            difficulty === "medium"
              ? "Add one place at a time. Regroup 10 ones or 10 tens when a column reaches 10 or more."
              : "Add the hundreds, tens, and ones without regrouping.",
            `${formatNumber(a)} + ${formatNumber(b)} = ${formatNumber(answer)}.`,
          ]
        : [
            `Break the numbers apart by place: ${formatNumber(a)} = ${expandedText(
              a,
            )} and ${formatNumber(b)} = ${expandedText(b)}.`,
            difficulty === "medium"
              ? "Subtract one place at a time. Borrow from the next place when the top digit is too small."
              : "Subtract the hundreds, tens, and ones without borrowing.",
            `${formatNumber(a)} − ${formatNumber(b)} = ${formatNumber(answer)}.`,
          ],
      hint: addition
        ? `Line up the numbers by place. Add the ones first${
            difficulty === "medium" ? ", regroup at 10 or more," : ""
          } then the tens and hundreds.`
        : `Line up the numbers by place. Subtract the ones first${
            difficulty === "medium" ? ", borrow when the top digit is too small," : ""
          } then the tens and hundreds.`,
      workedExample: `${formatNumber(a)} ${operation} ${formatNumber(b)} = ${formatNumber(
        answer,
      )}.`,
    };
  }

  if (index % 2 === 0) {
    let a = 240;
    let b = 120;
    let c = 80;
    for (let attempt = 0; attempt < 300; attempt += 1) {
      a = randomInt(random, 240, 620);
      b = randomInt(random, 120, 290);
      c = randomInt(random, 80, 220);
      if (a + b <= 999 && a + b - c > 0) {
        break;
      }
    }
    const mid = a + b;
    const answer = mid - c;

    return {
      id: challengeId(mission, difficulty, index),
      missionId: mission.id,
      difficulty,
      skill: "add-subtract",
      standard: "3.ANR.2",
      story: `Eythen brings ${formatNumber(
        a,
      )} boxes to the roof. A second cart adds ${formatNumber(
        b,
      )} boxes. Then ${formatNumber(c)} boxes go down the elevator.`,
      question: "How many boxes stay on the roof?",
      answer,
      visual: {
        type: "split-calculation",
        a,
        b,
        operation: "+",
        nextStep: { operation: "−", value: c },
        unit: "boxes",
      },
      strategies: ["partial-sums", "regroup", "count-up"],
      explanationFrames: [
        `First find the boxes that arrived: ${formatNumber(a)} + ${formatNumber(b)} = ${formatNumber(
          mid,
        )}.`,
        `Then take away the boxes that left: ${formatNumber(mid)} − ${formatNumber(c)} = ${formatNumber(
          answer,
        )}.`,
        `There are ${formatNumber(answer)} boxes left on the roof.`,
      ],
      hint: "This takes two steps. Add the two deliveries first, then subtract the boxes that leave.",
      workedExample: `${formatNumber(a)} + ${formatNumber(b)} = ${formatNumber(
        mid,
      )}; ${formatNumber(mid)} − ${formatNumber(c)} = ${formatNumber(answer)}.`,
    };
  }

  let a = 700;
  let b = 200;
  let c = 100;
  for (let attempt = 0; attempt < 300; attempt += 1) {
    a = randomInt(random, 620, 980);
    b = randomInt(random, 120, 330);
    c = randomInt(random, 80, 200);
    if (a - b - c >= 0) {
      break;
    }
  }
  const mid = a - b;
  const answer = mid - c;

  return {
    id: challengeId(mission, difficulty, index),
    missionId: mission.id,
    difficulty,
    skill: "add-subtract",
    standard: "3.ANR.2",
    story: `The tower store starts with ${formatNumber(
      a,
    )} snack packs. The morning crew takes ${formatNumber(
      b,
    )}, and the afternoon crew takes ${formatNumber(c)}.`,
    question: "How many snack packs are left?",
    answer,
    visual: {
      type: "split-calculation",
      a,
      b,
      operation: "−",
      nextStep: { operation: "−", value: c },
      unit: "snack packs",
    },
    strategies: ["partial-sums", "regroup", "count-up"],
    explanationFrames: [
      `After the morning crew: ${formatNumber(a)} − ${formatNumber(b)} = ${formatNumber(
        mid,
      )}.`,
      `After the afternoon crew: ${formatNumber(mid)} − ${formatNumber(c)} = ${formatNumber(
        answer,
      )}.`,
      `There are ${formatNumber(answer)} snack packs left.`,
    ],
    hint: "Subtract the morning amount first, then subtract the afternoon amount.",
    workedExample: `${formatNumber(a)} − ${formatNumber(b)} = ${formatNumber(
      mid,
    )}; ${formatNumber(mid)} − ${formatNumber(c)} = ${formatNumber(answer)}.`,
  };
}

function roundTo(value: number, step: number): number {
  return Math.round(value / step) * step;
}

function friendlyValue(random: () => number, step: number): number {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    const value =
      step === 10 ? randomInt(random, 23, 97) : randomInt(random, 230, 980);
    const remainder = value % step;
    if (remainder !== 0 && remainder !== step / 2) {
      return value;
    }
  }
  return step === 10 ? 47 : 470;
}

function estimationChallenge(
  mission: Mission,
  random: () => number,
  difficulty: ChallengeDifficulty,
  index: number,
): Challenge {
  if (difficulty === "easy") {
    const step = pick([10, 100], random);
    const value = friendlyValue(random, step);
    const lower = Math.floor(value / step) * step;
    const upper = lower + step;
    const answer = roundTo(value, step);
    const placeLabel = step === 10 ? "ten" : "hundred";

    return {
      id: challengeId(mission, difficulty, index),
      missionId: mission.id,
      difficulty,
      skill: "estimation",
      standard: "3.ANR.6",
      story: `The skyline sign shows ${formatNumber(
        value,
      )} rescue drones. Round the number to the nearest ${placeLabel}.`,
      question: `Which friendly number is ${formatNumber(value)} closest to?`,
      answer,
      visual: {
        type: "rounding-line",
        value,
        lower,
        upper,
        step,
        unit: "drones",
      },
      strategies: ["round-to-estimate", "place-value", "partial-sums"],
      explanationFrames: [
        `${formatNumber(value)} is between ${formatNumber(lower)} and ${formatNumber(upper)}.`,
        `It is ${value - lower} away from ${formatNumber(
          lower,
        )} and ${upper - value} away from ${formatNumber(upper)}.`,
        `It is closer to ${formatNumber(answer)}, so the estimate is ${formatNumber(answer)}.`,
      ],
      hint: `Find the two ${placeLabel}s ${formatNumber(
        value,
      )} sits between, then choose the closer one.`,
      workedExample: `${formatNumber(value)} rounds to ${formatNumber(answer)}.`,
    };
  }

  if (difficulty === "medium") {
    const addition = index % 2 === 0;
    let a = 150;
    let b = 150;
    if (addition) {
      for (let attempt = 0; attempt < 300; attempt += 1) {
        a = randomInt(random, 140, 780);
        b = randomInt(random, 140, 780);
        if (a + b <= 999) {
          break;
        }
      }
    } else {
      for (let attempt = 0; attempt < 300; attempt += 1) {
        a = randomInt(random, 360, 940);
        b = randomInt(random, 120, 600);
        if (a > b && roundTo(a, 100) - roundTo(b, 100) > 0) {
          break;
        }
      }
    }
    const roundedA = roundTo(a, 100);
    const roundedB = roundTo(b, 100);
    const operation = addition ? "+" : "−";
    const answer = addition ? roundedA + roundedB : roundedA - roundedB;
    const story = addition
      ? `The north tower has ${formatNumber(
          a,
        )} visitors today. The south tower has ${formatNumber(b)} visitors.`
      : `A tower has ${formatNumber(
          a,
        )} web cartridges. The crew uses ${formatNumber(b)} of them.`;
    const question = addition
      ? "About how many visitors are in the two towers?"
      : "About how many web cartridges are left?";

    return {
      id: challengeId(mission, difficulty, index),
      missionId: mission.id,
      difficulty,
      skill: "estimation",
      standard: "3.ANR.6",
      story,
      question,
      answer,
      visual: {
        type: "estimate",
        rows: [
          { original: a, rounded: roundedA },
          { original: b, rounded: roundedB },
        ],
        operations: [operation],
        unit: addition ? "visitors" : "web cartridges",
      },
      strategies: ["round-to-estimate", "place-value", "partial-sums"],
      explanationFrames: [
        `Round each number to the nearest hundred: ${formatNumber(
          a,
        )} → ${formatNumber(roundedA)} and ${formatNumber(b)} → ${formatNumber(
          roundedB,
        )}.`,
        `Then ${operation === "+" ? "add" : "subtract"} the friendly numbers: ${formatNumber(
          roundedA,
        )} ${operation} ${formatNumber(roundedB)} = ${formatNumber(answer)}.`,
        `So the real amount is about ${formatNumber(answer)}.`,
      ],
      hint: `Round ${formatNumber(a)} and ${formatNumber(
        b,
      )} to the nearest hundred first. Then ${operation === "+" ? "add" : "subtract"} the friendly numbers.`,
      workedExample: `${formatNumber(a)} ${operation} ${formatNumber(
        b,
      )} is about ${formatNumber(roundedA)} ${operation} ${formatNumber(
        roundedB,
      )} = ${formatNumber(answer)}.`,
    };
  }

  const additionFirst = index % 2 === 0;
  let a = 400;
  let b = 200;
  let c = 120;
  if (additionFirst) {
    for (let attempt = 0; attempt < 300; attempt += 1) {
      a = randomInt(random, 150, 620);
      b = randomInt(random, 150, 340);
      c = randomInt(random, 80, 220);
      if (roundTo(a, 100) + roundTo(b, 100) - roundTo(c, 100) > 0) {
        break;
      }
    }
  } else {
    for (let attempt = 0; attempt < 300; attempt += 1) {
      a = randomInt(random, 600, 940);
      b = randomInt(random, 120, 320);
      c = randomInt(random, 100, 260);
      if (roundTo(a, 100) - roundTo(b, 100) + roundTo(c, 100) > 0) {
        break;
      }
    }
  }
  const roundedA = roundTo(a, 100);
  const roundedB = roundTo(b, 100);
  const roundedC = roundTo(c, 100);
  const firstOperation = additionFirst ? "+" : "−";
  const secondOperation = additionFirst ? "−" : "+";
  const answer = additionFirst
    ? roundedA + roundedB - roundedC
    : roundedA - roundedB + roundedC;
  const story = additionFirst
    ? `Eythen counts ${formatNumber(
        a,
      )} fans in the north stand and ${formatNumber(
        b,
      )} in the south stand. Then ${formatNumber(c)} fans leave.`
    : `A tower starts with ${formatNumber(
        a,
      )} supply packs. The crew uses ${formatNumber(
        b,
      )}, then a delivery adds ${formatNumber(c)}.`;
  const question = additionFirst
    ? "About how many fans are still there?"
    : "About how many supply packs are there now?";

  return {
    id: challengeId(mission, difficulty, index),
    missionId: mission.id,
    difficulty,
    skill: "estimation",
    standard: "3.ANR.6",
    story,
    question,
    answer,
    visual: {
      type: "estimate",
      rows: [
        { original: a, rounded: roundedA },
        { original: b, rounded: roundedB },
        { original: c, rounded: roundedC },
      ],
      operations: [firstOperation, secondOperation],
      unit: additionFirst ? "fans" : "supply packs",
    },
    strategies: ["round-to-estimate", "place-value", "partial-sums"],
    explanationFrames: [
      `Round each number to the nearest hundred: ${formatNumber(
        a,
      )} → ${formatNumber(roundedA)}, ${formatNumber(b)} → ${formatNumber(
        roundedB,
      )}, and ${formatNumber(c)} → ${formatNumber(roundedC)}.`,
      `Compute with the friendly numbers: ${formatNumber(
        roundedA,
      )} ${firstOperation} ${formatNumber(roundedB)} ${secondOperation} ${formatNumber(
        roundedC,
      )} = ${formatNumber(answer)}.`,
      `So the real amount is about ${formatNumber(answer)}.`,
    ],
    hint: `Round ${formatNumber(a)}, ${formatNumber(b)}, and ${formatNumber(
      c,
    )} to the nearest hundred first. Then ${firstOperation === "+" ? "add" : "subtract"} and ${
      secondOperation === "+" ? "add" : "subtract"
    } the friendly numbers.`,
    workedExample: `${formatNumber(roundedA)} ${firstOperation} ${formatNumber(
      roundedB,
    )} ${secondOperation} ${formatNumber(roundedC)} = ${formatNumber(answer)}.`,
  };
}

function tellTimeChallenge(
  mission: Mission,
  random: () => number,
  difficulty: ChallengeDifficulty,
  index: number,
): Challenge {
  const settings = CLOCK_DIFFICULTY_SETTINGS[difficulty];
  const story = pick(TELL_TIME_STORIES, random);
  const hours = randomInt(random, 1, 12);
  const minutes = pick(settings.minuteChoices, random);
  const time: ClockTime = { hours, minutes };
  const nextHour = nextHourLabel(hours);
  const minuteMark = minutes === 0 ? 12 : Math.floor(minutes / 5) || 12;
  const minuteText =
    minutes === 0
      ? "The long minute hand points at 12, which means 0 minutes."
      : minutes % 5 === 0
        ? `The long minute hand points at ${minutes / 5 === 0 ? 12 : minutes / 5}. Counting by 5s gives ${minutes} minutes.`
        : `The long minute hand is past the ${minuteMark} mark by ${minutes % 5} more minute marks. Counting by 5s and then counting on gives ${minutes} minutes.`;

  return {
    id: challengeId(mission, difficulty, index),
    missionId: mission.id,
    difficulty,
    skill: "tell-time",
    standard: "3.SGMR.2",
    story: story.setup(time),
    question: story.question,
    answer: time,
    visual: {
      type: "clock",
      hours,
      minutes,
      unit: "clock",
      label: "Clock Tower",
    },
    strategies: ["read-clock", "minute-count"],
    explanationFrames: [
      `The short hour hand is between ${hours} and ${nextHour}, so the hour is ${hours}.`,
      minuteText,
      `The time is ${formatClockTime(time)}.`,
    ],
    hint: `Start with the short hand for the hour. Then count the long hand around the clock by 5s until you reach ${minutes} minutes.`,
    workedExample: `Hour: ${hours}. Minutes: ${minutes}. Time: ${formatClockTime(time)}.`,
  };
}

function elapsedTimeChallenge(
  mission: Mission,
  random: () => number,
  difficulty: ChallengeDifficulty,
  index: number,
): Challenge {
  const settings = CLOCK_DIFFICULTY_SETTINGS[difficulty];
  const startMinute = pick(settings.startMinuteChoices, random);
  let duration = pick(settings.durations, random);

  if (difficulty === "easy") {
    // Keep the easy interval inside one hour so the count stays friendly.
    const maxDuration = 55 - startMinute;
    const fitting = settings.durations.filter((value) => value <= maxDuration);
    duration = fitting.length > 0 ? pick(fitting, random) : 5;
  }

  const start: ClockTime = { hours: randomInt(random, 1, 12), minutes: startMinute };
  const end = addClockMinutes(start, duration);
  const crossesHour = end.hours !== start.hours || end.minutes < start.minutes;

  if (settings.askFinishTime) {
    const finishStory = pick(FINISH_TIME_STORIES, random);
    return {
      id: challengeId(mission, difficulty, index),
      missionId: mission.id,
      difficulty,
      skill: "elapsed-time",
      standard: "3.SGMR.2",
      story: finishStory.setup(start, duration),
      question: finishStory.question,
      answer: end,
      visual: {
        type: "clock-duration",
        start,
        minutes: duration,
        unit: "minutes",
        label: `${duration} minutes later`,
      },
      strategies: ["elapsed-time", "count-up"],
      explanationFrames: [
        `Start at ${formatClockTime(start)} on the clock.`,
        `Count on ${duration} minutes. Jump to the next hour first, then count the rest.`,
        `${formatClockTime(start)} plus ${duration} minutes is ${formatClockTime(end)}.`,
      ],
      hint: `Begin at ${formatClockTime(start)}. Count on ${duration} minutes, jumping to the next hour first.`,
      workedExample: `${formatClockTime(start)} + ${duration} minutes = ${formatClockTime(end)}.`,
    };
  }

  const story = pick(ELAPSED_STORIES, random);
  const toNextHour = 60 - start.minutes;
  const explanationFrames = crossesHour
    ? [
        `From ${formatClockTime(start)} to the next hour is ${toNextHour} minutes.`,
        `Then count ${duration - toNextHour} more minutes to reach ${formatClockTime(end)}.`,
        `${toNextHour} + ${duration - toNextHour} = ${duration} minutes.`,
      ]
    : [
        `Both times are in the ${start.hours} hour.`,
        `Count on from ${start.minutes} minutes to ${end.minutes} minutes.`,
        `${end.minutes} − ${start.minutes} = ${duration} minutes.`,
      ];

  return {
    id: challengeId(mission, difficulty, index),
    missionId: mission.id,
    difficulty,
    skill: "elapsed-time",
    standard: "3.SGMR.2",
    story: story.setup(start, end, duration),
    question: story.question,
    answer: duration,
    visual: {
      type: "clock-pair",
      start,
      end,
      unit: "minutes",
      startLabel: "Start",
      endLabel: "Finish",
    },
    strategies: ["elapsed-time", "count-up"],
    explanationFrames,
    hint: crossesHour
      ? `Count on from ${formatClockTime(start)}. Jump to the next hour first, then count the rest of the minutes.`
      : `Both times are in the ${start.hours} hour. Subtract the start minutes from the finish minutes.`,
    workedExample: crossesHour
      ? `${toNextHour} + ${duration - toNextHour} = ${duration} minutes.`
      : `${end.minutes} − ${start.minutes} = ${duration} minutes.`,
  };
}

function lengthConversionChallenge(
  mission: Mission,
  random: () => number,
  difficulty: ChallengeDifficulty,
  index: number,
): Challenge {
  const useYards = random() < 0.5;
  const amount = randomInt(random, 2, 6);
  const factor = useYards ? 3 : 12;
  const bigUnit = useYards ? "yards" : "feet";
  const smallUnit = useYards ? "feet" : "inches";
  const answer = amount * factor;

  return {
    id: challengeId(mission, difficulty, index),
    missionId: mission.id,
    difficulty,
    skill: "measure-length",
    standard: "3.SGMR.2",
    story: `A rooftop safety rope is ${amount} ${bigUnit} long.`,
    question: `How many ${smallUnit} long is the rope?`,
    answer,
    visual: {
      type: "measure",
      kind: "length",
      primary: { amount, unit: bigUnit, label: "Safety rope" },
      note: useYards ? "1 yard = 3 feet" : "1 foot = 12 inches",
      unit: smallUnit,
    },
    strategies: ["unit-facts", "estimate-measure"],
    explanationFrames: [
      `One ${useYards ? "yard" : "foot"} is ${factor} ${smallUnit}.`,
      `${amount} ${bigUnit} is ${amount} groups of ${factor} ${smallUnit}.`,
      `${amount} × ${factor} = ${answer} ${smallUnit}.`,
    ],
    hint: `Each ${useYards ? "yard" : "foot"} has ${factor} ${smallUnit}. Multiply the number of ${bigUnit} by ${factor}.`,
    workedExample: `${amount} × ${factor} = ${answer} ${smallUnit}.`,
  };
}

function measureLengthChallenge(
  mission: Mission,
  random: () => number,
  difficulty: ChallengeDifficulty,
  index: number,
): Challenge {
  const settings = MEASURE_DIFFICULTY_SETTINGS[difficulty];

  if (difficulty === "hard" && random() < settings.conversionChance) {
    return lengthConversionChallenge(mission, random, difficulty, index);
  }

  if (difficulty === "hard") {
    const longest = randomInt(random, 9, settings.rulerMax);
    const shortest = randomInt(random, 3, longest - 2);
    const answer = longest - shortest;
    const story = pick(COMPARE_LENGTH_STORIES, random);
    const lines = [
      { label: "Line A", start: 0, end: longest },
      { label: "Line B", start: 0, end: shortest },
    ];

    return {
      id: challengeId(mission, difficulty, index),
      missionId: mission.id,
      difficulty,
      skill: "measure-length",
      standard: "3.SGMR.2",
      story: story.setup(lines),
      question: story.question,
      answer,
      visual: {
        type: "ruler",
        scaleMax: settings.rulerMax,
        unit: "inches",
        lines,
      },
      strategies: ["ruler-measure", "estimate-measure"],
      explanationFrames: [
        `Line A ends at ${longest} inches.`,
        `Line B ends at ${shortest} inches.`,
        `${longest} − ${shortest} = ${answer} inches.`,
      ],
      hint: "Read the end of each line on the ruler, then subtract the shorter length from the longer one.",
      workedExample: `${longest} − ${shortest} = ${answer} inches.`,
    };
  }

  const start = randomInt(random, 0, settings.startMax);
  const maxLength = Math.min(settings.lineMax, settings.rulerMax - start);
  const minLength = Math.min(settings.lineMin, maxLength);
  const length = randomInt(random, minLength, maxLength);
  const end = start + length;
  const story = pick(LENGTH_STORIES, random);
  const lines = [{ label: "Web line", start, end }];

  return {
    id: challengeId(mission, difficulty, index),
    missionId: mission.id,
    difficulty,
    skill: "measure-length",
    standard: "3.SGMR.2",
    story: story.setup(lines),
    question: story.question,
    answer: length,
    visual: {
      type: "ruler",
      scaleMax: settings.rulerMax,
      unit: "inches",
      lines,
    },
    strategies: ["ruler-measure", "estimate-measure"],
    explanationFrames: [
      `The line starts at ${start} inches.`,
      `The line ends at ${end} inches.`,
      `Count the inches from ${start} to ${end}: ${end} − ${start} = ${length} inches.`,
    ],
    hint: `Line up the start of the line with the ruler, then count the inches to the other end. It starts at ${start} and ends at ${end}.`,
    workedExample: `${end} − ${start} = ${length} inches.`,
  };
}

function capacityMassChallenge(
  mission: Mission,
  random: () => number,
  difficulty: ChallengeDifficulty,
  index: number,
): Challenge {
  function build(
    story: string,
    question: string,
    answer: number,
    visual: Extract<VisualModel, { type: "measure" }>,
    frames: string[],
    hint: string,
    workedExample: string,
  ): Challenge {
    return {
      id: challengeId(mission, difficulty, index),
      missionId: mission.id,
      difficulty,
      skill: "capacity-mass",
      standard: "3.SGMR.2",
      story,
      question,
      answer,
      visual,
      strategies: ["unit-facts", "estimate-measure"],
      explanationFrames: frames,
      hint,
      workedExample,
    };
  }

  if (difficulty === "easy") {
    if (random() < 0.5) {
      const total = randomInt(random, 5, 12);
      const filled = randomInt(random, 1, total - 2);
      const answer = total - filled;
      return build(
        `A rescue water tank holds ${total} gallons. It already has ${filled} gallons inside.`,
        "How many more gallons are needed to fill the tank?",
        answer,
        {
          type: "measure",
          kind: "capacity",
          primary: { amount: total, unit: "gallons", label: "Tank holds" },
          secondary: { amount: filled, unit: "gallons", label: "Already inside" },
          unit: "gallons",
        },
        [
          `The full tank holds ${total} gallons.`,
          `It already has ${filled} gallons.`,
          `${total} − ${filled} = ${answer} gallons still needed.`,
        ],
        `Subtract the water already in the tank from the full amount: ${total} − ${filled}.`,
        `${total} − ${filled} = ${answer} gallons.`,
      );
    }

    const first = randomInt(random, 3, 9);
    const added = randomInt(random, 1, 5);
    const answer = first + added;
    return build(
      `A supply crate weighs ${first} pounds. A helper adds ${added} pounds of gear.`,
      "What is the total weight of the crate now?",
      answer,
      {
        type: "measure",
        kind: "mass",
        primary: { amount: first, unit: "pounds", label: "Crate" },
        secondary: { amount: added, unit: "pounds", label: "Added gear" },
        unit: "pounds",
      },
      [
        `The crate starts at ${first} pounds.`,
        `The helper adds ${added} pounds.`,
        `${first} + ${added} = ${answer} pounds in all.`,
      ],
      `Add the crate's weight and the added gear: ${first} + ${added}.`,
      `${first} + ${added} = ${answer} pounds.`,
    );
  }

  if (difficulty === "medium") {
    const variant = randomInt(random, 1, 3);
    if (variant === 1) {
      const gallons = randomInt(random, 2, 5);
      const answer = gallons * 4;
      return build(
        `A large water barrel holds ${gallons} gallons.`,
        "How many quarts is that?",
        answer,
        {
          type: "measure",
          kind: "capacity",
          primary: { amount: gallons, unit: "gallons", label: "Water barrel" },
          note: "1 gallon = 4 quarts",
          unit: "quarts",
        },
        [
          "One gallon is 4 quarts.",
          `${gallons} gallons is ${gallons} groups of 4 quarts.`,
          `${gallons} × 4 = ${answer} quarts.`,
        ],
        "Each gallon has 4 quarts. Multiply the number of gallons by 4.",
        `${gallons} × 4 = ${answer} quarts.`,
      );
    }

    if (variant === 2) {
      const quarts = randomInt(random, 2, 6);
      const answer = quarts * 2;
      return build(
        `A web-fluid jug holds ${quarts} quarts.`,
        "How many pints is that?",
        answer,
        {
          type: "measure",
          kind: "capacity",
          primary: { amount: quarts, unit: "quarts", label: "Web-fluid jug" },
          note: "1 quart = 2 pints",
          unit: "pints",
        },
        [
          "One quart is 2 pints.",
          `${quarts} quarts is ${quarts} groups of 2 pints.`,
          `${quarts} × 2 = ${answer} pints.`,
        ],
        "Each quart has 2 pints. Multiply the number of quarts by 2.",
        `${quarts} × 2 = ${answer} pints.`,
      );
    }

    const gallons = randomInt(random, 1, 3);
    const answer = gallons * 8;
    return build(
      `A rescue tank holds ${gallons} gallons.`,
      "How many pints is that?",
      answer,
      {
        type: "measure",
        kind: "capacity",
        primary: { amount: gallons, unit: "gallons", label: "Rescue tank" },
        note: "1 gallon = 4 quarts, and 1 quart = 2 pints",
        unit: "pints",
      },
      [
        "One gallon is 4 quarts, and each quart is 2 pints.",
        "So one gallon is 4 × 2 = 8 pints.",
        `${gallons} × 8 = ${answer} pints.`,
      ],
      "Find how many pints are in one gallon first, then multiply by the number of gallons.",
      `${gallons} × 8 = ${answer} pints.`,
    );
  }

  const variant = randomInt(random, 1, 3);
  if (variant === 1) {
    const groups = randomInt(random, 3, 5);
    const amount = randomInt(random, 2, 4);
    const answer = groups * amount;
    return build(
      `Eythen loads ${groups} web canisters. Each canister holds ${amount} cups of web fluid.`,
      "How many cups of web fluid are there in all?",
      answer,
      {
        type: "measure",
        kind: "capacity",
        primary: { amount, unit: "cups", label: "Each canister", repeat: groups },
        unit: "cups",
      },
      [
        `There are ${groups} equal canisters.`,
        `Each canister holds ${amount} cups.`,
        `${groups} × ${amount} = ${answer} cups in all.`,
      ],
      `Multiply the number of canisters by the cups in each: ${groups} × ${amount}.`,
      `${groups} × ${amount} = ${answer} cups.`,
    );
  }

  if (variant === 2) {
    const groups = randomInt(random, 3, 5);
    const each = randomInt(random, 2, 5);
    const total = groups * each;
    return build(
      `${groups} crates have a total weight of ${total} pounds. Each crate has the same weight.`,
      "What is the weight of one crate?",
      each,
      {
        type: "measure",
        kind: "mass",
        primary: { amount: total, unit: "pounds", label: "Total weight" },
        secondary: { amount: groups, unit: "crates", label: "Equal crates" },
        unit: "pounds",
      },
      [
        `The total weight is ${total} pounds.`,
        `Share the weight equally among ${groups} crates.`,
        `${total} ÷ ${groups} = ${each} pounds for each crate.`,
      ],
      `Divide the total weight by the number of crates: ${total} ÷ ${groups}.`,
      `${total} ÷ ${groups} = ${each} pounds.`,
    );
  }

  const groups = randomInt(random, 2, 4);
  const amount = randomInt(random, 2, 4);
  const remaining = randomInt(random, 1, 4);
  const total = groups * amount + remaining;
  return build(
    `A tower tank holds ${total} quarts. Eythen fills ${groups} jugs with ${amount} quarts each.`,
    "How many quarts are left in the tank?",
    remaining,
    {
      type: "measure",
      kind: "capacity",
      primary: { amount: total, unit: "quarts", label: "Tank" },
      secondary: { amount: groups * amount, unit: "quarts", label: "Poured out" },
      note: `${groups} jugs × ${amount} quarts`,
      unit: "quarts",
    },
    [
      `The jugs hold ${groups} × ${amount} = ${groups * amount} quarts.`,
      `The tank started with ${total} quarts.`,
      `${total} − ${groups * amount} = ${remaining} quarts left.`,
    ],
    `First find how many quarts are poured out, then subtract that from ${total}.`,
    `${total} − ${groups * amount} = ${remaining} quarts.`,
  );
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
    case "unit-fractions":
      return unitFractionsChallenge(mission, random, difficulty, index);
    case "fraction-number-line":
      return fractionNumberLineChallenge(mission, random, difficulty, index);
    case "equivalent-fractions":
      return equivalentFractionsChallenge(mission, random, difficulty, index);
    case "compare-fractions":
      return compareFractionsChallenge(mission, random, difficulty, index);
    case "place-value":
      return placeValueChallenge(mission, random, difficulty, index);
    case "expanded-form":
      return expandedFormChallenge(mission, random, difficulty, index);
    case "add-subtract":
      return addSubtractChallenge(mission, random, difficulty, index);
    case "estimation":
      return estimationChallenge(mission, random, difficulty, index);
    case "tell-time":
      return tellTimeChallenge(mission, random, difficulty, index);
    case "elapsed-time":
      return elapsedTimeChallenge(mission, random, difficulty, index);
    case "measure-length":
      return measureLengthChallenge(mission, random, difficulty, index);
    case "capacity-mass":
      return capacityMassChallenge(mission, random, difficulty, index);
  }
}

export function generateMissionChallenges(
  mission: Mission,
  seed: number,
  difficulty: ChallengeDifficulty = "medium",
): Challenge[] {
  const random = mulberry32(seed);
  const count = challengeCountForDifficulty(mission, difficulty);
  const challenges: Challenge[] = [];
  const seen = new Set<string>();
  let attempts = 0;

  // Keep a six-challenge round varied. Regenerate a duplicate before moving on.
  while (challenges.length < count && attempts < count * 30) {
    attempts += 1;
    const next = generateChallenge(mission, random, difficulty, challenges.length);
    const signature = `${JSON.stringify(next.visual)}|${JSON.stringify(next.answer)}`;
    if (seen.has(signature)) {
      continue;
    }
    seen.add(signature);
    challenges.push(next);
  }

  while (challenges.length < count) {
    challenges.push(generateChallenge(mission, random, difficulty, challenges.length));
  }

  return challenges;
}

export function isCorrectAnswer(challenge: Challenge, rawValue: string): boolean {
  if (typeof challenge.answer === "number") {
    const normalized = rawValue.trim();
    if (!/^\d+$/.test(normalized)) {
      return false;
    }
    return Number.parseInt(normalized, 10) === challenge.answer;
  }

  if (isTimeAnswer(challenge.answer)) {
    const match = rawValue.trim().match(/^(\d{1,2})\s*:\s*(\d{1,2})$/);
    if (!match) {
      return false;
    }
    const hours = Number.parseInt(match[1], 10);
    const minutes = Number.parseInt(match[2], 10);
    if (hours < 1 || hours > 12 || minutes < 0 || minutes > 59) {
      return false;
    }
    const normalize = (value: number) => (value % 12 === 0 ? 12 : value % 12);
    return (
      normalize(hours) === normalize(challenge.answer.hours) &&
      minutes === challenge.answer.minutes
    );
  }

  const match = rawValue.trim().match(/^(\d+)\s*\/\s*(\d+)$/);
  if (!match) {
    return false;
  }
  const numerator = Number.parseInt(match[1], 10);
  const denominator = Number.parseInt(match[2], 10);
  if (denominator === 0) {
    return false;
  }
  // Accept any fraction that names the same amount (for example 4/8 = 1/2).
  return numerator * challenge.answer.denominator === challenge.answer.numerator * denominator;
}

export function isTimeAnswer(answer: ChallengeAnswer): answer is ClockTime {
  return (
    typeof answer === "object" &&
    answer !== null &&
    "hours" in answer &&
    "minutes" in answer
  );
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
    default:
      return { a: 1, b: 1, product: 1 };
  }
}

function fractionHintParts(
  challenge: Challenge,
): { numerator: number; denominator: number } | null {
  const visual = challenge.visual;
  switch (visual.type) {
    case "fraction-bar":
    case "fraction-circle":
      return { numerator: visual.shaded, denominator: visual.parts };
    case "fraction-number-line":
      return { numerator: visual.mark, denominator: visual.denominator };
    case "fraction-equivalent":
      return {
        numerator: visual.from.numerator,
        denominator: visual.from.denominator,
      };
    default:
      return null;
  }
}

function fractionStrategyHint(strategy: StrategyId, challenge: Challenge): string {
  const visual = challenge.visual;
  const parts = fractionHintParts(challenge);

  switch (strategy) {
    case "fraction-parts":
      return parts
        ? `The whole is split into ${parts.denominator} equal parts. The denominator tells how many parts in all; the numerator tells how many you are counting.`
        : "Count the equal parts in each whole, then compare the shaded parts.";
    case "unit-fractions":
      return parts
        ? `One equal part is 1/${parts.denominator}. Count how many of those parts you have.`
        : "Name one equal part first, then count how many parts you have.";
    case "number-line":
      return parts
        ? `Count the equal spaces from 0 to 1. There are ${parts.denominator} spaces, so each space is 1/${parts.denominator}.`
        : "Count the equal spaces from 0 to 1 to name the fraction.";
    case "equivalent-fractions":
      if (visual.type === "fraction-equivalent") {
        const multiplier = visual.toParts / visual.from.denominator;
        return `The bottom whole has ${multiplier} times as many parts. Multiply BOTH the numerator and denominator by ${multiplier}.`;
      }
      return "Multiply the numerator and denominator by the same number to name the same amount with smaller slices.";
    case "compare-fractions":
      if (visual.type === "fraction-pair") {
        if (visual.left.denominator === visual.right.denominator) {
          return "Both wholes have the same number of parts, so the fraction with the larger numerator is greater.";
        }
        if (visual.left.numerator === visual.right.numerator) {
          return "Both fractions count the same number of parts. Fewer, larger parts make a greater fraction, so the smaller denominator is greater.";
        }
        return "Compare each fraction to 1/2. The one that is more than 1/2 is greater.";
      }
      return "Compare the shaded amounts using the same-size whole.";
    default:
      return challenge.hint;
  }
}

/**
 * Strategy nudges for the Number Skyline missions. Returning null lets the
 * original multiplication/division hints handle strategies they already cover.
 */
function numberStrategyHint(strategy: StrategyId, challenge: Challenge): string | null {
  const visual = challenge.visual;

  switch (strategy) {
    case "place-value":
      if (visual.type === "place-value-chart") {
        return `Each place is worth ten times the place to its right. The highlighted digit is in the ${visual.highlight} place.`;
      }
      if (visual.type === "base-ten-blocks") {
        return "Read the blocks by place: each thousand is 1,000, each hundred is 100, each ten is 10, and each one is 1.";
      }
      if (visual.type === "expanded-form") {
        return "Match each place-value part to its place: thousands, hundreds, tens, then ones.";
      }
      return null;
    case "expanded-form":
      if (visual.type === "expanded-form") {
        if (visual.missingIndex !== undefined) {
          return `The whole number is ${formatNumber(
            visual.value,
          )}. Add the parts you can see, then find what is still missing.`;
        }
        return `Add the place-value parts: ${visual.parts
          .map(formatNumber)
          .join(" + ")}.`;
      }
      if (visual.type === "place-value-chart") {
        return "Write each digit with its place value, then add the parts.";
      }
      return null;
    case "partial-sums":
      if (visual.type === "split-calculation") {
        return `Break both numbers by place: ${formatNumber(
          visual.a,
        )} = ${expandedText(visual.a)} and ${formatNumber(
          visual.b,
        )} = ${expandedText(visual.b)}. Work one place at a time.`;
      }
      if (visual.type === "expanded-form") {
        return "Add the hundreds, tens, and ones separately, then combine the partial sums.";
      }
      return "Break each number into hundreds, tens, and ones. Work one place at a time.";
    case "regroup":
      return "If a column reaches 10 or more, regroup 10 into the next place. If you cannot subtract, borrow from the next place.";
    case "count-up":
      if (visual.type === "split-calculation" && visual.operation === "−") {
        return `Start at ${formatNumber(
          visual.b,
        )} and count up to ${formatNumber(visual.a)}. The number of steps is the difference.`;
      }
      return "Start at the smaller number and count up to the larger number.";
    case "round-to-estimate":
      if (visual.type === "rounding-line") {
        const lowerDistance = visual.value - visual.lower;
        const upperDistance = visual.upper - visual.value;
        return `${formatNumber(visual.value)} is between ${formatNumber(
          visual.lower,
        )} and ${formatNumber(visual.upper)}. It is ${lowerDistance} away from ${formatNumber(
          visual.lower,
        )} and ${upperDistance} away from ${formatNumber(visual.upper)}.`;
      }
      if (visual.type === "estimate") {
        return `Round each number to a friendly benchmark: ${visual.rows
          .map(
            (row) => `${formatNumber(row.original)} → ${formatNumber(row.rounded)}`,
          )
          .join(", ")}. Then compute.`;
      }
      return "Round each number to a friendly benchmark, then compute.";
    default:
      return null;
  }
}

/**
 * Strategy nudges for the Clock Tower time missions. Returning null lets the
 * other hint helpers handle a visual they already know.
 */
function timeStrategyHint(strategy: StrategyId, challenge: Challenge): string | null {
  const visual = challenge.visual;

  switch (strategy) {
    case "read-clock":
      if (visual.type === "clock") {
        return "The short hand shows the hour. The long hand shows the minutes — start at 12 and count each mark by 5s, then count on for the little marks between numbers.";
      }
      return null;
    case "minute-count":
      if (visual.type === "clock") {
        return "Count the minute marks by 5s: 12 is 0, 1 is 5, 2 is 10, 3 is 15, and so on. Then count any extra minute marks one by one.";
      }
      return null;
    case "elapsed-time":
      if (visual.type === "clock-pair") {
        const crosses =
          visual.end.hours !== visual.start.hours ||
          visual.end.minutes < visual.start.minutes;
        return crosses
          ? `Start at ${formatClockTime(visual.start)}. Count to the next hour first, then count the rest of the minutes to ${formatClockTime(visual.end)}.`
          : `Both clocks are in the ${visual.start.hours} hour. Subtract the start minutes from the finish minutes: ${visual.end.minutes} − ${visual.start.minutes}.`;
      }
      if (visual.type === "clock-duration") {
        return `Start at ${formatClockTime(visual.start)}. Count on ${visual.minutes} minutes. Jump to the next hour first if you need to.`;
      }
      return null;
    case "count-up":
      if (visual.type === "clock-pair") {
        return `Count up from ${formatClockTime(visual.start)} to ${formatClockTime(visual.end)}. You can jump to the next hour, then keep counting.`;
      }
      if (visual.type === "clock-duration") {
        return `Count up from ${formatClockTime(visual.start)} by ${visual.minutes} minutes to find the finish time.`;
      }
      return null;
    default:
      return null;
  }
}

/** Strategy nudges for the Clock Tower measurement missions. */
function measurementStrategyHint(
  strategy: StrategyId,
  challenge: Challenge,
): string | null {
  const visual = challenge.visual;

  switch (strategy) {
    case "ruler-measure":
      if (visual.type === "ruler") {
        if (visual.lines.length > 1) {
          return "Read where each line ends on the ruler. Then subtract the shorter length from the longer length.";
        }
        const line = visual.lines[0];
        return `The line starts at ${line.start} inches and ends at ${line.end} inches. Count the inch marks between them, or subtract ${line.end} − ${line.start}.`;
      }
      return null;
    case "estimate-measure":
      if (visual.type === "ruler") {
        return "An inch is about the width of a paperclip. Use the ruler marks to check the exact length instead of guessing.";
      }
      if (visual.type === "measure") {
        if (visual.kind === "length") {
          return "A foot is about the length of a ruler, and a yard is about the width of a door. Use the unit fact to convert.";
        }
        if (visual.kind === "capacity") {
          return "A cup is about a small glass, a quart is about a big bottle, and a gallon is about a milk jug. Check which unit fits the story.";
        }
        return "A pound is about the weight of a loaf of bread. Check whether the story is combining or sharing weight.";
      }
      return null;
    case "unit-facts":
      if (visual.type === "measure") {
        if (visual.kind === "capacity") {
          return "Unit facts: 1 gallon = 4 quarts, 1 quart = 2 pints, and 1 pint = 2 cups.";
        }
        if (visual.kind === "mass") {
          return "This problem uses pounds. Combine equal groups to multiply, or share a total equally to divide.";
        }
        return "Unit facts: 1 foot = 12 inches and 1 yard = 3 feet.";
      }
      return null;
    default:
      return null;
  }
}

/** A short nudge that guides thinking without giving away the final answer. */
export function getStrategyHint(strategy: StrategyId, challenge: Challenge): string {
  switch (strategy) {
    case "fraction-parts":
    case "unit-fractions":
    case "number-line":
    case "equivalent-fractions":
    case "compare-fractions":
      return fractionStrategyHint(strategy, challenge);
    default:
      break;
  }

  const timeHint = timeStrategyHint(strategy, challenge);
  if (timeHint) {
    return timeHint;
  }

  const measurementHint = measurementStrategyHint(strategy, challenge);
  if (measurementHint) {
    return measurementHint;
  }

  const numberHint = numberStrategyHint(strategy, challenge);
  if (numberHint) {
    return numberHint;
  }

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
    default:
      return challenge.hint;
  }
}
