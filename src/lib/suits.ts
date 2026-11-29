/**
 * Suit unlock rules.
 *
 * Suits are earned by finishing districts, finishing the whole city, or
 * completing a future Saturday challenge. Web points do not unlock suits.
 */

import type { DistrictId } from "../data/districts";
import { DISTRICTS } from "../data/districts";
import { missionsForDistrict } from "../data/missions";
import type { ProgressState } from "./progress";
import { getMissionProgress } from "./progress";
import type { Suit } from "./rewards";
import { SUITS } from "./rewards";

export interface DistrictCompletion {
  districtId: DistrictId;
  completed: number;
  total: number;
  complete: boolean;
}

export interface SuitStatus {
  unlocked: boolean;
  /** Short requirement, such as "Finish Web Warehouse". */
  label: string;
  /** Progress detail, such as "3 of 8 missions complete". */
  detail: string;
  /** 0 to 1 for a progress bar. */
  progress: number;
}

export function districtCompletion(
  progress: ProgressState,
  districtId: DistrictId,
): DistrictCompletion {
  const missions = missionsForDistrict(districtId);
  const completed = missions.filter(
    (mission) => getMissionProgress(progress, mission.id).status === "completed",
  ).length;
  return {
    districtId,
    completed,
    total: missions.length,
    complete: missions.length > 0 && completed === missions.length,
  };
}

export function suitStatus(suit: Suit, progress: ProgressState): SuitStatus {
  switch (suit.unlock.type) {
    case "starting":
      return {
        unlocked: true,
        label: "Starting suit",
        detail: "Ready to wear",
        progress: 1,
      };

    case "district": {
      const districtId = suit.unlock.districtId;
      const completion = districtCompletion(progress, districtId);
      const district = DISTRICTS.find((item) => item.id === districtId);
      const name = district?.name ?? "this district";
      return {
        unlocked: completion.complete,
        label: `Finish ${name}`,
        detail:
          completion.total === 0
            ? "Coming in a later phase"
            : `${completion.completed} of ${completion.total} missions complete`,
        progress: completion.total === 0 ? 0 : completion.completed / completion.total,
      };
    }

    case "all-districts": {
      const completions = DISTRICTS.map((district) =>
        districtCompletion(progress, district.id),
      );
      const complete = completions.filter((item) => item.complete).length;
      return {
        unlocked: complete === completions.length,
        label: "Finish every district",
        detail: `${complete} of ${completions.length} districts complete`,
        progress: completions.length === 0 ? 0 : complete / completions.length,
      };
    }

    case "weekly":
      return {
        unlocked: progress.weeklyChallengeCompletions > 0,
        label: "Complete a Saturday challenge",
        detail:
          progress.weeklyChallengeCompletions > 0
            ? "Weekly challenge complete"
            : "Saturday challenges arrive later",
        progress: progress.weeklyChallengeCompletions > 0 ? 1 : 0,
      };
  }
}

export function nextSuit(
  progress: ProgressState,
): { suit: Suit; status: SuitStatus } | undefined {
  for (const suit of SUITS) {
    const status = suitStatus(suit, progress);
    if (!status.unlocked) {
      return { suit, status };
    }
  }
  return undefined;
}

export function unlockedSuitCount(progress: ProgressState): number {
  return SUITS.filter((suit) => suitStatus(suit, progress).unlocked).length;
}
