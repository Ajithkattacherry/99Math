import type { StrategyId } from "../lib/strategies";
import { STRATEGY_BY_ID } from "../lib/strategies";

interface StrategyPickerProps {
  strategies: StrategyId[];
  selected: StrategyId | null;
  onSelect: (strategy: StrategyId) => void;
}

export default function StrategyPicker({
  strategies,
  selected,
  onSelect,
}: StrategyPickerProps) {
  return (
    <div className="strategy-picker">
      <div className="section-title">Choose a strategy</div>
      <div className="strategy-grid">
        {strategies.map((id) => {
          const strategy = STRATEGY_BY_ID[id];
          const isSelected = selected === id;
          return (
            <button
              key={id}
              type="button"
              className={`strategy-button ${isSelected ? "selected" : ""}`}
              aria-pressed={isSelected}
              onClick={() => onSelect(id)}
            >
              <span className="strategy-icon" aria-hidden="true">
                {strategy.icon}
              </span>
              <span className="strategy-label">{strategy.label}</span>
              <span className="strategy-short">{strategy.short}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
