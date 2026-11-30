import type { KeyboardEvent } from "react";

interface FractionInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
}

function splitFraction(value: string): [string, string] {
  const [numerator = "", denominator = ""] = value.split("/");
  return [numerator.replace(/[^0-9]/g, ""), denominator.replace(/[^0-9]/g, "")];
}

/**
 * Two number boxes with a fraction bar between them. Keeping the numerator and
 * denominator separate is easier on a tablet than typing a slash.
 */
export default function FractionInput({
  value,
  onChange,
  onSubmit,
  disabled = false,
}: FractionInputProps) {
  const [numerator, denominator] = splitFraction(value);
  const complete =
    numerator.length > 0 && denominator.length > 0 && Number(denominator) > 0;

  function update(part: "numerator" | "denominator", next: string) {
    const clean = next.replace(/[^0-9]/g, "");
    const nextNumerator = part === "numerator" ? clean : numerator;
    const nextDenominator = part === "denominator" ? clean : denominator;
    onChange(`${nextNumerator}/${nextDenominator}`);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter" && !disabled && complete) {
      onSubmit();
    }
  }

  return (
    <div className="answer-row fraction-answer-row">
      <div className="fraction-input" aria-label="Your answer as a fraction">
        <input
          className="input fraction-input-box"
          inputMode="numeric"
          autoComplete="off"
          value={numerator}
          disabled={disabled}
          onChange={(event) => update("numerator", event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="?"
          aria-label="Numerator"
        />
        <span className="fraction-input-bar" aria-hidden="true" />
        <input
          className="input fraction-input-box"
          inputMode="numeric"
          autoComplete="off"
          value={denominator}
          disabled={disabled}
          onChange={(event) => update("denominator", event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="?"
          aria-label="Denominator"
        />
      </div>
      <button
        type="button"
        className="button"
        onClick={onSubmit}
        disabled={disabled || !complete}
      >
        Check
      </button>
    </div>
  );
}
