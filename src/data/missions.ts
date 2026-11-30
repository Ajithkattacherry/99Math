import type { DistrictId } from "./districts";
import type { StandardCode } from "./standards";
import type { StrategyId } from "../lib/strategies";

export type SkillId =
  | "equal-groups"
  | "arrays"
  | "decompose"
  | "tens"
  | "fair-share"
  | "grouping"
  | "inverse"
  | "fluency";

export interface Mission {
  id: string;
  districtId: DistrictId;
  title: string;
  subtitle: string;
  standards: StandardCode[];
  objective: string;
  intro: string;
  skill: SkillId;
  challengeCount: number;
  status: "built" | "coming-soon";
  strategies: StrategyId[];
  icon: string;
}

/**
 * Phase 1 content: the Web Warehouse district.
 * Every mission is a short, untimed set of concrete-to-pictorial problems.
 */
export const MISSIONS: Mission[] = [
  {
    id: "ww-equal-groups",
    districtId: "web-warehouse",
    title: "Crate Packing",
    subtitle: "Multiplication as equal groups",
    standards: ["3.ANR.3"],
    objective: "Use equal groups and skip-counting to find a product.",
    intro:
      "Rescue carts are rolling out. Pack the crates and count equal groups to find the total.",
    skill: "equal-groups",
    challengeCount: 6,
    status: "built",
    strategies: ["equal-groups", "skip-count", "repeated-addition"],
    icon: "📦",
  },
  {
    id: "ww-arrays",
    districtId: "web-warehouse",
    title: "Web Cartridge Arrays",
    subtitle: "Rows and columns",
    standards: ["3.ANR.3"],
    objective: "Read an array as rows × columns and find the total.",
    intro:
      "The Web Warehouse shelves are full. Use rows and columns to count the cartridges quickly.",
    skill: "arrays",
    challengeCount: 6,
    status: "built",
    strategies: ["array-rows", "skip-count", "commutative"],
    icon: "🕸️",
  },
  {
    id: "ww-decompose",
    districtId: "web-warehouse",
    title: "Split the Supplies",
    subtitle: "Decompose a factor",
    standards: ["3.ANR.3", "3.ANR.5"],
    objective: "Break a factor apart to multiply in easier parts.",
    intro:
      "A big crate wall is easier to count in two parts. Split it, multiply each part, and add.",
    skill: "decompose",
    challengeCount: 6,
    status: "built",
    strategies: ["decompose", "add-a-group", "doubling"],
    icon: "🧱",
  },
  {
    id: "ww-tens",
    districtId: "web-warehouse",
    title: "Supply Truck Tens",
    subtitle: "One-digit × multiple of 10",
    standards: ["3.ANR.3"],
    objective: "Multiply one-digit numbers by multiples of 10 using place value.",
    intro:
      "Supply trucks are arriving with stacks of ten. Use place value to count the boxes.",
    skill: "tens",
    challengeCount: 6,
    status: "built",
    strategies: ["place-value", "skip-count", "repeated-addition"],
    icon: "🚚",
  },
  {
    id: "ww-sharing",
    districtId: "web-warehouse",
    title: "Rescue Team Share",
    subtitle: "Division as fair share",
    standards: ["3.ANR.4"],
    objective: "Share a total equally and find how many each group gets.",
    intro:
      "Supplies need to be shared fairly. Deal them out one at a time until every team has the same amount.",
    skill: "fair-share",
    challengeCount: 6,
    status: "built",
    strategies: ["fair-share", "inverse", "skip-count"],
    icon: "🤝",
  },
  {
    id: "ww-grouping",
    districtId: "web-warehouse",
    title: "Crate Teams",
    subtitle: "Division as equal groups",
    standards: ["3.ANR.4"],
    objective: "Make equal groups and find how many groups fit.",
    intro:
      "Pack supplies into crates of the same size. How many crates can you fill?",
    skill: "grouping",
    challengeCount: 6,
    status: "built",
    strategies: ["repeated-subtraction", "skip-count", "inverse"],
    icon: "📦",
  },
  {
    id: "ww-inverse",
    districtId: "web-warehouse",
    title: "Fact Family Web",
    subtitle: "Multiplication and division connections",
    standards: ["3.ANR.5"],
    objective: "Use the inverse relationship to find a missing factor or quotient.",
    intro:
      "A web code is missing a number. Use the fact family to restore it.",
    skill: "inverse",
    challengeCount: 6,
    status: "built",
    strategies: ["fact-family", "inverse", "skip-count"],
    icon: "🔗",
  },
  {
    id: "ww-fluency",
    districtId: "web-warehouse",
    title: "Web Fluency",
    subtitle: "Facts to know by heart",
    standards: ["3.ANR.5"],
    objective: "Build quick recall for multiplication facts through 10.",
    intro:
      "No timer, no race. Start with familiar facts, then connect them to trickier facts and problem-solving.",
    skill: "fluency",
    challengeCount: 6,
    status: "built",
    strategies: ["recall", "doubling", "skip-count"],
    icon: "⚡",
  },
];

export function getMission(id: string): Mission | undefined {
  return MISSIONS.find((mission) => mission.id === id);
}

export function missionsForDistrict(districtId: DistrictId): Mission[] {
  return MISSIONS.filter((mission) => mission.districtId === districtId);
}

export function builtMissions(): Mission[] {
  return MISSIONS.filter((mission) => mission.status === "built");
}
