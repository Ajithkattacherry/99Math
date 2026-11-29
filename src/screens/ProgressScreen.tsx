import { DISTRICTS } from "../data/districts";
import { builtMissions, missionsForDistrict } from "../data/missions";
import type { View } from "../lib/navigation";
import type { ProgressState } from "../lib/progress";
import { getMissionProgress } from "../lib/progress";
import { GADGETS, SUITS, isSuitUnlocked, nextUnlock } from "../lib/rewards";

interface ProgressScreenProps {
  progress: ProgressState;
  onReset: () => void;
  onNavigate: (view: View) => void;
}

function statusLabel(status: string): string {
  if (status === "completed") {
    return "Completed";
  }
  if (status === "in-progress") {
    return "In progress";
  }
  return "Not started";
}

export default function ProgressScreen({
  progress,
  onReset,
  onNavigate,
}: ProgressScreenProps) {
  const built = builtMissions();
  const started = built.filter(
    (mission) => getMissionProgress(progress, mission.id).status !== "not-started",
  );
  const suit = SUITS.find((item) => item.id === progress.profile.suit) ?? SUITS[0];
  const next = nextUnlock(progress.webPoints);
  const totalExplanations = built.reduce(
    (sum, mission) => sum + getMissionProgress(progress, mission.id).explainedChallenges.length,
    0,
  );
  const totalMistakes = built.reduce(
    (sum, mission) => sum + getMissionProgress(progress, mission.id).mistakeChallenges.length,
    0,
  );
  const strategies = new Set<string>();
  for (const mission of built) {
    for (const strategy of getMissionProgress(progress, mission.id).strategiesTried) {
      strategies.add(strategy);
    }
  }

  return (
    <section className="activity-page">
      <button type="button" className="link-button" onClick={() => onNavigate({ name: "city" })}>
        ← City map
      </button>

      <div className="page-heading">
        <h1>Your progress</h1>
        <p className="muted">Effort counts here — not speed.</p>
      </div>

      <div className="card profile-summary">
        <div
          className="suit-preview"
          style={{
            background: `linear-gradient(135deg, ${suit.colors[0]}, ${suit.colors[1]})`,
          }}
          aria-hidden="true"
        >
          {progress.profile.nickname.slice(0, 1).toUpperCase()}
        </div>
        <div className="profile-summary-copy">
          <h2>{progress.profile.nickname}</h2>
          <p className="muted">{suit.name}</p>
          <p className="muted small">
            {progress.webPoints} web points
            {next
              ? ` · ${next.remaining} more to unlock ${next.name}`
              : " · all unlocks earned"}
          </p>
        </div>
        <button
          type="button"
          className="button button-secondary"
          onClick={() => onNavigate({ name: "profile" })}
        >
          Edit hero
        </button>
      </div>

      <div className="stat-grid">
        <div className="stat-card">
          <span>{progress.webPoints}</span>
          <small>web points</small>
        </div>
        <div className="stat-card">
          <span>{strategies.size}</span>
          <small>strategies tried</small>
        </div>
        <div className="stat-card">
          <span>{totalExplanations}</span>
          <small>explanations</small>
        </div>
        <div className="stat-card">
          <span>{totalMistakes}</span>
          <small>mistakes fixed</small>
        </div>
      </div>

      <div className="card">
        <div className="section-title">Suits and gadgets</div>
        <div className="unlock-grid">
          {SUITS.map((item) => {
            const unlocked = isSuitUnlocked(item, progress.webPoints);
            return (
              <div
                className={`unlock-card ${unlocked ? "" : "locked"}`}
                key={item.id}
              >
                <span
                  className="suit-swatch"
                  style={{
                    background: `linear-gradient(135deg, ${item.colors[0]}, ${item.colors[1]})`,
                  }}
                  aria-hidden="true"
                />
                <div>
                  <strong>{item.name}</strong>
                  <small>
                    {unlocked ? item.description : `Unlock at ${item.unlockAt} points`}
                  </small>
                </div>
                <span className="chip neutral">{unlocked ? "Unlocked" : "🔒"}</span>
              </div>
            );
          })}
          {GADGETS.map((gadget) => {
            const unlocked = progress.webPoints >= gadget.unlockAt;
            return (
              <div
                className={`unlock-card ${unlocked ? "" : "locked"}`}
                key={gadget.id}
              >
                <span className="gadget-icon" aria-hidden="true">
                  {gadget.icon}
                </span>
                <div>
                  <strong>{gadget.name}</strong>
                  <small>
                    {unlocked ? gadget.description : `Unlock at ${gadget.unlockAt} points`}
                  </small>
                </div>
                <span className="chip neutral">{unlocked ? "Unlocked" : "🔒"}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="card">
        <div className="section-title">District progress</div>
        {DISTRICTS.map((district) => {
          const missions = missionsForDistrict(district.id);
          const completed = missions.filter(
            (mission) => getMissionProgress(progress, mission.id).status === "completed",
          ).length;
          const isBuilt = district.status === "built" && missions.length > 0;
          return (
            <div className="progress-row" key={district.id}>
              <div>
                <div className="progress-title">
                  <span aria-hidden="true">{district.icon}</span> {district.name}
                </div>
                <div className="progress-stats">
                  {isBuilt
                    ? `${completed} of ${missions.length} missions complete`
                    : `Coming in Phase ${district.phase}`}
                </div>
              </div>
              <span
                className={`chip ${
                  isBuilt && completed === missions.length ? "success" : ""
                }`}
              >
                {isBuilt ? `${completed}/${missions.length}` : "Soon"}
              </span>
            </div>
          );
        })}
      </div>

      <div className="card">
        <div className="section-title">Practice log</div>
        {started.length > 0 ? (
          started.map((mission) => {
            const missionProgress = getMissionProgress(progress, mission.id);
            return (
              <div className="progress-row" key={mission.id}>
                <div>
                  <div className="progress-title">{mission.title}</div>
                  <div className="progress-stats">
                    {statusLabel(missionProgress.status)} · {missionProgress.attempts} attempts ·{" "}
                    {missionProgress.correct} correct ·{" "}
                    {missionProgress.strategiesTried.length}{" "}
                    {missionProgress.strategiesTried.length === 1 ? "strategy" : "strategies"} ·{" "}
                    {missionProgress.explainedChallenges.length} explanations ·{" "}
                    {missionProgress.mistakeChallenges.length} mistakes fixed
                  </div>
                </div>
                <span
                  className={`chip ${
                    missionProgress.status === "completed" ? "success" : ""
                  }`}
                >
                  {statusLabel(missionProgress.status)}
                </span>
              </div>
            );
          })
        ) : (
          <p className="muted">No practice yet — choose a district and start a mission!</p>
        )}
      </div>

      <div className="card reset-card">
        <div>
          <strong>Reset local progress</strong>
          <p className="muted small">
            This clears web points, mission progress, and the hero profile on this device.
          </p>
        </div>
        <button type="button" className="button button-danger" onClick={onReset}>
          Reset everything
        </button>
      </div>
    </section>
  );
}
