import type { KeyboardEvent } from "react";

interface TimeInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
}

function splitTime(value: string): [string, string] {
  const [hours = "", minutes = ""] = value.split(":");
  return [hours.replace(/[^0-9]/g, ""), minutes.replace(/[^0-9]/g, "")];
}

/**
 * Two number boxes with a colon between them. Writing a time as hours and
 * minutes is easier on a tablet than typing a colon on a keyboard.
 */
export default function TimeInput({
  value,
  onChange,
  onSubmit,
  disabled = false,
}: TimeInputProps) {
  const [hours, minutes] = splitTime(value);
  const complete = hours.length > 0 && minutes.length > 0;

  function update(part: "hours" | "minutes", next: string) {
    const clean = next.replace(/[^0-9]/g, "").slice(0, 2);
    const nextHours = part === "hours" ? clean : hours;
    const nextMinutes = part === "minutes" ? clean : minutes;
    onChange(`${nextHours}:${nextMinutes}`);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter" && !disabled && complete) {
      onSubmit();
    }
  }

  return (
    <div className="answer-row fraction-answer-row">
      <div className="time-input" aria-label="Your answer as a time">
        <input
          className="input time-input-box"
          inputMode="numeric"
          autoComplete="off"
          value={hours}
          disabled={disabled}
          onChange={(event) => update("hours", event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="?"
          aria-label="Hours"
        />
        <span className="time-input-colon" aria-hidden="true">
          :
        </span>
        <input
          className="input time-input-box"
          inputMode="numeric"
          autoComplete="off"
          value={minutes}
          disabled={disabled}
          onChange={(event) => update("minutes", event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="?"
          aria-label="Minutes"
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
