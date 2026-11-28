/**
 * Curriculum catalog for Eythen's Math Quest.
 * Content follows the California Common Core Mathematics Grades 3-5 and the
 * 2023 California Mathematics Framework. Enrichment ("Curiosity Lab") is
 * deliberately separate from the standards-aligned Grades 3-5 curriculum.
 */

export type Grade = 3 | 4 | 5 | "enrichment";

export type ActivityTemplateId =
  | "array"
  | "number-line"
  | "shape-sort"
  | "measurement"
  | "numeric-entry"
  | "fraction";

export type Difficulty = "review" | "on-level" | "stretch";

export type TopicStatus = "built" | "coming-soon";

import type { ActivitySettings } from "../lib/activitySchema";
import type { Lesson } from "../lib/activitySchema";

export interface Topic {
  id: string;
  grade: Grade;
  domain: string;
  title: string;
  objective: string;
  standards: string[];
  template: ActivityTemplateId;
  difficulty: Difficulty;
  status: TopicStatus;
  intro: string;
  summary: string;
  lesson?: Lesson;
  settings?: ActivitySettings;
  hints?: string[];
  workedExample?: string;
}

export const TOPICS: Topic[] = [
  {
    id: "g3-mult-arrays",
    grade: 3,
    domain: "Multiplication & Division (3.OA)",
    title: "Arrays & Equal Groups",
    objective: "Understand that multiplication counts equal groups shown as arrays.",
    standards: ["3.OA.A.1", "3.OA.C.5"],
    template: "array",
    difficulty: "on-level",
    status: "built",
    intro:
      "Eythen is arranging treasure tiles into equal groups. Help him see that multiplication is just a fast way to count equal groups.",
    summary: "Build arrays and use equal groups to find totals.",
    lesson: {
      intro:
        "Eythen is arranging treasure tiles into equal groups. Help him see that multiplication is just a fast way to count equal groups.",
      hints: [
        "Look at the rows. Each row has the same number of tiles — count one row, then count the rows.",
        "Counting by rows is the same as multiplying: rows × columns.",
        "Here’s a worked example: 3 rows of 4 tiles. 3 × 4 = 12 tiles.",
      ],
      workedExample: "3 rows of 4 tiles = 12 tiles. You can also say it as 3 groups of 4.",
    },
    settings: {
      maxGroups: 5,
      maxGroupSize: 6,
    },
  },
  {
    id: "g3-mult-sharing",
    grade: 3,
    domain: "Multiplication & Division (3.OA)",
    title: "Sharing & Grouping",
    objective: "Use division vocabulary after a strong grasp of equal groups.",
    standards: ["3.OA.A.2", "3.OA.C.7"],
    template: "array",
    difficulty: "on-level",
    status: "built",
    intro: "Eythen shares treasure with his friends. How many groups does each friend get?",
    summary: "Explore fair sharing and grouping.",
    lesson: {
      intro: "Eythen shares treasure with his friends. How many groups does each friend get?",
      hints: [
        "Division asks how many equal groups fit into the whole.",
        "Use the sharing visual to count groups of the shared amount.",
        "Here’s a worked example: 6 treasure shared into groups of 2 gives 3 groups.",
      ],
      workedExample: "6 ÷ 2 = 3 groups.",
    },
  },
  {
    id: "g3-place-value",
    grade: 3,
    domain: "Place Value & Operations (3.NBT)",
    title: "Base-Ten Builders",
    objective: "Bundle and unbundle tens and ones with visual blocks.",
    standards: ["3.NBT.A.1", "3.NBT.A.2"],
    template: "numeric-entry",
    difficulty: "on-level",
    status: "built",
    intro: "Eythen repairs a broken number machine using friendly base-ten blocks.",
    summary: "Reason about place value and operations.",
    lesson: {
      intro: "Eythen repairs a broken number machine using friendly base-ten blocks.",
      hints: [
        "Bundling means making a group of ten ones into a new unit, a ten.",
        "Unbundling is the reverse: split a ten back into ten ones.",
        "Here’s a worked example: 3 tens and 7 ones make the number 37.",
      ],
      workedExample: "3 tens and 7 ones = 37.",
    },
  },
  {
    id: "g3-fractions",
    grade: 3,
    domain: "Fractions (3.NF)",
    title: "Fraction Foundations",
    objective: "Place unit fractions on a number line and compare size.",
    standards: ["3.NF.A.1", "3.NF.A.2"],
    template: "fraction",
    difficulty: "on-level",
    status: "built",
    intro: "Eythen slices a treasure path into fair fraction pieces.",
    summary: "Build fraction sense with visual models.",
    lesson: {
      intro: "Eythen slices a treasure path into fair fraction pieces.",
      hints: [
        "A fraction names how many equal parts of a whole we have.",
        "The bottom number is the number of equal parts; the top number is how many are shaded.",
        "Here’s a worked example: 1 out of 2 parts shaded is the fraction 1/2.",
      ],
      workedExample: "1/2 means one of two equal parts of the whole.",
    },
  },
  {
    id: "g3-measurement",
    grade: 3,
    domain: "Measurement & Data (3.MD)",
    title: "Treasure Measures",
    objective: "Measure length and area with repeated units.",
    standards: ["3.MD.A.1", "3.MD.C.5"],
    template: "measurement",
    difficulty: "on-level",
    status: "built",
    intro: "Eythen plans a tiny garden and measures area with tiles.",
    summary: "Measure, estimate, and compare physical quantities.",
    lesson: {
      intro: "Eythen plans a tiny garden and measures area with tiles.",
      hints: [
        "Area is found by counting how many unit tiles cover a shape without gaps or overlaps.",
        "Multiply the side lengths to find the area of a rectangle.",
        "Here’s a worked example: 3 tiles by 4 tiles gives an area of 12 square tiles.",
      ],
      workedExample: "3 × 4 = 12 square units of area.",
    },
  },
  {
    id: "g3-geometry",
    grade: 3,
    domain: "Geometry (3.G)",
    title: "Shape Sorters",
    objective: "Classify shapes by attributes.",
    standards: ["3.G.A.1", "3.G.B.3"],
    template: "shape-sort",
    difficulty: "on-level",
    status: "built",
    intro: "Eythen sorts treasure shapes into the right family.",
    summary: "Sort shapes by their features.",
  },
  {
    id: "g3-nc-fractions",
    grade: 3,
    domain: "Fractions (NC.3.NF)",
    title: "NC Fraction Foundations",
    objective: "Understand fractions as parts of a whole using NC area and length models.",
    standards: ["NC.3.NF.1", "NC.3.NF.2", "NC.3.NF.3", "NC.3.NF.4"],
    template: "fraction",
    difficulty: "on-level",
    status: "built",
    intro: "Eythen explores fractions with North Carolina area and number line models.",
    summary: "Fraction foundations via NC area and length models.",
    lesson: {
      intro: "Eythen explores fractions with North Carolina area and number line models.",
      hints: [
        "A unit fraction is one of the equal parts of a whole.",
        "Use the area model or the number line to show the fraction.",
      ],
      workedExample: "1/2 is one of two equal parts, shown with an area or number line model.",
    },
  },
  {
    id: "g3-nc-measurement",
    grade: 3,
    domain: "Measurement & Data (NC.3.MD)",
    title: "NC Measurement Explorers",
    objective: "Measure time and customary quantities in Grade 3 NC.",
    standards: ["NC.3.MD.1", "NC.3.MD.2", "NC.3.MD.3"],
    template: "measurement",
    difficulty: "on-level",
    status: "built",
    intro: "Eythen measures treasure time and custom amounts the North Carolina way.",
    summary: "Time and customary measurement per NC Grade 3.",
    lesson: {
      intro: "Eythen measures treasure time and custom amounts the North Carolina way.",
      hints: [
        "Measure length and capacity with customary units like inches, feet, or cups.",
        "Area can be measured by counting unit tiles.",
      ],
      workedExample: "A garden area of 3 tiles by 4 tiles is 12 square tiles.",
    },
  },
  {
    id: "g3-nc-operations",
    grade: 3,
    domain: "Operations & Algebraic Thinking (NC.3.OA)",
    title: "NC Operations Deep Dive",
    objective: "Multiply and divide within limits described by NC fluency expectations.",
    standards: ["NC.3.OA.1", "NC.3.OA.2", "NC.3.OA.3", "NC.3.OA.7", "NC.3.OA.8", "NC.3.OA.9"],
    template: "array",
    difficulty: "stretch",
    status: "built",
    intro: "Eythen explores multiplication strategies the North Carolina way.",
    summary: "Operations deep dive with NC strategy expectations.",
    lesson: {
      intro: "Eythen explores multiplication strategies the North Carolina way.",
      hints: [
        "Use arrays, repeated addition, and the commutative property to explain products.",
      ],
      workedExample: "3 groups of 4 is the same total as 4 groups of 3.",
    },
    settings: {
      maxGroups: 5,
      maxGroupSize: 6,
    },
  },
  {
    id: "g4-operations",
    grade: 4,
    domain: "Operations & Place Value (4.OA / 4.NBT)",
    title: "Operation Explorers",
    objective: "Multiply and compare multi-step quantities.",
    standards: ["4.OA.A.1", "4.NBT.A.1"],
    template: "numeric-entry",
    difficulty: "on-level",
    status: "coming-soon",
    intro: "Eythen's math adventure grows bigger numbers.",
    summary: "Extend multiplication and whole-number operations.",
  },
  {
    id: "g4-fractions-decimals",
    grade: 4,
    domain: "Fractions & Decimals (4.NF / 4.NBT)",
    title: "Fraction & Decimal Fairies",
    objective: "Compare and combine fractions with visual models.",
    standards: ["4.NF.A.1", "4.NF.B.3"],
    template: "number-line",
    difficulty: "stretch",
    status: "coming-soon",
    intro: "Eythen's fraction garden blooms with equivalences.",
    summary: "Bridge fractions and decimal notation.",
  },
  {
    id: "g5-patterns",
    grade: 5,
    domain: "Operations & Patterns (5.OA / 5.NBT)",
    title: "Pattern Pioneers",
    objective: "Generate numerical patterns from rules.",
    standards: ["5.OA.A.1", "5.NBT.A.1"],
    template: "numeric-entry",
    difficulty: "stretch",
    status: "coming-soon",
    intro: "Eythen's robot follows rule-based patterns.",
    summary: "Explore patterns, expressions, and place value.",
  },
  {
    id: "g5-volume",
    grade: 5,
    domain: "Measurement & Volume (5.MD)",
    title: "Volume Vessels",
    objective: "Understand volume as equal groups of unit cubes.",
    standards: ["5.MD.C.3"],
    template: "measurement",
    difficulty: "stretch",
    status: "coming-soon",
    intro: "Eythen's water tank overflows. Build the right tank!",
    summary: "Reason about volume with concrete models.",
  },
  {
    id: "curiosity-lab",
    grade: "enrichment",
    domain: "Curiosity Lab (beyond Grades 3-5)",
    title: "Curiouser Math",
    objective: "Preview variables and growing patterns with visuals.",
    standards: [],
    template: "numeric-entry",
    difficulty: "stretch",
    status: "coming-soon",
    intro: "A peek at algebra with tiles and patterns — beyond Grades 3-5.",
    summary: "Explore variables and simple patterns.",
  },
  {
    id: "g4-geometry",
    grade: 4,
    domain: "Geometry (4.G)",
    title: "Angle Adventurers",
    objective: "Classify quadrilaterals by lines and angles.",
    standards: ["4.G.A.1"],
    template: "shape-sort",
    difficulty: "on-level",
    status: "coming-soon",
    intro: "Eythen builds robot shapes and sorts them by angles.",
    summary: "Classify shapes by lines and angles.",
  },
  {
    id: "g4-measurement",
    grade: 4,
    domain: "Measurement & Data (4.MD)",
    title: "Measurement Explorers",
    objective: "Convert measurement units in context.",
    standards: ["4.MD.A.1", "4.MD.B.3"],
    template: "measurement",
    difficulty: "on-level",
    status: "coming-soon",
    intro: "Eythen converts treasure measurements for a big adventure.",
    summary: "Convert and interpret measurement data.",
  },
  {
    id: "g5-fractions",
    grade: 5,
    domain: "Fractions (5.NF)",
    title: "Fraction Builders",
    objective: "Add, subtract, and multiply fractions with visual models.",
    standards: ["5.NF.A.1", "5.NF.B.3"],
    template: "fraction",
    difficulty: "stretch",
    status: "coming-soon",
    intro: "Eythen builds fraction recipes and designs.",
    summary: "Fraction operations with visual models.",
  },
  {
    id: "g5-geometry",
    grade: 5,
    domain: "Geometry (5.G)",
    title: "Coordinate Shapes",
    objective: "Classify shapes on the coordinate plane.",
    standards: ["5.G.A.1"],
    template: "shape-sort",
    difficulty: "stretch",
    status: "coming-soon",
    intro: "Eythen plots shapes on the coordinate plane.",
    summary: "Classify and build shapes on coordinate grids.",
  },
];

export function getTopic(id: string | null | undefined): Topic | undefined {
  if (!id) {
    return undefined;
  }
  return TOPICS.find((topic) => topic.id === id);
}

export function topicsForGrade(grade: Grade): Topic[] {
  if (grade === "enrichment") {
    return TOPICS.filter((topic) => topic.grade === "enrichment");
  }
  return TOPICS.filter((topic) => topic.grade === grade);
}

export function nextStepsForGrade(grade: Grade): Topic[] {
  const topics = topicsForGrade(grade);
  const built = topics.filter((topic) => topic.status === "built");
  const upcoming = topics.filter((topic) => topic.status === "coming-soon");
  return [...built, ...upcoming];
}
