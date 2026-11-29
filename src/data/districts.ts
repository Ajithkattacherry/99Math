import type { StandardCode } from "./standards";

export type DistrictId =
  | "web-warehouse"
  | "pizza-plaza"
  | "builders-block"
  | "clock-tower"
  | "number-skyline"
  | "shape-hideout"
  | "daily-bugle";

export interface District {
  id: DistrictId;
  name: string;
  tagline: string;
  icon: string;
  /** Accent colour used for the district card and header. */
  accent: string;
  standards: StandardCode[];
  mission: string;
  description: string;
  status: "built" | "coming-soon";
  phase: number;
}

export const DISTRICTS: District[] = [
  {
    id: "web-warehouse",
    name: "Web Warehouse",
    tagline: "Multiplication and division",
    icon: "🕸️",
    accent: "#e23636",
    standards: ["3.ANR.3", "3.ANR.4", "3.ANR.5"],
    mission: "Pack crates, build arrays, and split supplies fairly for the rescue teams.",
    description:
      "The city's rescue supplies arrive here. Eythen packs equal groups, builds arrays of web cartridges, and shares supplies fairly among the teams.",
    status: "built",
    phase: 1,
  },
  {
    id: "pizza-plaza",
    name: "Pizza Plaza",
    tagline: "Fractions",
    icon: "🍕",
    accent: "#f28c28",
    standards: ["3.ANR.7"],
    mission: "Cut pizzas and city blocks into equal parts and compare slices.",
    description:
      "Pizza Plaza is all about equal parts. Eythen cuts pizzas, places fractions on number-line streets, and compares slices using the same whole.",
    status: "coming-soon",
    phase: 2,
  },
  {
    id: "number-skyline",
    name: "Number Skyline",
    tagline: "Place value, addition, and subtraction",
    icon: "🏙️",
    accent: "#1b3a8f",
    standards: ["3.ANR.1", "3.ANR.2", "3.ANR.6"],
    mission: "Climb buildings floor by floor and read big numbers on city signs.",
    description:
      "Number Skyline reaches 10,000. Eythen reads and compares big numbers, uses expanded form, and adds or subtracts within 1,000.",
    status: "coming-soon",
    phase: 2,
  },
  {
    id: "builders-block",
    name: "Builder's Block",
    tagline: "Area and perimeter",
    icon: "🧱",
    accent: "#8a5a00",
    standards: ["3.SGMR.3"],
    mission: "Tile rooftops and fence safe zones with a set amount of web-line.",
    description:
      "Builder's Block is under construction. Eythen tiles rectangles, splits them into smaller rectangles, and finds missing sides from a perimeter.",
    status: "coming-soon",
    phase: 3,
  },
  {
    id: "clock-tower",
    name: "Clock Tower",
    tagline: "Time and measurement",
    icon: "🕰️",
    accent: "#6b4bb8",
    standards: ["3.SGMR.2"],
    mission: "Find how long until the bus arrives and how much web fluid fills the tank.",
    description:
      "Clock Tower missions use time and measurement. Eythen works with time intervals within an hour and estimates length, capacity, and weight.",
    status: "coming-soon",
    phase: 3,
  },
  {
    id: "shape-hideout",
    name: "Shape Hideout",
    tagline: "Geometry",
    icon: "📐",
    accent: "#1f8a5b",
    standards: ["3.SGMR.1"],
    mission: "Spot parallel and perpendicular lines and classify quadrilateral windows.",
    description:
      "Shape Hideout is full of bridges, windows, and web patterns. Eythen identifies lines, angles, and quadrilaterals by their properties.",
    status: "coming-soon",
    phase: 3,
  },
  {
    id: "daily-bugle",
    name: "Daily Bugle Data Desk",
    tagline: "Reasoning with data",
    icon: "📰",
    accent: "#b26a00",
    standards: ["3.RD.1"],
    mission: "Run a survey, build a graph, and write the headline.",
    description:
      "The Daily Bugle needs a data reporter. Eythen asks a question, collects data, builds a frequency table or scaled graph, and draws conclusions.",
    status: "coming-soon",
    phase: 3,
  },
];

export function getDistrict(id: string): District | undefined {
  return DISTRICTS.find((district) => district.id === id);
}
