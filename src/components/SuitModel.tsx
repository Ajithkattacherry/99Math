import type { CSSProperties } from "react";
import type { Suit } from "../lib/rewards";

interface SuitModelProps {
  suit: Suit;
  locked?: boolean;
  size?: "small" | "medium" | "large";
}

/**
 * The suit slot used by the hero page and reward lists.
 *
 * Phase 1 renders flat art. When a suit has a `modelPath`, the Phase 4 update
 * replaces this component's body with a Three.js glTF viewer; the card layout
 * and unlock logic stay exactly the same.
 */
export default function SuitModel({
  suit,
  locked = false,
  size = "medium",
}: SuitModelProps) {
  const style = {
    "--suit-a": suit.colors[0],
    "--suit-b": suit.colors[1],
  } as CSSProperties;

  return (
    <span
      className={`suit-model ${size} ${locked ? "locked" : ""}`}
      style={style}
      aria-hidden="true"
    >
      <span className="suit-emblem">🕷️</span>
      {locked ? <span className="suit-lock">🔒</span> : null}
    </span>
  );
}
