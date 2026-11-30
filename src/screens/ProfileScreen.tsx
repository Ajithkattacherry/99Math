import { useState } from "react";
import SuitModel from "../components/SuitModel";
import type { ProgressState } from "../lib/progress";
import { updateProfile } from "../lib/progress";
import { GADGETS, SUITS } from "../lib/rewards";
import { nextSuit, suitStatus } from "../lib/suits";

interface ProfileScreenProps {
  progress: ProgressState;
  onProgressUpdate: (updater: (progress: ProgressState) => ProgressState) => void;
  onBack: () => void;
}

export default function ProfileScreen({
  progress,
  onProgressUpdate,
  onBack,
}: ProfileScreenProps) {
  const [nickname, setNickname] = useState(progress.profile.nickname);
  const [saved, setSaved] = useState(false);
  const currentSuit =
    SUITS.find((suit) => suit.id === progress.profile.suit) ?? SUITS[0];
  const nextSuitInfo = nextSuit(progress);

  function saveNickname() {
    onProgressUpdate((current) => updateProfile(current, { nickname }));
    setSaved(true);
  }

  return (
    <section className="activity-page">
      <button type="button" className="link-button" onClick={onBack}>
        ← Back
      </button>

      <div className="page-heading">
        <h1>Hero profile</h1>
        <p className="muted">Your hero name and suit are saved with your progress.</p>
      </div>

      <div className="card profile-hero-card">
        <SuitModel suit={currentSuit} size="large" />
        <div>
          <h2>{progress.profile.nickname || "Your hero"}</h2>
          <p className="muted">{currentSuit.name}</p>
          <p className="muted small">{progress.webPoints} web points</p>
          {nextSuitInfo ? (
            <p className="muted small">
              Next suit: <strong>{nextSuitInfo.suit.name}</strong> —{" "}
              {nextSuitInfo.status.label}.
            </p>
          ) : (
            <p className="muted small">All suits unlocked. Amazing work!</p>
          )}
        </div>
      </div>

      <div className="card">
        <div className="section-title">Hero name</div>
        <p className="muted small">
          Add a name to personalize greetings and story problems. This is optional.
        </p>
        <div className="profile-form">
          <input
            className="input text-input"
            value={nickname}
            maxLength={20}
            placeholder="Enter a hero name"
            onChange={(event) => {
              setNickname(event.target.value);
              setSaved(false);
            }}
            aria-label="Hero nickname"
          />
          <button
            type="button"
            className="button"
            onClick={saveNickname}
            disabled={nickname.trim() === progress.profile.nickname}
          >
            Save name
          </button>
        </div>
        {saved ? <p className="muted small">Saved!</p> : null}
      </div>

      <div className="card">
        <div className="section-title">Choose a suit</div>
        <p className="muted small">
          Suits unlock by finishing districts. Flat art for now — a 3D viewer is
          planned after Phase 3.
        </p>
        <div className="suit-grid">
          {SUITS.map((suit) => {
            const status = suitStatus(suit, progress);
            const selected = progress.profile.suit === suit.id;
            return (
              <button
                key={suit.id}
                type="button"
                className={`suit-card ${selected ? "selected" : ""} ${
                  status.unlocked ? "" : "locked"
                }`}
                disabled={!status.unlocked}
                onClick={() =>
                  onProgressUpdate((current) =>
                    updateProfile(current, { suit: suit.id }),
                  )
                }
              >
                <SuitModel suit={suit} locked={!status.unlocked} size="small" />
                <span className="suit-card-copy">
                  <strong>{suit.name}</strong>
                  <small>
                    {status.unlocked
                      ? suit.description
                      : `${status.label} · ${status.detail}`}
                  </small>
                  {!status.unlocked && status.progress > 0 ? (
                    <span className="suit-progress" aria-hidden="true">
                      <span
                        style={{ width: `${Math.round(status.progress * 100)}%` }}
                      />
                    </span>
                  ) : null}
                </span>
                {selected ? <span className="chip success">Wearing</span> : null}
                {!status.unlocked ? <span className="chip neutral">🔒</span> : null}
              </button>
            );
          })}
        </div>
      </div>

      <div className="card">
        <div className="section-title">Gadgets</div>
        <p className="muted small">Gadgets unlock with web points.</p>
        <div className="gadget-grid">
          {GADGETS.map((gadget) => {
            const unlocked = progress.webPoints >= gadget.unlockAt;
            return (
              <div
                className={`gadget-card ${unlocked ? "" : "locked"}`}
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
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
