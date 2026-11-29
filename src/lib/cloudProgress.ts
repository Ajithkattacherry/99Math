import { createEmptyProgress, mergeProgress, normalizeProgressState } from "./progress";
import type { ProgressState } from "./progress";
import { supabase } from "./supabase";

interface DeviceSnapshot {
  device_id: string;
  progress: unknown;
}

interface ResetMarker {
  reset_at: string;
}

function timestamp(value: string | null | undefined): number {
  if (!value) {
    return 0;
  }
  const parsed = Date.parse(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

/**
 * Each browser keeps its own cumulative snapshot. Device counters and unique
 * reward IDs make combining snapshots commutative and safe to retry.
 */
export async function syncCloudProgress(
  userId: string,
  localProgress: ProgressState,
  deviceId: string,
): Promise<ProgressState> {
  if (!supabase) {
    throw new Error("Cloud sync is not configured.");
  }

  const [resetResult, snapshotsResult] = await Promise.all([
    supabase
      .from("player_progress_resets")
      .select("reset_at")
      .eq("user_id", userId)
      .maybeSingle(),
    supabase
      .from("player_progress_devices")
      .select("device_id, progress")
      .eq("user_id", userId),
  ]);
  if (resetResult.error) {
    throw resetResult.error;
  }
  if (snapshotsResult.error) {
    throw snapshotsResult.error;
  }

  const resetMarker = resetResult.data as ResetMarker | null;
  const serverResetAt = timestamp(resetMarker?.reset_at);
  const snapshots = (snapshotsResult.data ?? []) as DeviceSnapshot[];
  const remoteProgress = snapshots.map((snapshot) =>
    normalizeProgressState(snapshot.progress, snapshot.device_id),
  );
  const local = normalizeProgressState(localProgress, deviceId);
  const resetAt = Math.max(
    serverResetAt,
    local.resetAt,
    ...remoteProgress.map((item) => item.resetAt),
  );

  const currentGeneration = [
    ...remoteProgress.filter((item) => item.resetAt === resetAt),
    ...(local.resetAt === resetAt ? [local] : []),
  ];
  let merged = currentGeneration.length > 0
    ? currentGeneration.slice(1).reduce(mergeProgress, currentGeneration[0])
    : { ...createEmptyProgress(), resetAt };

  // A new reset invalidates old browser snapshots, including ones that reconnect
  // after being offline. Persist the marker before deleting those snapshots.
  if (resetAt > serverResetAt) {
    const { error: markerError } = await supabase
      .from("player_progress_resets")
      .upsert(
        { user_id: userId, reset_at: new Date(resetAt).toISOString() },
        { onConflict: "user_id" },
      );
    if (markerError) {
      throw markerError;
    }
    const { error: deleteError } = await supabase
      .from("player_progress_devices")
      .delete()
      .eq("user_id", userId);
    if (deleteError) {
      throw deleteError;
    }
  }

  merged = { ...merged, resetAt };
  const { error: saveError } = await supabase
    .from("player_progress_devices")
    .upsert(
      {
        user_id: userId,
        device_id: deviceId,
        progress: merged,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id,device_id" },
    );
  if (saveError) {
    throw saveError;
  }

  return merged;
}
