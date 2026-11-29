/**
 * Grade 3 standards for the revamped Spider-Man City math quest.
 *
 * Source: 2026 North Carolina K-12 Mathematics Standard Course of Study
 * (Draft 3 text). Confirm the exact wording against the adopted 2026
 * crosswalk before content is locked.
 */

export type StandardStrand = "3.ANR" | "3.SGMR" | "3.RD";

export type StandardCode =
  | "3.ANR.1"
  | "3.ANR.2"
  | "3.ANR.3"
  | "3.ANR.4"
  | "3.ANR.5"
  | "3.ANR.6"
  | "3.ANR.7"
  | "3.SGMR.1"
  | "3.SGMR.2"
  | "3.SGMR.3"
  | "3.RD.1";

export interface StandardInfo {
  code: StandardCode;
  strand: StandardStrand;
  title: string;
  summary: string;
}

export const STANDARDS: StandardInfo[] = [
  {
    code: "3.ANR.1",
    strand: "3.ANR",
    title: "Place value within 10,000",
    summary:
      "Read, write, compare, and order numbers to 10,000, including expanded form and the not-equal symbol. Add and subtract multiples of 10, 100, and 1,000 mentally.",
  },
  {
    code: "3.ANR.2",
    strand: "3.ANR",
    title: "Add and subtract within 1,000",
    summary:
      "Use expanded form, properties, and the relationship between addition and subtraction to add and subtract within 1,000.",
  },
  {
    code: "3.ANR.3",
    strand: "3.ANR",
    title: "Multiplication",
    summary:
      "Build multiplication with equal groups, arrays, skip-counting, decomposing a factor, and patterns. Multiply one-digit numbers by multiples of 10.",
  },
  {
    code: "3.ANR.4",
    strand: "3.ANR",
    title: "Division",
    summary:
      "Build division with fair sharing, equal groups, repeated subtraction, and skip-counting, with divisor and quotient within 10.",
  },
  {
    code: "3.ANR.5",
    strand: "3.ANR",
    title: "Multiplication and division connections",
    summary:
      "Use the inverse relationship and strategies such as doubling, add-a-group, subtract-a-group, and near squares. Know 0s, 1s, 2s, 5s, and 10s from memory.",
  },
  {
    code: "3.ANR.6",
    strand: "3.ANR",
    title: "Two-step problems and estimation",
    summary:
      "Solve two-step problems and use estimation to judge whether an answer is reasonable.",
  },
  {
    code: "3.ANR.7",
    strand: "3.ANR",
    title: "Fractions",
    summary:
      "Understand unit fractions, numerators, number lines, equivalent fractions, fractions equal to one whole, whole numbers as fractions, and comparisons with the same numerator or denominator.",
  },
  {
    code: "3.SGMR.1",
    strand: "3.SGMR",
    title: "Geometry",
    summary:
      "Identify points, lines, line segments, perpendicular and parallel lines, angles, and quadrilaterals such as parallelograms, rhombuses, rectangles, squares, and trapezoids.",
  },
  {
    code: "3.SGMR.2",
    strand: "3.SGMR",
    title: "Time and measurement",
    summary:
      "Work with time intervals within the same hour and estimate or measure length, capacity, and weight in customary units.",
  },
  {
    code: "3.SGMR.3",
    strand: "3.SGMR",
    title: "Area and perimeter",
    summary:
      "Find area by tiling and multiplying, split rectangles, find the perimeter of polygons up to 8 sides, and find an unknown side from the perimeter.",
  },
  {
    code: "3.RD.1",
    strand: "3.RD",
    title: "Reasoning with data",
    summary:
      "Ask a question, plan and collect data, make a frequency table or scaled graph with up to 5 categories, draw conclusions, and make predictions.",
  },
];

export const STANDARD_BY_CODE = Object.fromEntries(
  STANDARDS.map((standard) => [standard.code, standard]),
) as Record<StandardCode, StandardInfo>;

export const STRAND_LABELS: Record<StandardStrand, string> = {
  "3.ANR": "Algebraic and Numerical Reasoning",
  "3.SGMR": "Spatial, Geometric, and Measurement Reasoning",
  "3.RD": "Reasoning with Data",
};
