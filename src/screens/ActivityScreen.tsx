import type { ProgressState } from "../lib/progress";
import { getProgress } from "../lib/progress";
import { getTopic } from "../data/topics";
import MultiplicationActivity from "../activities/MultiplicationActivity";
import type { ActivityProgress } from "../lib/progress";

interface ActivityScreenProps {
  topicId: string;
  progress: ProgressState;
  onProgressUpdate: (activityId: string, updater: (progress: ActivityProgress) => ActivityProgress) => void;
  onExit: () => void;
}

export default function ActivityScreen({
  topicId,
  progress,
  onProgressUpdate,
  onExit,
}: ActivityScreenProps) {
  const topic = getTopic(topicId);
  const activityProgress = topic ? getProgress(progress, topic.id) : null;

  if (!topic) {
    return (
      <section className="card" aria-labelledby="activity-missing-heading">
        <h2 id="activity-missing-heading">Topic not found</h2>
        <p className="muted">We couldn&apos;t find that topic. It may have moved.</p>
        <button type="button" className="button button-secondary" onClick={onExit}>
          Back to curriculum
        </button>
      </section>
    );
  }

  if (topic.status === "coming-soon") {
    return (
      <section className="card" aria-labelledby="coming-soon-heading">
        <h2 id="coming-soon-heading">Coming soon</h2>
        <p className="muted">{topic.intro}</p>
        <div className="topic-meta">
          <span className="chip neutral">{topic.grade === 3 ? "Grade 3" : topic.grade === 4 ? "Grade 4" : topic.grade === 5 ? "Grade 5" : "Enrichment"}</span>
          <span className="chip neutral">{topic.domain}</span>
          <span className="chip neutral">{topic.difficulty}</span>
        </div>
        {topic.standards.length > 0 ? (
          <div className="topic-meta">
            {topic.standards.map((standard) => (
              <span className="chip" key={standard}>
                {standard}
              </span>
            ))}
          </div>
        ) : null}
        <p className="muted small">Objective: {topic.objective}</p>
        <button type="button" className="button button-secondary" onClick={onExit}>
          Back to curriculum
        </button>
      </section>
    );
  }

  if (!activityProgress) {
    return null;
  }

  return (
    <MultiplicationActivity
      key={topic.id}
      topic={topic}
      activityProgress={activityProgress}
      onProgressUpdate={onProgressUpdate}
      onExit={onExit}
    />
  );
}
