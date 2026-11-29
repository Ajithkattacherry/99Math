import type { CSSProperties } from "react";
import { getDistrict } from "../data/districts";
import { missionsForDistrict } from "../data/missions";
import type { View } from "../lib/navigation";
import type { ProgressState } from "../lib/progress";
import { getMissionProgress } from "../lib/progress";

interface DistrictScreenProps {
  districtId: string;
  progress: ProgressState;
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

export default function DistrictScreen({
  districtId,
  progress,
  onNavigate,
}: DistrictScreenProps) {
  const district = getDistrict(districtId);

  if (!district) {
    return (
      <section className="activity-page">
        <button type="button" className="link-button" onClick={() => onNavigate({ name: "city" })}>
          ← City map
        </button>
        <div className="card">
          <h1>District not found</h1>
          <p className="muted">That district may have moved. Head back to the city map.</p>
        </div>
      </section>
    );
  }

  const missions = missionsForDistrict(district.id);
  const completed = missions.filter(
    (mission) => getMissionProgress(progress, mission.id).status === "completed",
  ).length;
  const started = missions.filter(
    (mission) => getMissionProgress(progress, mission.id).status !== "not-started",
  ).length;
  const nextMission =
    missions.find(
      (mission) => getMissionProgress(progress, mission.id).status === "in-progress",
    ) ??
    missions.find(
      (mission) => getMissionProgress(progress, mission.id).status === "not-started",
    ) ??
    missions[0];

  const accentStyle = { "--district-accent": district.accent } as CSSProperties;

  return (
    <section className="activity-page">
      <button type="button" className="link-button" onClick={() => onNavigate({ name: "city" })}>
        ← City map
      </button>

      <div className="district-hero" style={accentStyle}>
        <span className="district-icon large" aria-hidden="true">
          {district.icon}
        </span>
        <div className="district-hero-copy">
          <div className="chip-row">
            {district.standards.map((standard) => (
              <span className="chip" key={standard}>
                {standard}
              </span>
            ))}
            <span className="chip neutral">{district.tagline}</span>
          </div>
          <h1>{district.name}</h1>
          <p>{district.description}</p>
          {district.status === "built" ? (
            <>
              <div className="district-progress-row">
                <div className="progress-track">
                  <span
                    style={{
                      width: `${missions.length ? (completed / missions.length) * 100 : 0}%`,
                    }}
                  />
                </div>
                <span className="muted small">
                  {completed} of {missions.length} missions complete
                </span>
              </div>
              {nextMission ? (
                <button
                  type="button"
                  className="button"
                  onClick={() =>
                    onNavigate({ name: "mission", missionId: nextMission.id })
                  }
                >
                  {started > 0 ? "Continue" : "Start"}: {nextMission.title}
                </button>
              ) : null}
            </>
          ) : (
            <div className="coming-soon-box">
              <strong>Coming soon</strong>
              <p>
                {district.mission} This district is planned for Phase {district.phase}.
              </p>
            </div>
          )}
        </div>
      </div>

      {district.status === "built" ? (
        <div className="mission-list">
          {missions.map((mission) => {
            const missionProgress = getMissionProgress(progress, mission.id);
            return (
              <button
                key={mission.id}
                type="button"
                className="mission-card"
                onClick={() =>
                  onNavigate({ name: "mission", missionId: mission.id })
                }
              >
                <span className="mission-icon" aria-hidden="true">
                  {mission.icon}
                </span>
                <span className="mission-main">
                  <span className="mission-title">{mission.title}</span>
                  <span className="mission-subtitle">{mission.subtitle}</span>
                  <span className="mission-meta">
                    {mission.standards.join(" · ")} · {mission.challengeCount} challenges
                  </span>
                </span>
                <span className={`mission-status ${missionProgress.status}`}>
                  {statusLabel(missionProgress.status)}
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="card">
          <div className="section-title">What is planned</div>
          <p>{district.mission}</p>
          <p className="muted small">
            Phase {district.phase} will add visual models, strategy choices, and
            effort rewards for this district.
          </p>
        </div>
      )}
    </section>
  );
}
