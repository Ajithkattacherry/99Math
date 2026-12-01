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
  | "fluency"
  | "unit-fractions"
  | "fraction-number-line"
  | "equivalent-fractions"
  | "compare-fractions"
  | "place-value"
  | "expanded-form"
  | "add-subtract"
  | "estimation"
  | "tell-time"
  | "elapsed-time"
  | "measure-length"
  | "capacity-mass";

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
    objective: "Find the total when the groups are equal.",
    intro:
      "The rescue carts are ready to roll, but the crates are still loose. Can you get them packed before the crew leaves?",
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
    objective: "Count rows and columns to find the total.",
    intro:
      "The shelves are stacked to the roof. The next delivery is almost here, so count the cartridges before it lands.",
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
    objective: "Split a big multiplication into two easier parts.",
    intro:
      "A giant wall of crates is blocking the loading dock. Break it into smaller parts so it is easier to count.",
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
    objective: "Multiply by 10s using place value.",
    intro:
      "Supply trucks are rolling in with stacks of ten. Keep the count moving before the dock fills up.",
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
    objective: "Share a total fairly.",
    intro:
      "Every rescue team worked hard and wants a fair share. Deal out the supplies so nobody gets left out.",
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
    objective: "Find how many equal groups fit.",
    intro:
      "Small supplies need big bins. Figure out how many crates you can fill before the trucks return.",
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
    objective: "Use fact families to find the missing number.",
    intro:
      "A web code went missing during the storm. Can you fill in the blank and get the system back online?",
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
    objective: "Build fast recall of multiplication facts.",
    intro:
      "Warm up your math web! Start with facts you know, then see how far your skills can climb.",
    skill: "fluency",
    challengeCount: 6,
    status: "built",
    strategies: ["recall", "doubling", "skip-count"],
    icon: "⚡",
  },
  {
    id: "pp-slice-fractions",
    districtId: "pizza-plaza",
    title: "Slice the Pizza",
    subtitle: "Name equal parts of a whole",
    standards: ["3.ANR.7"],
    objective: "Name the fraction shown by equal parts.",
    intro:
      "The ovens are hot and the pizza is ready. Grab a cutter and make every slice just right.",
    skill: "unit-fractions",
    challengeCount: 6,
    status: "built",
    strategies: ["fraction-parts", "unit-fractions", "number-line"],
    icon: "🍕",
  },
  {
    id: "pp-number-line",
    districtId: "pizza-plaza",
    title: "Fraction Streets",
    subtitle: "Fractions on a number line",
    standards: ["3.ANR.7"],
    objective: "Find and name fractions on a number line.",
    intro:
      "A web signal is bouncing down Fraction Street. Follow it to the right mark and name where it lands.",
    skill: "fraction-number-line",
    challengeCount: 6,
    status: "built",
    strategies: ["number-line", "fraction-parts", "unit-fractions"],
    icon: "🛣️",
  },
  {
    id: "pp-equivalent",
    districtId: "pizza-plaza",
    title: "Same-Size Slices",
    subtitle: "Equivalent fractions",
    standards: ["3.ANR.7"],
    objective: "Find fractions that name the same amount.",
    intro:
      "Two pizzas, two different cuts. Are the slices really the same size? Find out before they get eaten.",
    skill: "equivalent-fractions",
    challengeCount: 6,
    status: "built",
    strategies: ["equivalent-fractions", "fraction-parts", "number-line"],
    icon: "🟰",
  },
  {
    id: "pp-compare",
    districtId: "pizza-plaza",
    title: "Slice Showdown",
    subtitle: "Compare fractions",
    standards: ["3.ANR.7"],
    objective: "Compare fractions and name the greater one.",
    intro:
      "Two rescue teams, two plates of pizza. Which side really got the bigger slice?",
    skill: "compare-fractions",
    challengeCount: 6,
    status: "built",
    strategies: ["compare-fractions", "fraction-parts", "number-line"],
    icon: "⚖️",
  },
  {
    id: "ns-place-value",
    districtId: "number-skyline",
    title: "Tower Digits",
    subtitle: "Place value to 10,000",
    standards: ["3.ANR.1"],
    objective: "Read and build numbers to 10,000.",
    intro:
      "The skyline signs are flickering and the numbers are scrambled. Climb up and set them right.",
    skill: "place-value",
    challengeCount: 6,
    status: "built",
    strategies: ["place-value", "expanded-form", "partial-sums"],
    icon: "🏢",
  },
  {
    id: "ns-expanded-form",
    districtId: "number-skyline",
    title: "Expanded Form Elevator",
    subtitle: "Expanded and standard form",
    standards: ["3.ANR.1"],
    objective: "Switch between expanded form and standard form.",
    intro:
      "The tower elevator lost its numbers. Rebuild each floor number so the doors open.",
    skill: "expanded-form",
    challengeCount: 6,
    status: "built",
    strategies: ["expanded-form", "place-value", "partial-sums"],
    icon: "🛗",
  },
  {
    id: "ns-add-subtract",
    districtId: "number-skyline",
    title: "Rooftop Sums",
    subtitle: "Add and subtract within 1,000",
    standards: ["3.ANR.2"],
    objective: "Add and subtract within 1,000.",
    intro:
      "Supplies are riding the rooftop lifts all day. Keep the count straight as crates go up and down.",
    skill: "add-subtract",
    challengeCount: 6,
    status: "built",
    strategies: ["partial-sums", "regroup", "count-up"],
    icon: "🧗",
  },
  {
    id: "ns-estimate",
    districtId: "number-skyline",
    title: "Estimate Station",
    subtitle: "Round and estimate",
    standards: ["3.ANR.6"],
    objective: "Round numbers and estimate a reasonable answer.",
    intro:
      "The control room needs smart estimates before the big count. Round to friendly numbers and check the plan.",
    skill: "estimation",
    challengeCount: 6,
    status: "built",
    strategies: ["round-to-estimate", "place-value", "partial-sums"],
    icon: "🎯",
  },
  {
    id: "area-by-groups",
    districtId: "builders-block",
    title: "Count Equal Groups",
    subtitle: "Area by counting groups",
    standards: ["3.SGMR.3"],
    objective: "Find area by counting unit squares in equal groups.",
    intro:
      "The rooftop needs fresh tiles. Cover the whole roof without leaving a single gap.",
    skill: "equal-groups",
    challengeCount: 6,
    status: "built",
    strategies: ["equal-groups", "skip-count"],
    icon: "🧱",
  },
  {
    id: "area-by-array",
    districtId: "builders-block",
    title: "Array Area",
    subtitle: "Area using rows and columns",
    standards: ["3.SGMR.3"],
    objective: "Find area with rows and columns.",
    intro:
      "Grab the tile squares and set them in neat rows. Cover the rooftop one row at a time.",
    skill: "arrays",
    challengeCount: 6,
    status: "built",
    strategies: ["array-rows", "commutative"],
    icon: "🧱",
  },
  {
    id: "perimeter-shape",
    districtId: "builders-block",
    title: "Shape Perimeter",
    subtitle: "Perimeter of rectilinear shapes",
    standards: ["3.SGMR.3"],
    objective: "Find perimeter by adding the side lengths.",
    intro:
      "A safe zone needs a fence all the way around. Walk the edge and add up every side.",
    skill: "equal-groups",
    challengeCount: 6,
    status: "built",
    strategies: ["equal-groups", "skip-count"],
    icon: "🟦",
  },
  {
    id: "missing-side",
    districtId: "builders-block",
    title: "Find the Missing Side",
    subtitle: "Perimeter and missing side",
    standards: ["3.SGMR.3"],
    objective: "Find the missing side length.",
    intro:
      "One fence side is still missing. Use the clues to finish the safe zone before the gate opens.",
    skill: "decompose",
    challengeCount: 6,
    status: "built",
    strategies: ["decompose", "fact-family"],
    icon: "📏",
  },
  {
    id: "ct-tell-time",
    districtId: "clock-tower",
    title: "Clock Face",
    subtitle: "Tell time to the nearest minute",
    standards: ["3.SGMR.2"],
    objective: "Read a clock and write the time.",
    intro:
      "The Clock Tower runs the city's web lifts. Read each clock so every lift leaves on time.",
    skill: "tell-time",
    challengeCount: 6,
    status: "built",
    strategies: ["read-clock", "minute-count"],
    icon: "🕰️",
  },
  {
    id: "ct-elapsed-time",
    districtId: "clock-tower",
    title: "Time Between",
    subtitle: "Find time intervals in minutes",
    standards: ["3.SGMR.2"],
    objective: "Find minutes between two times or the finishing time.",
    intro:
      "Rescue drills are starting and stopping all over the tower. Track the minutes so nothing runs late.",
    skill: "elapsed-time",
    challengeCount: 6,
    status: "built",
    strategies: ["elapsed-time", "count-up"],
    icon: "⏱️",
  },
  {
    id: "ct-measure-length",
    districtId: "clock-tower",
    title: "Web-Line Measure",
    subtitle: "Measure length in customary units",
    standards: ["3.SGMR.2"],
    objective: "Measure and compare lengths in inches, feet, and yards.",
    intro:
      "The tower crew needs fresh web lines. Measure each one before the big climb.",
    skill: "measure-length",
    challengeCount: 6,
    status: "built",
    strategies: ["ruler-measure", "estimate-measure"],
    icon: "📏",
  },
  {
    id: "ct-capacity-mass",
    districtId: "clock-tower",
    title: "Fill the Tank",
    subtitle: "Capacity and weight",
    standards: ["3.SGMR.2"],
    objective: "Solve capacity and weight problems.",
    intro:
      "The tower tanks and supply crates need a check. Fill, weigh, and keep the rescue gear ready.",
    skill: "capacity-mass",
    challengeCount: 6,
    status: "built",
    strategies: ["unit-facts", "estimate-measure"],
    icon: "🛢️",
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
