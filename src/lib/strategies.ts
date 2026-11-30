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
  | "recall";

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
];

export const STRATEGY_BY_ID = Object.fromEntries(
  STRATEGIES.map((strategy) => [strategy.id, strategy]),
) as Record<StrategyId, Strategy>;
