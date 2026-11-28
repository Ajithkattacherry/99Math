import type { ProgressState } from "./progress";
import { getProgress } from "./progress";
import { TOPICS, type Topic } from "../data/topics";

/**
 * Transparent, non-locking practice recommendation.
 * Recommends a built topic the learner may benefit from next, based only on
 * local progress. Never hides or locks curriculum content.
 */
export function recommendNextTopic(progress: ProgressState, topics: Topic[] = TOPICS): Topic | undefined {
  const scored = topics
    .filter((topic) => topic.status === "built")
    .map((topic) => {
      const state = getProgress(progress, topic.id);
      let score = 0;
      if (state.status === "completed") {
        score += 10;
      } else if (state.status === "in-progress") {
        score += 6;
      } else if (state.status === "not-started") {
        score += 2;
      }
      if (topic.difficulty === "stretch") {
        score -= 1;
      }
      if (topic.difficulty === "review") {
        score += 1;
      }
      return { topic, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored[0]?.topic;
}
