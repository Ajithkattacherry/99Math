import { lazy, Suspense, useEffect, useState } from "react";
import CityMapScreen from "./screens/CityMapScreen";
import DistrictScreen from "./screens/DistrictScreen";
import ProfileScreen from "./screens/ProfileScreen";
import ProgressScreen from "./screens/ProgressScreen";
import type { View } from "./lib/navigation";
import type { ProgressState } from "./lib/progress";
import { loadProgress, resetProgress, saveProgress } from "./lib/progress";
import { useCloudProgress } from "./lib/useCloudProgress";

const ActivityScreen = lazy(() => import("./screens/ActivityScreen"));

export default function App() {
  const [view, setView] = useState<View>({ name: "city" });
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());
  const cloudSync = useCloudProgress(progress, setProgress);

  useEffect(() => {
    saveProgress(progress, cloudSync.userId ?? undefined);
  }, [cloudSync.userId, progress]);

  const updateProgress = (updater: (current: ProgressState) => ProgressState) => {
    setProgress(updater);
  };

  const navigate = (next: View) => {
    setView(next);
    window.scrollTo({ top: 0 });
  };

  const handleReset = () => {
    if (
      window.confirm(
        cloudSync.email
          ? "Reset this family account's progress, web points, and hero profile? Other devices will clear their saved progress the next time they sync."
          : "Reset all local progress, web points, and the hero profile on this device?",
      )
    ) {
      setProgress(resetProgress(progress, Boolean(cloudSync.email)));
      setView({ name: "city" });
    }
  };

  const navButtonClass = (active: boolean) =>
    `nav-button${active ? " nav-button-active" : ""}`;

  const cityActive =
    view.name === "city" || view.name === "district" || view.name === "mission";
  const progressActive = view.name === "progress" || view.name === "profile";

  return (
    <div className="app-shell">
      <header className="app-header">
        <button type="button" className="brand" onClick={() => navigate({ name: "city" })}>
          <span className="brand-mark" aria-hidden="true">
            SM
          </span>
          <span className="brand-copy">
            <span className="brand-name">Spider-Man Math Quest</span>
            <span className="brand-tag">3rd Grade · Spider-Man City</span>
          </span>
        </button>

        <nav className="app-nav" aria-label="Main navigation">
          <button
            type="button"
            className={navButtonClass(cityActive)}
            onClick={() => navigate({ name: "city" })}
          >
            City map
          </button>
          <button
            type="button"
            className={navButtonClass(progressActive)}
            onClick={() => navigate({ name: "progress" })}
          >
            Progress
          </button>
          <button
            type="button"
            className={navButtonClass(view.name === "profile")}
            onClick={() => navigate({ name: "profile" })}
          >
            Hero
          </button>
        </nav>

        <span className="header-points" aria-label={`${progress.webPoints} web points`}>
          ⭐ {progress.webPoints}
        </span>
      </header>

      <main className="app-main">
        {view.name === "city" && (
          <CityMapScreen progress={progress} onNavigate={navigate} />
        )}

        {view.name === "district" && (
          <DistrictScreen
            districtId={view.districtId}
            progress={progress}
            onNavigate={navigate}
          />
        )}

        {view.name === "mission" && (
          <Suspense fallback={<div className="card" role="status">Loading mission…</div>}>
            <ActivityScreen
              missionId={view.missionId}
              progress={progress}
              onProgressUpdate={updateProgress}
              onNavigate={navigate}
            />
          </Suspense>
        )}

        {view.name === "progress" && (
          <ProgressScreen
            progress={progress}
            onReset={handleReset}
            onNavigate={navigate}
            cloudSync={cloudSync}
          />
        )}

        {view.name === "profile" && (
          <ProfileScreen
            progress={progress}
            onProgressUpdate={updateProgress}
            onBack={() => navigate({ name: "city" })}
          />
        )}
      </main>
    </div>
  );
}
