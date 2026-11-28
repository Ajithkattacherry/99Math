import { useMemo, useState } from "react";
import type { ReactElement } from "react";
import AnswerInput from "../components/AnswerInput";
import type { Topic } from "../data/topics";
import type { ActivityProgress } from "../lib/progress";
import {
  beginActivityProgress,
  completeActivityProgress,
  recordChallengeProgress,
} from "../lib/progress";
import {
  generateChallenges,
  getHint,
  isCorrectAnswer,
  HINT_STAGES,
  type Challenge,
  type HintStage,
} from "../lib/challenges";

interface MultiplicationActivityProps {
  topic: Topic;
  activityProgress: ActivityProgress;
  onProgressUpdate: (activityId: string, updater: (progress: ActivityProgress) => ActivityProgress) => void;
  onExit: () => void;
}

type Phase = "intro" | "run" | "done";

interface Feedback {
  correct: boolean;
  explanation: string;
}

const MAX_HINT_STAGE: HintStage = 3;
const ROUND_TIME_LIMIT_MS = 180_000;

interface SessionStats {
  attempts: number;
  correctCount: number;
  hintsUsed: number;
}

export default function MultiplicationActivity({
  topic,
  activityProgress,
  onProgressUpdate,
  onExit,
}: MultiplicationActivityProps) {
  const [roundSeed, setRoundSeed] = useState(() => Math.floor(Math.random() * 2 ** 31));
  const challenges = useMemo(() => generateChallenges(roundSeed), [roundSeed]);
  const [phase, setPhase] = useState<Phase>("intro");
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState("");
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [hintStage, setHintStage] = useState<HintStage>(1);
  const [attemptHintsUsed, setAttemptHintsUsed] = useState(0);
  const [session, setSession] = useState<SessionStats>({ attempts: 0, correctCount: 0, hintsUsed: 0 });
  const [roundStartedAt, setRoundStartedAt] = useState<number | null>(null);
  const [roundReward, setRoundReward] = useState<{ stars: number; points: number; timeBonus: boolean } | null>(null);

  const challenge: Challenge = challenges[Math.min(index, challenges.length - 1)];
  const isLastChallenge = index === challenges.length - 1;

  function startRound() {
    setPhase("run");
    setIndex(0);
    setValue("");
    setFeedback(null);
    setHintStage(1);
    setAttemptHintsUsed(0);
    setSession({ attempts: 0, correctCount: 0, hintsUsed: 0 });
    setRoundStartedAt(Date.now());
    setRoundReward(null);
    onProgressUpdate(topic.id, (progress) => beginActivityProgress(progress));
  }

  function handlePlayAgain() {
    setRoundSeed(Math.floor(Math.random() * 2 ** 31));
    setPhase("intro");
    setIndex(0);
    setValue("");
    setFeedback(null);
    setHintStage(1);
    setAttemptHintsUsed(0);
    setSession({ attempts: 0, correctCount: 0, hintsUsed: 0 });
    setRoundReward(null);
  }

  function revealHint() {
    const nextStage: HintStage = hintStage < MAX_HINT_STAGE ? (hintStage + 1) as HintStage : hintStage;
    setHintStage(nextStage);
    setAttemptHintsUsed((used) => used + 1);
  }

  function submitAnswer() {
    const trimmed = value.trim();
    const correct = isCorrectAnswer(challenge, trimmed);
    const hintsUsed = attemptHintsUsed;
    setAttemptHintsUsed(0);
    setFeedback({ correct, explanation: challenge.explanation });
    setSession((current) => ({
      attempts: current.attempts + 1,
      correctCount: current.correctCount + (correct ? 1 : 0),
      hintsUsed: current.hintsUsed + hintsUsed,
    }));
    onProgressUpdate(topic.id, (progress) =>
      recordChallengeProgress(progress, { correct, hintsUsed, attempted: true }),
    );
  }

  function goToNext() {
    if (isLastChallenge) {
      const elapsedMs = Date.now() - (roundStartedAt ?? Date.now());
      const timeBonus = elapsedMs <= ROUND_TIME_LIMIT_MS;
      const stars = session.correctCount === challenges.length && session.hintsUsed === 0 ? 3 : 2;
      const points = timeBonus ? 2 : 0;
      setRoundReward({ stars, points, timeBonus });
      onProgressUpdate(topic.id, (progress) => completeActivityProgress(progress, { stars, points, timeBonus }));
      setPhase("done");
      return;
    }
    const nextIndex = index + 1;
    setIndex(nextIndex);
    setValue("");
    setFeedback(null);
    setHintStage(1);
    setAttemptHintsUsed(0);
  }

  const visualRows =
    challenge.kind === "count"
      ? (challenge.rows ?? 0)
      : challenge.kind === "groups"
        ? (challenge.groups ?? 0)
        : challenge.kind === "fraction"
          ? 1
          : (challenge.answer ?? 0);
  const visualColumns =
    challenge.kind === "count"
      ? (challenge.columns ?? 0)
      : challenge.kind === "fraction"
        ? (challenge.fraction?.denominator ?? 0)
        : (challenge.groupSize ?? 0);
  const shadedCount = challenge.kind === "fraction" ? (challenge.fraction?.numerator ?? 0) : 0;
  const tiles: ReactElement[] = [];
  for (let row = 0; row < visualRows; row += 1) {
    for (let column = 0; column < visualColumns; column += 1) {
      const shaded = challenge.kind === "fraction" && column < shadedCount;
      tiles.push(
        <div
          key={`${row}-${column}`}
          className={shaded ? "array-tile filled" : "array-tile"}
          aria-hidden="true"
        />,
      );
    }
  }

  if (phase === "intro") {
    return (
      <section className="card" aria-labelledby="activity-heading">
        <h2 id="activity-heading">{topic.title}</h2>
        <p className="muted">{topic.objective}</p>
        <div className="activity-stage">
          <p>{topic.intro}</p>
          <span className="chip">{activityProgress.status}</span>
          {activityProgress.status === "completed" ? <span className="chip success">Completed before</span> : null}
          <p className="muted small">
            {challenges.length} quick challenges · no timers · hints are always available
          </p>
          <button type="button" className="button" onClick={startRound}>
            Start round
          </button>
        </div>
      </section>
    );
  }

  if (phase === "done") {
    const allCorrect = session.correctCount === challenges.length;
    return (
      <section className="card" aria-labelledby="activity-heading">
        <h2 id="activity-heading">Round summary</h2>
        <div className="activity-stage">
          <h3>Round complete!</h3>
          <p>
            {allCorrect
              ? "You solved all the challenges. Amazing work!"
              : `You solved ${session.correctCount} of ${challenges.length} challenges. Every attempt teaches something — replay to improve!`}
          </p>
          <p className="muted small">
            Attempts: {session.attempts} · Hints used: {session.hintsUsed}
            {roundReward ? ` · Stars: ${roundReward.stars}` : ""}
            {roundReward && roundReward.timeBonus ? " · Time bonus earned!" : ""}
            {roundReward ? ` · Points: ${roundReward.points}` : ""}
          </p>
          <div className="row">
            <button type="button" className="button" onClick={handlePlayAgain}>
              Play again
            </button>
            <button type="button" className="button button-secondary" onClick={onExit}>
              Back to curriculum
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="card" aria-labelledby="activity-heading">
      <h2 id="activity-heading">{topic.title}</h2>
      <p className="muted">{topic.objective}</p>
      <div className="activity-stage">
        <p className="story">{challenge.story}</p>
        <h3>{challenge.question}</h3>
        <div
          className="array-grid"
          style={{ gridTemplateColumns: `repeat(${visualColumns}, 44px)` }}
          role="group"
          aria-label={
            challenge.kind === "count"
              ? `Array model with ${visualRows} rows and ${visualColumns} tiles per row`
              : challenge.kind === "groups"
                ? `Equal groups model with ${visualRows} groups of ${visualColumns} tiles`
                : challenge.kind === "fraction"
                  ? `Fraction model with ${visualColumns} equal parts and ${shadedCount} shaded`
                  : `Sharing model with ${visualRows} groups of ${visualColumns} tiles`
          }
        >
          {tiles}
        </div>

        {hintStage > 1 ? (
          <div className="card">
            <div className="section-title">Hint {hintStage} of {HINT_STAGES.length}</div>
            <p>{getHint(challenge, hintStage)}</p>
          </div>
        ) : null}

        <button type="button" className="hint-button" onClick={revealHint}>
          {hintStage < MAX_HINT_STAGE ? "Show hint" : "Hints used"}
        </button>

        {feedback ? (
          <div className={`feedback ${feedback.correct ? "correct" : "wrong"}`} role={feedback.correct ? "status" : "alert"}>
            <strong>{feedback.correct ? "Yes! Correct!" : "Not quite."}</strong>
            <p>{feedback.explanation}</p>
          </div>
        ) : null}

        {!feedback || !feedback.correct ? (
          <AnswerInput value={value} onChange={setValue} onSubmit={submitAnswer} />
        ) : null}

        {feedback?.correct ? (
          <button type="button" className="button" onClick={goToNext}>
            {isLastChallenge ? "See results" : "Next challenge"}
          </button>
        ) : null}
      </div>
    </section>
  );
}
