/**
 * Effort-based rewards. Nothing here depends on speed or a timer.
 * Points are earned for trying a new strategy, explaining thinking, and
 * fixing a mistake. Missions also give a completion bonus.
 */

export const WEB_POINTS = {
  newStrategy: 5,
  explanation: 3,
  mistakeFixed: 4,
  missionComplete: 20,
} as const;

export type SuitId = "classic" | "stealth" | "iron";

export interface Suit {
  id: SuitId;
  name: string;
  description: string;
  colors: [string, string];
  unlockAt: number;
}

export const SUITS: Suit[] = [
  {
    id: "classic",
    name: "Classic Red & Blue",
    description: "The suit Eythen starts with.",
    colors: ["#e23636", "#1b3a8f"],
    unlockAt: 0,
  },
  {
    id: "stealth",
    name: "Stealth Black",
    description: "A quiet suit for night missions.",
    colors: ["#24242e", "#6b6b7a"],
    unlockAt: 50,
  },
  {
    id: "iron",
    name: "Iron Spider",
    description: "Golden armour for big rescue days.",
    colors: ["#d4a017", "#8b1e1e"],
    unlockAt: 120,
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

export function isSuitUnlocked(suit: Suit, points: number): boolean {
  return points >= suit.unlockAt;
}

export function unlockedSuits(points: number): Suit[] {
  return SUITS.filter((suit) => isSuitUnlocked(suit, points));
}

export function unlockedGadgets(points: number): Gadget[] {
  return GADGETS.filter((gadget) => points >= gadget.unlockAt);
}

export interface NextUnlock {
  name: string;
  at: number;
  remaining: number;
}

export function nextUnlock(points: number): NextUnlock | undefined {
  const candidates = [
    ...SUITS.map((suit) => ({ name: suit.name, at: suit.unlockAt })),
    ...GADGETS.map((gadget) => ({ name: gadget.name, at: gadget.unlockAt })),
  ]
    .filter((item) => item.at > points)
    .sort((a, b) => a.at - b.at);

  const next = candidates[0];
  if (!next) {
    return undefined;
  }
  return { ...next, remaining: next.at - points };
}
