import { useState } from "react";
import type { FormEvent } from "react";
import type { CloudSyncStatus } from "../lib/useCloudProgress";

interface CloudSyncPanelProps {
  configured: boolean;
  authReady: boolean;
  email: string | null;
  status: CloudSyncStatus;
  message: string | null;
  messageIsError: boolean;
  onSendSignInLink: (email: string) => Promise<boolean>;
  onSignOut: () => Promise<void>;
}

function syncLabel(status: CloudSyncStatus): string {
  switch (status) {
    case "checking":
      return "Checking sign-in…";
    case "signed-out":
      return "Not connected";
    case "syncing":
      return "Syncing progress…";
    case "synced":
      return "Progress synced";
    case "error":
      return "Sync needs attention";
    case "local-only":
      return "Saved on this device";
  }
}

export default function CloudSyncPanel({
  configured,
  authReady,
  email,
  status,
  message,
  messageIsError,
  onSendSignInLink,
  onSignOut,
}: CloudSyncPanelProps) {
  const [parentEmail, setParentEmail] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    await onSendSignInLink(parentEmail);
    setBusy(false);
  }

  return (
    <section className="card sync-card" aria-labelledby="sync-heading">
      <div className="sync-heading-row">
        <div>
          <div className="section-title" id="sync-heading">Progress across devices</div>
          <p className="muted small">
            When signed in, new practice progress syncs automatically. This status
            shows when the latest changes have reached the cloud.
          </p>
        </div>
        <span className={`chip ${status === "synced" ? "success" : "neutral"}`}>
          {syncLabel(status)}
        </span>
      </div>

      {!configured ? (
        <p className="sync-message" role="status">
          Cloud sync is not configured yet. Progress is saved in this browser only.
        </p>
      ) : !authReady ? (
        <p className="sync-message" role="status">Checking your sign-in…</p>
      ) : email ? (
        <div className="sync-account-row">
          <p className="sync-message" role="status">
            Signed in as <strong>{email}</strong>. Use this same email on the other device.
          </p>
          <button
            type="button"
            className="button button-secondary"
            disabled={busy}
            onClick={() => {
              setBusy(true);
              void onSignOut().finally(() => setBusy(false));
            }}
          >
            Sign out
          </button>
        </div>
      ) : (
        <form className="sync-form" onSubmit={(event) => void submit(event)}>
          <label className="sync-email-label" htmlFor="parent-sync-email">
            Parent or guardian email
          </label>
          <div className="sync-form-row">
            <input
              id="parent-sync-email"
              className="input text-input"
              type="email"
              autoComplete="email"
              value={parentEmail}
              onChange={(event) => setParentEmail(event.target.value)}
              placeholder="you@example.com"
              required
            />
            <button type="submit" className="button" disabled={busy || !parentEmail.trim()}>
              {busy ? "Sending…" : "Email me a sign-in link"}
            </button>
          </div>
          <p className="muted small">
            The learner does not need an email or password. The parent uses the
            email link to connect the family account.
          </p>
        </form>
      )}

      {message ? (
        <p className={`sync-message ${messageIsError ? "error-text" : ""}`} role="status" aria-live="polite">
          {message}
        </p>
      ) : null}
    </section>
  );
}
