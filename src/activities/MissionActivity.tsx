import { useMemo, useState } from "react";
import AnswerInput from "../components/AnswerInput";
import ExplanationStep from "../components/ExplanationStep";
import FractionInput from "../components/FractionInput";
import StrategyPicker from "../components/StrategyPicker";
import SuitModel from "../components/SuitModel";
import TimeInput from "../components/TimeInput";
import VisualModel from "../components/VisualModel";
import type { Mission } from "../data/missions";
import { getDistrict } from "../data/districts";
import type { ProgressState, MissionProgress } from "../lib/progress";
import {
  beginMission,
  completeMission,
  getMissionProgress,
  recordAttempt,
  recordExplanation,
  recordHint,
  recordMistakeFixed,
  recordStrategy,
} from "../lib/progress";
import { challengeIdPrefixForDifficulty } from "../lib/difficulty";
import { SUITS, WEB_POINTS } from "../lib/rewards";
import type { StrategyId } from "../lib/strategies";
import { STRATEGY_BY_ID } from "../lib/strategies";
import { nextSuit, suitStatus } from "../lib/suits";
import { personalizeLearnerText } from "../lib/learnerText";
import {
  challengeCountForDifficulty,
  DIFFICULTY_OPTIONS,
  type ChallengeDifficulty,
} from "../lib/difficulty";
import {
  generateMissionChallenges,
  getStrategyHint,
  isCorrectAnswer,
  isTimeAnswer,
} from "../lib/webWarehouse";

interface MissionActivityProps {
  mission: Mission;
  progress: ProgressState;
  onProgressUpdate: (updater: (progress: ProgressState) => ProgressState) => void;
  onExit: () => void;
}

type Phase = "intro" | "run" | "summary";

interface Feedback {
  kind: "correct" | "wrong";
  message: string;
}

interface SessionStats {
  correct: number;
  explanations: number;
  mistakesFixed: number;
  strategies: StrategyId[];
}

const EMPTY_SESSION: SessionStats = {
  correct: 0,
  explanations: 0,
  mistakesFixed: 0,
  strategies: [],
};

/** Joins labels as "A", "A and B", or "A, B, and C". */
function formatLabelList(labels: string[]): string {
  if (labels.length === 0) {
    return "";
  }
  if (labels.length === 1) {
    return labels[0];
  }
  if (labels.length === 2) {
    return `${labels[0]} and ${labels[1]}`;
  }
  return `${labels.slice(0, -1).join(", ")}, and ${labels[labels.length - 1]}`;
}

function solvedCountForTier(
  missionProgress: MissionProgress,
  mission: Mission,
  tier: ChallengeDifficulty,
): number {
  const prefix = challengeIdPrefixForDifficulty(
    { id: mission.id, skill: mission.skill },
    tier,
  );
  return missionProgress.completedChallenges.filter((id) => id.startsWith(prefix))
    .length;
}

/**
 * Beginner is always open. Each later tier unlocks when the tier before it has
 * all six challenges solved. A tier that already has saved progress stays open
 * so existing learners do not lose access after the unlock rule is added.
 */
function tierIsUnlocked(
  missionProgress: MissionProgress,
  mission: Mission,
  tier: ChallengeDifficulty,
): boolean {
  const tiers = DIFFICULTY_OPTIONS.map((option) => option.id);
  const index = tiers.indexOf(tier);
  if (index <= 0) {
    return true;
  }
  if (missionProgress.status === "completed") {
    return true;
  }
  if (solvedCountForTier(missionProgress, mission, tier) > 0) {
    return true;
  }
  const previousTier = tiers[index - 1];
  return (
    solvedCountForTier(missionProgress, mission, previousTier) >=
    challengeCountForDifficulty(mission, previousTier)
  );
}

/** The first open tier that still has unsolved challenges. */
function firstAvailableDifficulty(
  missionProgress: MissionProgress,
  mission: Mission,
): ChallengeDifficulty {
  for (const option of DIFFICULTY_OPTIONS) {
    if (
      tierIsUnlocked(missionProgress, mission, option.id) &&
      solvedCountForTier(missionProgress, mission, option.id) <
        challengeCountForDifficulty(mission, option.id)
    ) {
      return option.id;
    }
  }
  return DIFFICULTY_OPTIONS[0].id;
}

export default function MissionActivity({
  mission,
  progress,
  onProgressUpdate,
  onExit,
}: MissionActivityProps) {
  const missionProgress = getMissionProgress(progress, mission.id);
  const [roundSeed, setRoundSeed] = useState(() => Math.floor(Math.random() * 2 ** 31));
  const [difficulty, setDifficulty] = useState<ChallengeDifficulty>(() =>
    firstAvailableDifficulty(missionProgress, mission),
  );
  const challenges = useMemo(
    () => generateMissionChallenges(mission, roundSeed, difficulty),
    [mission, roundSeed, difficulty],
  );
  const [phase, setPhase] = useState<Phase>("intro");
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState("");
  const [selectedStrategy, setSelectedStrategy] = useState<StrategyId | null>(null);
  const [hintVisible, setHintVisible] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [explained, setExplained] = useState(false);
  const [explanationChoice, setExplanationChoice] = useState<string | null>(null);
  const [explanationAwarded, setExplanationAwarded] = useState(false);
  const [session, setSession] = useState<SessionStats>(EMPTY_SESSION);
  const [startPoints, setStartPoints] = useState(progress.webPoints);
  const [districtWasComplete, setDistrictWasComplete] = useState(false);

  const selectedTierProgress = missionProgress.completedChallenges.filter((id) =>
    id.startsWith(
      challengeIdPrefixForDifficulty(
        { id: mission.id, skill: mission.skill },
        difficulty,
      ),
    ),
  ).length;
  const hasLegacyProgress = missionProgress.completedChallenges.some(
    (id) =>
      !DIFFICULTY_OPTIONS.some((option) =>
        id.startsWith(
          challengeIdPrefixForDifficulty(
            { id: mission.id, skill: mission.skill },
            option.id,
          ),
        ),
      ),
  );
  const generatedChallenge = challenges[Math.min(index, challenges.length - 1)];
  const allTiersSolved = DIFFICULTY_OPTIONS.every((option) => {
    const prefix = challengeIdPrefixForDifficulty(
      { id: mission.id, skill: mission.skill },
      option.id,
    );
    const solved = missionProgress.completedChallenges.filter((id) =>
      id.startsWith(prefix),
    ).length;
    return solved >= challengeCountForDifficulty(mission, option.id);
  });
  const remainingTierLabels = DIFFICULTY_OPTIONS.filter(
    (option) =>
      solvedCountForTier(missionProgress, mission, option.id) <
      challengeCountForDifficulty(mission, option.id),
  ).map((option) => option.label);
  const learnerName = progress.profile.nickname;
  const challenge = useMemo(
    () => ({
      ...generatedChallenge,
      story: personalizeLearnerText(generatedChallenge.story, learnerName),
      question: personalizeLearnerText(generatedChallenge.question, learnerName),
      hint: personalizeLearnerText(generatedChallenge.hint, learnerName),
      workedExample: personalizeLearnerText(generatedChallenge.workedExample, learnerName),
      explanationFrames: generatedChallenge.explanationFrames.map((frame) =>
        personalizeLearnerText(frame, learnerName),
      ),
    }),
    [generatedChallenge, learnerName],
  );
  const isLast = index === challenges.length - 1;
  const isFractionAnswer = typeof challenge.answer !== "number" && !isTimeAnswer(challenge.answer);
  const isClockAnswer = isTimeAnswer(challenge.answer);
  const districtName = getDistrict(mission.districtId)?.name ?? "district";
  const earned = Math.max(0, progress.webPoints - startPoints);
  const districtReward = SUITS.find(
    (suit) =>
      suit.unlock.type === "district" && suit.unlock.districtId === mission.districtId,
  );
  const districtRewardStatus = districtReward
    ? suitStatus(districtReward, progress)
    : null;
  const districtJustCompleted =
    !!districtReward &&
    !districtWasComplete &&
    !!districtRewardStatus?.unlocked;
  const nextSuitInfo = nextSuit(progress);

  function resetChallenge() {
    setValue("");
    setSelectedStrategy(null);
    setHintVisible(false);
    setFeedback(null);
    setWrongAttempts(0);
    setExplained(false);
    setExplanationChoice(null);
    setExplanationAwarded(false);
  }

  function startMission() {
    if (!tierIsUnlocked(missionProgress, mission, difficulty)) {
      return;
    }
    setPhase("run");
    setIndex(0);
    setSession(EMPTY_SESSION);
    setStartPoints(progress.webPoints);
    setDistrictWasComplete(!!districtRewardStatus?.unlocked);
    resetChallenge();
    onProgressUpdate((current) => beginMission(current, mission.id));
  }

  function playAgain() {
    setRoundSeed(Math.floor(Math.random() * 2 ** 31));
    setPhase("intro");
    setIndex(0);
    setSession(EMPTY_SESSION);
    setDifficulty(firstAvailableDifficulty(missionProgress, mission));
    resetChallenge();
  }

  function chooseStrategy(strategy: StrategyId) {
    setSelectedStrategy(strategy);
    setHintVisible(false);
    if (feedback?.kind === "wrong") {
      setFeedback(null);
    }
    onProgressUpdate((current) => recordStrategy(current, mission.id, strategy));
    setSession((current) =>
      current.strategies.includes(strategy)
        ? current
        : { ...current, strategies: [...current.strategies, strategy] },
    );
  }

  function showHint() {
    if (hintVisible) {
      return;
    }
    setHintVisible(true);
    onProgressUpdate((current) => recordHint(current, mission.id));
  }

  function submit() {
    if (!selectedStrategy) {
      return;
    }
    const correct = isCorrectAnswer(challenge, value);
    onProgressUpdate((current) =>
      recordAttempt(current, mission.id, { correct, challengeId: challenge.id }),
    );

    if (correct) {
      if (wrongAttempts > 0) {
        onProgressUpdate((current) =>
          recordMistakeFixed(current, mission.id, challenge.id),
        );
        setSession((current) => ({
          ...current,
          mistakesFixed: current.mistakesFixed + 1,
        }));
      }
      setFeedback({ kind: "correct", message: challenge.workedExample });
      setSession((current) => ({ ...current, correct: current.correct + 1 }));
      return;
    }

    setWrongAttempts((count) => count + 1);
    setSelectedStrategy(null);
    setValue("");
    setFeedback({
      kind: "wrong",
      message: `${wrongAttempts === 0 ? "Not quite." : "Still not quite."} ${challenge.hint} Try a different strategy.`,
    });
  }

  function selectExplanation(frame: string) {
    const awarded = !missionProgress.explainedChallenges.includes(challenge.id);
    setExplanationChoice(frame);
    setExplanationAwarded(awarded);
    setExplained(true);
    setSession((current) => ({
      ...current,
      explanations: current.explanations + 1,
    }));
    onProgressUpdate((current) =>
      recordExplanation(current, mission.id, challenge.id),
    );
  }

  function skipExplanation() {
    setExplanationChoice(null);
    setExplained(true);
  }

  function goNext() {
    if (isLast) {
      if (allTiersSolved) {
        onProgressUpdate((current) => completeMission(current, mission.id));
      }
      // The summary explains when other tiers are still waiting, so the
      // learner sees the next goal instead of a silent block.
      setPhase("summary");
      return;
    }
    setIndex((current) => current + 1);
    resetChallenge();
  }

  if (phase === "intro") {
    return (
      <section className="activity-page">
        <button type="button" className="link-button" onClick={onExit}>
          ← Back to {districtName}
        </button>
        <div className="activity-card intro-card">
          <div className="intro-icon" aria-hidden="true">
            {mission.icon}
          </div>
          <div className="chip-row">
            {mission.standards.map((standard) => (
              <span className="chip" key={standard}>
                {standard}
              </span>
            ))}
            <span className="chip neutral">{mission.subtitle}</span>
          </div>
          <h1>{mission.title}</h1>
          <p className="muted">
            <strong>Your goal:</strong> {mission.objective}
          </p>
          <p className="story">{mission.intro}</p>
          <fieldset className="difficulty-picker">
            <legend className="section-title">Choose a level</legend>
            <p className="muted small difficulty-note">
              Each level has 6 challenges. Finish them all to unlock the next level.
            </p>
            <div className="difficulty-options">
              {DIFFICULTY_OPTIONS.map((option, optionIndex) => {
                const challengeCount = challengeCountForDifficulty(mission, option.id);
                const solved = solvedCountForTier(missionProgress, mission, option.id);
                const unlocked = tierIsUnlocked(missionProgress, mission, option.id);
                const previousLabel =
                  optionIndex > 0 ? DIFFICULTY_OPTIONS[optionIndex - 1].label : "";
                return (
                  <button
                    type="button"
                    className={`difficulty-option ${
                      difficulty === option.id ? "selected" : ""
                    } ${unlocked ? "" : "locked"}`}
                    aria-pressed={difficulty === option.id}
                    aria-disabled={!unlocked}
                    disabled={!unlocked}
                    key={option.id}
                    onClick={() => setDifficulty(option.id)}
                  >
                    <strong>
                      {option.label} {unlocked ? "" : "🔒"}
                    </strong>
                    <span>
                      {unlocked
                        ? option.description
                        : `Finish all 6 ${previousLabel} challenges to unlock.`}
                    </span>
                    <small>
                      {solved}/{challengeCount} solved
                    </small>
                  </button>
                );
              })}
            </div>
          </fieldset>
          <div className="intro-strategies">
            <div className="section-title">Strategies you can try</div>
            <div className="chip-row">
              {mission.strategies.map((id) => (
                <span className="chip strategy-chip" key={id}>
                  {STRATEGY_BY_ID[id].icon} {STRATEGY_BY_ID[id].label}
                </span>
              ))}
            </div>
          </div>
          <ul className="intro-rules">
            <li>No timer. Take all the time you need.</li>
            <li>Hints are always free.</li>
            <li>Fixing a mistake earns web points.</li>
          </ul>
          {missionProgress.status === "completed" && selectedTierProgress === 0 ? (
            hasLegacyProgress ? (
              <p className="muted small">
                You solved an earlier version of this mission. These new challenges
                count on their own.
              </p>
            ) : (
              <p className="muted small">
                You already finished another level. This level has its own six
                challenges.
              </p>
            )
          ) : null}
          <button type="button" className="button" onClick={startMission}>
            Start level
          </button>
        </div>
      </section>
    );
  }

  if (phase === "summary") {
    return (
      <section className="activity-page">
        <div className="activity-card summary-card">
          <div className="summary-icon" aria-hidden="true">
            🏙️
          </div>
          <h1>{allTiersSolved ? "Mission complete!" : "Level complete!"}</h1>
          <p className="muted">
            {mission.title} · {DIFFICULTY_OPTIONS.find((item) => item.id === difficulty)?.label} level · {mission.standards.join(" · ")}
          </p>
          {!allTiersSolved ? (
            <p className="muted small">
              Next up: finish {formatLabelList(remainingTierLabels)} to complete this
              mission.
            </p>
          ) : null}
          <div className="summary-grid">
            <div className="summary-stat">
              <span>
                {session.correct}/{challenges.length}
              </span>
              <small>challenges solved</small>
            </div>
            <div className="summary-stat">
              <span>{session.strategies.length}</span>
              <small>strategies tried</small>
            </div>
            <div className="summary-stat">
              <span>{session.explanations}</span>
              <small>explanations</small>
            </div>
            <div className="summary-stat">
              <span>{session.mistakesFixed}</span>
              <small>mistakes fixed</small>
            </div>
          </div>
          <div className="points-earned">
            <span>+{earned}</span>
            <small>web points this mission</small>
          </div>
          <p className="muted">
            Total web points: <strong>{progress.webPoints}</strong>
          </p>
          {districtJustCompleted && districtReward ? (
            <div className="suit-unlocked-banner">
              <SuitModel suit={districtReward} size="small" />
              <div>
                <strong>Suit unlocked: {districtReward.name}!</strong>
                <small>Visit your hero page to wear it.</small>
              </div>
            </div>
          ) : null}
          {nextSuitInfo ? (
            <p className="muted small">
              Next suit: <strong>{nextSuitInfo.suit.name}</strong> —{" "}
              {nextSuitInfo.status.label}.
            </p>
          ) : (
            <p className="muted small">All suits unlocked. Amazing work!</p>
          )}
          <div className="row">
            <button type="button" className="button" onClick={playAgain}>
              Play again
            </button>
            <button type="button" className="button button-secondary" onClick={onExit}>
              Back to {districtName}
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="activity-page">
      <div className="activity-topbar">
        <button type="button" className="link-button" onClick={onExit}>
          ← {districtName}
        </button>
        <span className="activity-progress">
          {DIFFICULTY_OPTIONS.find((item) => item.id === difficulty)?.label} · Challenge {index + 1} of {challenges.length}
        </span>
        <span className="web-points-chip">⭐ {progress.webPoints} web points</span>
      </div>
      <div className="progress-track" aria-hidden="true">
        <span
          style={{
            width: `${((index + (feedback?.kind === "correct" ? 1 : 0)) / challenges.length) * 100}%`,
          }}
        />
      </div>
      <div className="activity-card">
        <div className="chip-row">
          <span className="chip">{mission.standards.join(" · ")}</span>
          <span className="chip neutral">{mission.title}</span>
        </div>
        <p className="story">{challenge.story}</p>
        <h2 className="question">{challenge.question}</h2>

        <VisualModel challenge={challenge} strategy={selectedStrategy} />

        <StrategyPicker
          strategies={challenge.strategies}
          selected={selectedStrategy}
          onSelect={chooseStrategy}
        />

        {selectedStrategy ? (
          <div className="strategy-hint">
            <strong>{STRATEGY_BY_ID[selectedStrategy].label}</strong>
            <p>{getStrategyHint(selectedStrategy, challenge)}</p>
          </div>
        ) : null}

        <div className="hint-row">
          <button
            type="button"
            className="hint-button"
            onClick={showHint}
            disabled={hintVisible}
          >
            {hintVisible ? "Hint shown" : "Need a hint?"}
          </button>
          {hintVisible ? <p className="hint-text">{challenge.hint}</p> : null}
        </div>

        {feedback ? (
          <div
            className={`feedback ${feedback.kind}`}
            role={feedback.kind === "correct" ? "status" : "alert"}
            aria-live="polite"
          >
            <strong>{feedback.kind === "correct" ? "Yes! Correct!" : "Not quite yet."}</strong>
            <p>{feedback.message}</p>
          </div>
        ) : null}

        {feedback?.kind !== "correct" ? (
          <div className="answer-area">
            {isClockAnswer ? (
              <TimeInput
                value={value}
                onChange={setValue}
                onSubmit={submit}
                disabled={!selectedStrategy}
              />
            ) : isFractionAnswer ? (
              <FractionInput
                value={value}
                onChange={setValue}
                onSubmit={submit}
                disabled={!selectedStrategy}
              />
            ) : (
              <AnswerInput
                value={value}
                onChange={setValue}
                onSubmit={submit}
                disabled={!selectedStrategy}
              />
            )}
            {!selectedStrategy ? (
              <p className="muted small">
                Pick a strategy first, then enter your answer.
              </p>
            ) : null}
          </div>
        ) : null}

        {feedback?.kind === "correct" && !explained ? (
          <ExplanationStep
            frames={challenge.explanationFrames}
            onSelect={selectExplanation}
            onSkip={skipExplanation}
          />
        ) : null}

        {feedback?.kind === "correct" && explained ? (
          <div className="next-area">
            {explanationChoice ? (
              <p className="explanation-earned">
                {explanationAwarded
                  ? `Great explanation! +${WEB_POINTS.explanation} web points.`
                  : "Great explanation!"}
              </p>
            ) : (
              <p className="muted small">No problem — you can explain next time.</p>
            )}
            <button type="button" className="button" onClick={goNext}>
              {isLast ? "See mission summary" : "Next challenge"}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
