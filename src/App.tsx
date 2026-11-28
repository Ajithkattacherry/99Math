import { useEffect, useState } from "react";
import type { ActivityProgress, ProgressState } from "./lib/progress";
import { loadProgress, resetProgress, saveProgress, updateProgress } from "./lib/progress";
import type { View } from "./lib/navigation";
import HomeScreen from "./screens/HomeScreen";
import CurriculumScreen from "./screens/CurriculumScreen";
import ProgressScreen from "./screens/ProgressScreen";
import ActivityScreen from "./screens/ActivityScreen";

export default function App() {
  const [view, setView] = useState<View>({ name: "home" });
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const updateActivityProgress = (
    activityId: string,
    updater: (progress: ActivityProgress) => ActivityProgress,
  ) => {
    setProgress((previous) => updateProgress(previous, activityId, updater));
  };

  const handleReset = () => {
    if (window.confirm("Reset all local math progress?")) {
      setProgress(resetProgress());
    }
  };

  const navigate = (next: View) => {
    setView(next);
    window.scrollTo({ top: 0 });
  };

  const navButtonClass = (name: View["name"]) =>
    `nav-button${view.name === name ? " nav-button-active" : ""}`;

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            M
          </div>
          <div>
            <div className="brand-name">Eythen&apos;s Math Quest</div>
            <div className="brand-tag">California math adventure</div>
          </div>
        </div>
        <nav className="app-nav" aria-label="Main navigation">
          <button type="button" className={navButtonClass("home")} onClick={() => navigate({ name: "home" })}>
            Home
          </button>
          <button
            type="button"
            className={navButtonClass("curriculum")}
            onClick={() => navigate({ name: "curriculum" })}
          >
            Curriculum
          </button>
          <button
            type="button"
            className={navButtonClass("progress")}
            onClick={() => navigate({ name: "progress" })}
          >
            Progress
          </button>
        </nav>
      </header>

      {view.name === "home" && <HomeScreen progress={progress} onNavigate={navigate} />}

      {view.name === "curriculum" && <CurriculumScreen onNavigate={navigate} />}

      {view.name === "progress" && <ProgressScreen progress={progress} onReset={handleReset} />}

      {view.name === "activity" && (
        <ActivityScreen
          topicId={view.topicId}
          progress={progress}
          onProgressUpdate={updateActivityProgress}
          onExit={() => navigate({ name: "curriculum" })}
        />
      )}
    </div>
  );
}
