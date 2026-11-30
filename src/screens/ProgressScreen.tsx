import SuitModel from "../components/SuitModel";
import CloudSyncPanel from "../components/CloudSyncPanel";
import { DISTRICTS } from "../data/districts";
import { builtMissions, missionsForDistrict } from "../data/missions";
import type { View } from "../lib/navigation";
import type { ProgressState } from "../lib/progress";
import { getMissionProgress } from "../lib/progress";
import { GADGETS, SUITS, nextGadgetUnlock } from "../lib/rewards";
import { nextSuit, suitStatus } from "../lib/suits";
import type { CloudProgressControls } from "../lib/useCloudProgress";
import {
  challengeCountForDifficulty,
  challengeIdPrefixForDifficulty,
  DIFFICULTY_OPTIONS,
} from "../lib/difficulty";

interface ProgressScreenProps {
  progress: ProgressState;
  onReset: () => void;
  onNavigate: (view: View) => void;
  cloudSync: CloudProgressControls;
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
  cloudSync,
}: ProgressScreenProps) {
  const built = builtMissions();
  const started = built.filter(
    (mission) => getMissionProgress(progress, mission.id).status !== "not-started",
  );
  const suit = SUITS.find((item) => item.id === progress.profile.suit) ?? SUITS[0];
  const nextGadget = nextGadgetUnlock(progress.webPoints);
  const nextSuitInfo = nextSuit(progress);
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

      <CloudSyncPanel
        configured={cloudSync.configured}
        authReady={cloudSync.authReady}
        email={cloudSync.email}
        status={cloudSync.status}
        message={cloudSync.message}
        messageIsError={cloudSync.messageIsError}
        onSendSignInLink={cloudSync.sendSignInLink}
        onSignOut={cloudSync.signOut}
      />

      <div className="card profile-summary">
        <SuitModel suit={suit} />
        <div className="profile-summary-copy">
          <h2>{progress.profile.nickname || "Your hero"}</h2>
          <p className="muted">{suit.name}</p>
          <p className="muted small">{progress.webPoints} web points</p>
          {nextSuitInfo ? (
            <p className="muted small">
              Next suit: <strong>{nextSuitInfo.suit.name}</strong> —{" "}
              {nextSuitInfo.status.label}
            </p>
          ) : (
            <p className="muted small">All suits unlocked.</p>
          )}
          {nextGadget ? (
            <p className="muted small">
              Next gadget: <strong>{nextGadget.name}</strong> —{" "}
              {nextGadget.remaining} more points
            </p>
          ) : (
            <p className="muted small">All gadgets unlocked.</p>
          )}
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
        <div className="section-title">Suits</div>
        <p className="muted small">
          Suits unlock by finishing districts. Flat art for now; 3D models arrive
          after Phase 3.
        </p>
        <div className="unlock-grid">
          {SUITS.map((item) => {
            const status = suitStatus(item, progress);
            return (
              <div
                className={`unlock-card ${status.unlocked ? "" : "locked"}`}
                key={item.id}
              >
                <SuitModel suit={item} locked={!status.unlocked} size="small" />
                <div>
                  <strong>{item.name}</strong>
                  <small>
                    {status.unlocked
                      ? item.description
                      : `${status.label} · ${status.detail}`}
                  </small>
                  {!status.unlocked && status.progress > 0 ? (
                    <span className="suit-progress" aria-hidden="true">
                      <span
                        style={{ width: `${Math.round(status.progress * 100)}%` }}
                      />
                    </span>
                  ) : null}
                </div>
                <span className="chip neutral">
                  {status.unlocked ? "Unlocked" : "🔒"}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="card">
        <div className="section-title">Gadgets</div>
        <p className="muted small">Gadgets unlock with web points.</p>
        <div className="unlock-grid">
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
            const tierProgress = DIFFICULTY_OPTIONS.map((option) => ({
              ...option,
              count: challengeCountForDifficulty(mission, option.id),
              solved: missionProgress.completedChallenges.filter((id) =>
                id.startsWith(challengeIdPrefixForDifficulty(mission, option.id)),
              ).length,
            }));
            const legacySolved = missionProgress.completedChallenges.filter(
              (id) =>
                !DIFFICULTY_OPTIONS.some((option) =>
                  id.startsWith(challengeIdPrefixForDifficulty(mission, option.id)),
                ),
            ).length;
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
                  <div
                    className="practice-tier-progress"
                    aria-label="Challenges solved by difficulty"
                  >
                    {tierProgress.map((tier) => (
                      <span
                        className={`chip ${tier.solved === tier.count ? "success" : "neutral"}`}
                        key={tier.id}
                      >
                        {tier.label} · {tier.solved}/{tier.count}
                      </span>
                    ))}
                    {legacySolved > 0 ? (
                      <span className="chip neutral">
                        Earlier set · {legacySolved} solved
                      </span>
                    ) : null}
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
          <strong>{cloudSync.email ? "Reset family progress" : "Reset local progress"}</strong>
          <p className="muted small">
            {cloudSync.email
              ? "This clears web points, mission progress, and the hero profile from the family account. Other devices clear on their next sync."
              : "This clears web points, mission progress, and the hero profile on this device."}
          </p>
        </div>
        <button type="button" className="button button-danger" onClick={onReset}>
          Reset everything
        </button>
      </div>
    </section>
  );
}
