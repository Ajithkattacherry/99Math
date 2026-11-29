import WebWarehouseActivity from "../activities/WebWarehouseActivity";
import { getMission } from "../data/missions";
import type { View } from "../lib/navigation";
import type { ProgressState } from "../lib/progress";

interface ActivityScreenProps {
  missionId: string;
  progress: ProgressState;
  onProgressUpdate: (updater: (progress: ProgressState) => ProgressState) => void;
  onNavigate: (view: View) => void;
}

export default function ActivityScreen({
  missionId,
  progress,
  onProgressUpdate,
  onNavigate,
}: ActivityScreenProps) {
  const mission = getMission(missionId);

  if (!mission) {
    return (
      <section className="activity-page">
        <button type="button" className="link-button" onClick={() => onNavigate({ name: "city" })}>
          ← City map
        </button>
        <div className="card">
          <h1>Mission not found</h1>
          <p className="muted">That mission may have moved. Head back to the city map.</p>
        </div>
      </section>
    );
  }

  if (mission.status === "coming-soon") {
    return (
      <section className="activity-page">
        <button
          type="button"
          className="link-button"
          onClick={() => onNavigate({ name: "district", districtId: mission.districtId })}
        >
          ← Back to district
        </button>
        <div className="card">
          <h1>Coming soon</h1>
          <p>{mission.intro}</p>
          <p className="muted small">Objective: {mission.objective}</p>
        </div>
      </section>
    );
  }

  return (
    <WebWarehouseActivity
      key={mission.id}
      mission={mission}
      progress={progress}
      onProgressUpdate={onProgressUpdate}
      onExit={() => onNavigate({ name: "district", districtId: mission.districtId })}
    />
  );
}
