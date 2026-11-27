import { topicsForGrade, type Grade, type Topic } from "../data/topics";
import type { View } from "../lib/navigation";

interface CurriculumScreenProps {
  onNavigate: (view: View) => void;
}

const GRADE_LABELS: Record<string, string> = {
  "3": "Grade 3",
  "4": "Grade 4",
  "5": "Grade 5",
  enrichment: "Curiosity Lab (enrichment)",
};

const GRADE_ORDER: Array<Grade | "enrichment"> = [3, 4, 5, "enrichment"];

function difficultyLabel(difficulty: Topic["difficulty"]): string {
  if (difficulty === "review") {
    return "Review";
  }
  if (difficulty === "stretch") {
    return "Stretch";
  }
  return "On level";
}

export default function CurriculumScreen({ onNavigate }: CurriculumScreenProps) {
  return (
    <>
      {GRADE_ORDER.map((grade) => {
        const topics = topicsForGrade(grade);
        if (topics.length === 0) {
          return null;
        }
        return (
          <section key={String(grade)} aria-labelledby={`grade-${String(grade)}-heading`}>
            <h2 className="section-title" id={`grade-${String(grade)}-heading`}>
              {GRADE_LABELS[String(grade)]}
            </h2>
            <div className="stack">
              {topics.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  className="topic-card"
                  onClick={() => onNavigate({ name: "activity", topicId: topic.id })}
                >
                  <span className="topic-card-top">
                    <span className="topic-title">{topic.title}</span>
                    {topic.status === "built" ? (
                      <span className="chip success">Built</span>
                    ) : (
                      <span className="chip">Coming soon</span>
                    )}
                  </span>
                  <span className="topic-meta">
                    <span className="chip neutral">{topic.grade === 3 ? "Grade 3" : topic.grade === 4 ? "Grade 4" : topic.grade === 5 ? "Grade 5" : "Enrichment"}</span>
                    <span className="chip neutral">{topic.domain}</span>
                    <span className="chip neutral">{difficultyLabel(topic.difficulty)}</span>
                  </span>
                  <span className="muted small">{topic.summary}</span>
                </button>
              ))}
            </div>
          </section>
        );
      })}
    </>
  );
}
