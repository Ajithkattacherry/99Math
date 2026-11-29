interface ExplanationStepProps {
  frames: string[];
  onSelect: (frame: string) => void;
  onSkip: () => void;
}

export default function ExplanationStep({
  frames,
  onSelect,
  onSkip,
}: ExplanationStepProps) {
  return (
    <div className="explanation-step">
      <h3>How did you solve it?</h3>
      <p className="muted">Pick the sentence that matches your thinking.</p>
      <div className="explanation-options">
        {frames.map((frame) => (
          <button
            key={frame}
            type="button"
            className="explanation-option"
            onClick={() => onSelect(frame)}
          >
            {frame}
          </button>
        ))}
      </div>
      <button type="button" className="link-button" onClick={onSkip}>
        Skip for now
      </button>
    </div>
  );
}
