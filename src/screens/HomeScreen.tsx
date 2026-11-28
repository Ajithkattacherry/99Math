import type { ProgressState } from "../lib/progress";
import { getProgress } from "../lib/progress";
import { recommendNextTopic } from "../lib/recommend";
import { TOPICS } from "../data/topics";
import type { View } from "../lib/navigation";

interface HomeScreenProps {
  progress: ProgressState;
  onNavigate: (view: View) => void;
}

export default function HomeScreen({ progress, onNavigate }: HomeScreenProps) {
  const builtTopics = TOPICS.filter((topic) => topic.status === "built");
  const candidates = builtTopics
    .map((topic) => ({ topic, state: getProgress(progress, topic.id) }))
    .filter((entry) => entry.state.status !== "not-started")
    .sort(
      (a, b) =>
        (b.state.lastPlayedAt ?? 0) - (a.state.lastPlayedAt ?? 0),
    );
  const continueTopic = candidates[0]?.topic;
  const recommendedTopic = recommendNextTopic(progress);

  return (
    <>
      <section className="card home-hero">
        <span className="emoji" aria-hidden="true">
          🧩
        </span>
        <h1>Hi Eythen!</h1>
        <p>
          Ready for today&apos;s math adventure? Pick a topic, solve some challenges,
          and earn a star.
        </p>
      </section>

      {recommendedTopic ? (
        <p className="muted small">
          Recommended next: <strong>{recommendedTopic.title}</strong>
        </p>
      ) : null}

      <div className="home-actions">
        {continueTopic ? (
          <button
            type="button"
            className="button"
            onClick={() => onNavigate({ name: "activity", topicId: continueTopic.id })}
          >
            Continue: {continueTopic.title}
          </button>
        ) : (
          <button
            type="button"
            className="button"
            onClick={() => onNavigate({ name: "curriculum" })}
          >
            Choose a topic
          </button>
        )}
        <button
          type="button"
          className="button"
          onClick={() => onNavigate({ name: "curriculum" })}
        >
          Browse curriculum
        </button>
        <button
          type="button"
          className="button button-secondary"
          onClick={() => onNavigate({ name: "progress" })}
        >
          My progress
        </button>
      </div>
    </>
  );
}
