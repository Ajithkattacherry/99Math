import type { CSSProperties } from "react";
import { DISTRICTS } from "../data/districts";
import { builtMissions, missionsForDistrict } from "../data/missions";
import type { View } from "../lib/navigation";
import type { ProgressState } from "../lib/progress";
import { getMissionProgress } from "../lib/progress";
import { lastPlayedMission, recommendNextMission } from "../lib/recommend";
import { SUITS } from "../lib/rewards";
import { nextSuit, unlockedSuitCount } from "../lib/suits";

interface CityMapScreenProps {
  progress: ProgressState;
  onNavigate: (view: View) => void;
}

export default function CityMapScreen({ progress, onNavigate }: CityMapScreenProps) {
  const lastPlayed = lastPlayedMission(progress);
  const continueMission = lastPlayed ?? recommendNextMission(progress);
  const continueLabel = lastPlayed
    ? getMissionProgress(progress, lastPlayed.id).status === "completed"
      ? "Replay"
      : "Continue"
    : "Start";
  const nextSuitInfo = nextSuit(progress);
  const suitsUnlocked = unlockedSuitCount(progress);
  const allMissions = builtMissions();
  const completedMissions = allMissions.filter(
    (mission) => getMissionProgress(progress, mission.id).status === "completed",
  ).length;

  return (
    <div className="city-page">
      <section className="city-hero">
        <div className="hero-copy">
          <span className="hero-eyebrow">
            {progress.profile.nickname
              ? `Welcome, ${progress.profile.nickname}`
              : "Welcome, hero!"}
          </span>
          <h1>Spider-Man City</h1>
          <p>
            Choose a district. Every mission earns web points for effort — not speed.
          </p>
        </div>
        <div className="hero-stats">
          <div className="hero-stat">
            <span>{progress.webPoints}</span>
            <small>web points</small>
          </div>
          <div className="hero-stat">
            <span>
              {completedMissions}/{allMissions.length}
            </span>
            <small>missions complete</small>
          </div>
          <div className="hero-stat">
            <span>
              {suitsUnlocked}/{SUITS.length}
            </span>
            <small>suits unlocked</small>
          </div>
        </div>
        <div className="hero-actions">
          {continueMission ? (
            <button
              type="button"
              className="button hero-button"
              onClick={() =>
                onNavigate({ name: "mission", missionId: continueMission.id })
              }
            >
              {continueLabel}: {continueMission.title}
            </button>
          ) : null}
          <button
            type="button"
            className="button button-secondary"
            onClick={() => onNavigate({ name: "progress" })}
          >
            My progress
          </button>
        </div>
        {nextSuitInfo ? (
          <p className="hero-next">
            Next suit: <strong>{nextSuitInfo.suit.name}</strong> —{" "}
            {nextSuitInfo.status.label}
            {nextSuitInfo.status.detail ? ` (${nextSuitInfo.status.detail})` : ""}.
          </p>
        ) : (
          <p className="hero-next">All suits unlocked. Amazing work!</p>
        )}
      </section>

      <div className="section-heading">
        <h2>City districts</h2>
        <p className="muted">
          Web Warehouse, Pizza Plaza, and Number Skyline are open. The other
          districts arrive in later phases.
        </p>
      </div>

      <div className="district-grid">
        {DISTRICTS.map((district) => {
          const missions = missionsForDistrict(district.id);
          const completed = missions.filter(
            (mission) => getMissionProgress(progress, mission.id).status === "completed",
          ).length;
          const isBuilt = district.status === "built" && missions.length > 0;
          return (
            <button
              key={district.id}
              type="button"
              className={`district-card ${isBuilt ? "open" : "coming-soon"}`}
              style={{ "--district-accent": district.accent } as CSSProperties}
              onClick={() =>
                onNavigate({ name: "district", districtId: district.id })
              }
            >
              <span className="district-icon" aria-hidden="true">
                {district.icon}
              </span>
              <span className="district-info">
                <span className="district-name">{district.name}</span>
                <span className="district-tagline">{district.tagline}</span>
                <span className="district-standards">
                  {district.standards.join(" · ")}
                </span>
                {isBuilt ? (
                  <span className="district-progress" aria-hidden="true">
                    <span
                      style={{
                        width: `${missions.length ? (completed / missions.length) * 100 : 0}%`,
                      }}
                    />
                  </span>
                ) : null}
              </span>
              <span className={`district-status ${isBuilt ? "open" : ""}`}>
                {isBuilt
                  ? `${completed}/${missions.length} missions`
                  : "Coming soon"}
              </span>
            </button>
          );
        })}
      </div>

      <section className="card how-it-works">
        <div className="section-title">How a mission works</div>
        <div className="how-grid">
          <div>
            <span className="how-number">1</span>
            <strong>Choose a strategy</strong>
            <p>Pick a way of thinking that makes sense to you.</p>
          </div>
          <div>
            <span className="how-number">2</span>
            <strong>Solve and explain</strong>
            <p>Use the model, then say how you solved it.</p>
          </div>
          <div>
            <span className="how-number">3</span>
            <strong>Earn for effort</strong>
            <p>New strategies, explanations, and fixed mistakes earn web points.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
