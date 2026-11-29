/**
 * Effort-based rewards and the hero suit catalog.
 *
 * Suits unlock by finishing districts (or a future Saturday challenge), not by
 * speed or a timer. Web points still unlock gadgets, which are small extras
 * separate from the suit collection.
 */

import type { DistrictId } from "../data/districts";

export const WEB_POINTS = {
  newStrategy: 5,
  explanation: 3,
  mistakeFixed: 4,
  missionComplete: 20,
} as const;

export type SuitId =
  | "classic"
  | "black"
  | "iron"
  | "miles"
  | "future-foundation"
  | "golden"
  | "weekly";

export type SuitUnlock =
  | { type: "starting" }
  | { type: "district"; districtId: DistrictId }
  | { type: "all-districts" }
  | { type: "weekly" };

export interface Suit {
  id: SuitId;
  name: string;
  description: string;
  /** Flat-art colors used until a 3D model is added. */
  colors: [string, string];
  unlock: SuitUnlock;
  /**
   * Reserved for the Phase 4 3D viewer. When a glTF file exists, the suit slot
   * renders it with Three.js instead of the flat art, with no card changes.
   */
  modelPath?: string;
}

export const SUITS: Suit[] = [
  {
    id: "classic",
    name: "Classic Red and Blue",
    description: "The suit Eythen starts with.",
    colors: ["#e23636", "#1b3a8f"],
    unlock: { type: "starting" },
  },
  {
    id: "black",
    name: "Black Suit",
    description: "A sleek suit for finishing the Web Warehouse.",
    colors: ["#1b1b22", "#4b4b58"],
    unlock: { type: "district", districtId: "web-warehouse" },
  },
  {
    id: "iron",
    name: "Iron Spider",
    description: "Golden armour for finishing Pizza Plaza.",
    colors: ["#d4a017", "#8b1e1e"],
    unlock: { type: "district", districtId: "pizza-plaza" },
  },
  {
    id: "miles",
    name: "Miles-Style Stealth Suit",
    description: "A stealth suit for finishing Builder's Block.",
    colors: ["#111114", "#c1121f"],
    unlock: { type: "district", districtId: "builders-block" },
  },
  {
    id: "future-foundation",
    name: "Future Foundation White Suit",
    description: "A white suit for finishing Number Skyline.",
    colors: ["#f5f7fb", "#1b3a8f"],
    unlock: { type: "district", districtId: "number-skyline" },
  },
  {
    id: "golden",
    name: "Golden Hero Suit",
    description: "The golden suit for finishing every district.",
    colors: ["#f2b705", "#b26a00"],
    unlock: { type: "all-districts" },
  },
  {
    id: "weekly",
    name: "Weekly Challenge Suit",
    description: "A rotating suit for completing a Saturday challenge.",
    colors: ["#7b2cbf", "#e23636"],
    unlock: { type: "weekly" },
  },
];

export interface Gadget {
  id: string;
  name: string;
  icon: string;
  description: string;
  unlockAt: number;
}

export const GADGETS: Gadget[] = [
  {
    id: "web-shooter",
    name: "Web Shooter",
    icon: "🕸️",
    description: "A trusty tool for every district.",
    unlockAt: 25,
  },
  {
    id: "web-wings",
    name: "Web Wings",
    icon: "🪽",
    description: "Glide between rooftops.",
    unlockAt: 75,
  },
  {
    id: "spider-tracer",
    name: "Spider-Tracer",
    icon: "📡",
    description: "Find the next mission fast.",
    unlockAt: 140,
  },
];

export function unlockedGadgets(points: number): Gadget[] {
  return GADGETS.filter((gadget) => points >= gadget.unlockAt);
}

export interface NextUnlock {
  name: string;
  at: number;
  remaining: number;
}

/** The next gadget earned by web points. Suits use district completion instead. */
export function nextGadgetUnlock(points: number): NextUnlock | undefined {
  const next = GADGETS.filter((gadget) => gadget.unlockAt > points).sort(
    (a, b) => a.unlockAt - b.unlockAt,
  )[0];

  if (!next) {
    return undefined;
  }
  return { name: next.name, at: next.unlockAt, remaining: next.unlockAt - points };
}
