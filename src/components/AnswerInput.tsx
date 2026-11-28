interface AnswerInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
}

export default function AnswerInput({ value, onChange, onSubmit }: AnswerInputProps) {
  return (
    <div className="row">
      <input
        className="input"
        inputMode="numeric"
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value.replace(/[^0-9]/g, ""))}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            onSubmit();
          }
        }}
        placeholder="?"
        aria-label="Your answer"
      />
      <button type="button" className="button" onClick={onSubmit} disabled={value.trim().length === 0}>
        Check
      </button>
    </div>
  );
}
