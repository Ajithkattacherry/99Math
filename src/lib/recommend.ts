import type { Mission } from "../data/missions";
import { builtMissions } from "../data/missions";
import type { ProgressState } from "./progress";
import { getMissionProgress } from "./progress";

/**
 * Transparent, non-locking recommendation. It prefers a mission already in
 * progress, then the next unstarted mission in district order. It never hides
 * or locks curriculum content.
 */
export function recommendNextMission(progress: ProgressState): Mission | undefined {
  const missions = builtMissions();
  const inProgress = missions.find(
    (mission) => getMissionProgress(progress, mission.id).status === "in-progress",
  );
  if (inProgress) {
    return inProgress;
  }
  const notStarted = missions.find(
    (mission) => getMissionProgress(progress, mission.id).status === "not-started",
  );
  return notStarted ?? missions[0];
}

export function lastPlayedMission(progress: ProgressState): Mission | undefined {
  return builtMissions()
    .map((mission) => ({
      mission,
      state: getMissionProgress(progress, mission.id),
    }))
    .filter((entry) => entry.state.lastPlayedAt !== null)
    .sort((a, b) => (b.state.lastPlayedAt ?? 0) - (a.state.lastPlayedAt ?? 0))[0]?.mission;
}
