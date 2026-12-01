/**
 * Kid-friendly strategy cards. Each mission offers two or three of these so
 * The learner can choose a way of thinking instead of memorising one procedure.
 */

export type StrategyId =
  | "equal-groups"
  | "skip-count"
  | "repeated-addition"
  | "array-rows"
  | "commutative"
  | "decompose"
  | "doubling"
  | "add-a-group"
  | "subtract-a-group"
  | "near-squares"
  | "place-value"
  | "fair-share"
  | "repeated-subtraction"
  | "inverse"
  | "fact-family"
  | "recall"
  | "fraction-parts"
  | "unit-fractions"
  | "number-line"
  | "equivalent-fractions"
  | "compare-fractions"
  | "expanded-form"
  | "partial-sums"
  | "regroup"
  | "count-up"
  | "round-to-estimate"
  | "read-clock"
  | "minute-count"
  | "elapsed-time"
  | "ruler-measure"
  | "estimate-measure"
  | "unit-facts";

export interface Strategy {
  id: StrategyId;
  label: string;
  short: string;
  icon: string;
}

export const STRATEGIES: Strategy[] = [
  {
    id: "equal-groups",
    label: "Equal groups",
    short: "Make groups of the same size and count them.",
    icon: "👥",
  },
  {
    id: "skip-count",
    label: "Skip-count",
    short: "Count by the group size until you reach the total.",
    icon: "🔢",
  },
  {
    id: "repeated-addition",
    label: "Repeated addition",
    short: "Add the same number again and again.",
    icon: "➕",
  },
  {
    id: "array-rows",
    label: "Rows and columns",
    short: "Count one row, then count the rows.",
    icon: "▦",
  },
  {
    id: "commutative",
    label: "Flip the array",
    short: "Turn rows into columns; the total stays the same.",
    icon: "🔄",
  },
  {
    id: "decompose",
    label: "Break it apart",
    short: "Split a factor into easier parts and add the products.",
    icon: "🧩",
  },
  {
    id: "doubling",
    label: "Double a fact",
    short: "Use a fact you know and double it.",
    icon: "✖️2",
  },
  {
    id: "add-a-group",
    label: "Add a group",
    short: "Start with one fewer group, then add one more group.",
    icon: "➕1",
  },
  {
    id: "subtract-a-group",
    label: "Subtract a group",
    short: "Start with one more group, then take one group away.",
    icon: "➖1",
  },
  {
    id: "near-squares",
    label: "Near a square",
    short: "Use a square fact you know and adjust by one group.",
    icon: "◪",
  },
  {
    id: "place-value",
    label: "Place value",
    short: "Think in tens and ones.",
    icon: "🔟",
  },
  {
    id: "fair-share",
    label: "Fair share",
    short: "Deal one item to each group until they are equal.",
    icon: "🤝",
  },
  {
    id: "repeated-subtraction",
    label: "Repeated subtraction",
    short: "Subtract the group size until you reach zero.",
    icon: "➖",
  },
  {
    id: "inverse",
    label: "Inverse fact",
    short: "Use multiplication to solve a division fact.",
    icon: "🔁",
  },
  {
    id: "fact-family",
    label: "Fact family",
    short: "Use the related multiplication and division facts.",
    icon: "🔗",
  },
  {
    id: "recall",
    label: "I know it",
    short: "Use a fact you already know by heart.",
    icon: "⚡",
  },
  {
    id: "fraction-parts",
    label: "Equal parts",
    short: "Count all the equal parts, then count the parts you have.",
    icon: "🍕",
  },
  {
    id: "unit-fractions",
    label: "One part at a time",
    short: "Name one equal part, then count how many parts you have.",
    icon: "1️⃣",
  },
  {
    id: "number-line",
    label: "Number line",
    short: "Count the equal spaces from 0 to 1 to find the fraction.",
    icon: "📏",
  },
  {
    id: "equivalent-fractions",
    label: "Same-size slices",
    short: "Multiply the numerator and denominator by the same number.",
    icon: "🟰",
  },
  {
    id: "compare-fractions",
    label: "Compare slices",
    short: "Use the same whole to decide which fraction is larger.",
    icon: "⚖️",
  },
  {
    id: "expanded-form",
    label: "Expanded form",
    short: "Break a number into the value of each digit.",
    icon: "🧱",
  },
  {
    id: "partial-sums",
    label: "Partial sums",
    short: "Add or subtract the hundreds, tens, and ones separately.",
    icon: "🧩",
  },
  {
    id: "regroup",
    label: "Regroup",
    short: "Trade ten ones for one ten, or ten tens for one hundred.",
    icon: "🔟",
  },
  {
    id: "count-up",
    label: "Count up",
    short: "Start at the smaller number and count up to the larger one.",
    icon: "⬆️",
  },
  {
    id: "round-to-estimate",
    label: "Round to estimate",
    short: "Round each number to a friendly benchmark, then compute.",
    icon: "🎯",
  },
  {
    id: "read-clock",
    label: "Read the clock",
    short: "Use the short hand for the hour and count the long hand by 5s.",
    icon: "🕰️",
  },
  {
    id: "minute-count",
    label: "Count by 5s",
    short: "Count the minute marks around the clock in fives.",
    icon: "🔢",
  },
  {
    id: "elapsed-time",
    label: "Count the minutes",
    short: "Count on from the start time to the finish time.",
    icon: "⏱️",
  },
  {
    id: "ruler-measure",
    label: "Measure it",
    short: "Line up one end and count the unit marks to the other end.",
    icon: "📏",
  },
  {
    id: "estimate-measure",
    label: "Use a benchmark",
    short: "Compare with something you know: a paperclip, a cup, or a bag of sugar.",
    icon: "🧠",
  },
  {
    id: "unit-facts",
    label: "Unit facts",
    short: "Use facts like 1 foot = 12 inches and 1 gallon = 4 quarts.",
    icon: "🔁",
  },
];

export const STRATEGY_BY_ID = Object.fromEntries(
  STRATEGIES.map((strategy) => [strategy.id, strategy]),
) as Record<StrategyId, Strategy>;
