interface AnswerInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
}

export default function AnswerInput({
  value,
  onChange,
  onSubmit,
  disabled = false,
}: AnswerInputProps) {
  return (
    <div className="answer-row">
      <input
        className="input"
        inputMode="numeric"
        autoComplete="off"
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value.replace(/[^0-9]/g, ""))}
        onKeyDown={(event) => {
          if (event.key === "Enter" && !disabled) {
            onSubmit();
          }
        }}
        placeholder="?"
        aria-label="Your answer"
      />
      <button
        type="button"
        className="button"
        onClick={onSubmit}
        disabled={disabled || value.trim().length === 0}
      >
        Check
      </button>
    </div>
  );
}
