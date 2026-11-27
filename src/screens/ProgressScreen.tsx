import type { ProgressState } from "../lib/progress";
import { getProgress } from "../lib/progress";
import { TOPICS } from "../data/topics";

interface ProgressScreenProps {
  progress: ProgressState;
  onReset: () => void;
}

export default function ProgressScreen({ progress, onReset }: ProgressScreenProps) {
  const builtEntries = TOPICS.filter((topic) => topic.status === "built").map((topic) => ({
    topic,
    state: getProgress(progress, topic.id),
  }));

  const hasProgress = builtEntries.some((entry) => entry.state.status !== "not-started");

  return (
    <>
      <h1>Progress</h1>
      <div className="card">
        <div className="section-title">Practice log</div>
        {hasProgress ? (
          builtEntries.map((entry) => (
            <div className="progress-row" key={entry.topic.id}>
              <div>
                <div className="progress-title">{entry.topic.title}</div>
                <div className="progress-stats">
                  {entry.state.status} · {entry.state.attempts} attempts ·{" "}
                  {entry.state.correctAnswers} correct · {entry.state.hintsUsed} hints used
                </div>
              </div>
              <span className={`chip ${entry.state.status === "completed" ? "success" : ""}`}>
                {entry.state.status}
              </span>
            </div>
          ))
        ) : (
          <p className="muted">No practice yet — choose a topic and start a round!</p>
        )}
      </div>

      <button type="button" className="button button-secondary" onClick={onReset}>
        Reset local progress
      </button>
    </>
  );
}
