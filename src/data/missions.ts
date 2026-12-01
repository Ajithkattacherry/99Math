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
  {
    id: "pp-slice-fractions",
    districtId: "pizza-plaza",
    title: "Slice the Pizza",
    subtitle: "Name equal parts of a whole",
    standards: ["3.ANR.7"],
    objective: "Name the fraction shown by equal parts of one whole.",
    intro:
      "The Pizza Plaza ovens are hot. Cut each pizza into equal slices and name the part that is topped.",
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
    objective: "Locate and name fractions on a number line from 0 to 1.",
    intro:
      "A new street runs from 0 to 1. The web signal lands on a mark. Use the equal spaces to name the fraction.",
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
    objective: "Recognise fractions that name the same amount.",
    intro:
      "Two pizzas are the same size but cut differently. Find how many smaller slices match the same amount.",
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
    objective: "Compare two fractions of the same whole and name the greater one.",
    intro:
      "Two rescue teams want the bigger share. Compare the slices carefully, then type the greater fraction.",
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
    objective: "Read and build numbers to 10,000 using the value of each digit.",
    intro:
      "The Number Skyline signs are flickering. Read the digits, find each place value, and restore the tower numbers.",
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
    objective: "Move between expanded form and standard form for numbers to 10,000.",
    intro:
      "The elevator panel shows numbers broken into place-value parts. Put the parts back together to reach the right floor.",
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
    objective: "Add and subtract within 1,000 using place value and regrouping.",
    intro:
      "Rooftop crews are moving supplies up and down the towers. Add and subtract to keep the count straight.",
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
    objective: "Round numbers and use estimates to judge a reasonable answer.",
    intro:
      "The skyline control room needs quick estimates. Round to friendly numbers, then compute to check the plan.",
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
    objective: "Find the total area by counting equal groups of unit squares.",
    intro:
      "The rooftop needs tiling. Count the equal groups of unit squares to find the total area, then enter your answer.",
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
    objective: "Find the total area by counting rows and columns of unit squares.",
    intro:
      "Tile the rooftop with an array of unit squares. Count the rows and columns to find the total area.",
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
    objective: "Find the perimeter of a rectilinear shape by adding side lengths.",
    intro:
      "The safe zone needs a perimeter. Add up all the side lengths to find the total perimeter.",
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
    objective: "Find the missing side length given the perimeter and other side lengths.",
    intro:
      "The perimeter is known, but one side is missing. Use the perimeter and the known side lengths to find the unknown length.",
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
    objective: "Read an analog clock and write the time in hours and minutes.",
    intro:
      "The Clock Tower runs the city's web lifts. Read each clock face so Eythen can send every lift out on time.",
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
    objective: "Find how many minutes pass between two times, or find the finishing time.",
    intro:
      "Rescue drills start and stop all over the tower. Find the minutes between the clocks, then work out when a repair will finish.",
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
    objective: "Measure lengths on a ruler and compare lengths in inches, feet, and yards.",
    intro:
      "The tower crew needs new web lines. Measure each line on the ruler, then compare lengths before the climb.",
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
    objective: "Solve one-step problems about capacity and weight in customary units.",
    intro:
      "The tower tanks and supply crates need checking. Use cups, quarts, gallons, and pounds to keep the rescue gear ready.",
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
