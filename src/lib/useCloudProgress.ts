import { useCallback, useEffect, useRef, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import type { Session } from "@supabase/supabase-js";
import type { ProgressState } from "./progress";
import {
  activeProgressUser,
  createEmptyProgress,
  getLocalDeviceId,
  loadProgressForUser,
  mergeProgress,
  progressStatesEqual,
  saveProgress,
} from "./progress";
import { syncCloudProgress } from "./cloudProgress";
import { cloudSyncConfigured, supabase } from "./supabase";

export type CloudSyncStatus =
  | "local-only"
  | "checking"
  | "signed-out"
  | "syncing"
  | "synced"
  | "error";

export interface CloudProgressControls {
  configured: boolean;
  authReady: boolean;
  userId: string | null;
  email: string | null;
  status: CloudSyncStatus;
  message: string | null;
  messageIsError: boolean;
  sendSignInLink: (email: string) => Promise<boolean>;
  signOut: () => Promise<void>;
}

export function useCloudProgress(
  progress: ProgressState,
  setProgress: Dispatch<SetStateAction<ProgressState>>,
): CloudProgressControls {
  const [session, setSession] = useState<Session | null>(null);
  const [authReady, setAuthReady] = useState(!cloudSyncConfigured);
  const [status, setStatus] = useState<CloudSyncStatus>(
    cloudSyncConfigured ? "checking" : "local-only",
  );
  const [message, setMessage] = useState<string | null>(null);
  const [messageIsError, setMessageIsError] = useState(false);
  const [readyUserId, setReadyUserId] = useState<string | null>(null);
  const progressRef = useRef(progress);
  const sessionRef = useRef<Session | null>(null);
  const syncInFlight = useRef(false);
  const syncPending = useRef(false);
  progressRef.current = progress;
  sessionRef.current = session;

  const activateLocalAccount = useCallback((userId: string): ProgressState => {
    const storedUserId = activeProgressUser();
    if (!storedUserId || storedUserId === userId) {
      const current = progressRef.current;
      saveProgress(current, userId);
      return current;
    }

    const selected = loadProgressForUser(userId) ?? createEmptyProgress();
    progressRef.current = selected;
    saveProgress(selected, userId);
    setProgress(selected);
    return selected;
  }, [setProgress]);

  const runSyncRef = useRef<(userId: string) => Promise<void>>(async () => {});
  const runSync = useCallback(async (userId: string) => {
    if (!supabase || sessionRef.current?.user.id !== userId) {
      return;
    }
    if (syncInFlight.current) {
      syncPending.current = true;
      return;
    }

    syncPending.current = false;
    syncInFlight.current = true;
    setStatus("syncing");
    setMessage(null);
    setMessageIsError(false);
    try {
      const synced = await syncCloudProgress(
        userId,
        progressRef.current,
        getLocalDeviceId(),
      );
      if (sessionRef.current?.user.id !== userId) {
        return;
      }
      setProgress((current) => {
        const merged = mergeProgress(current, synced);
        return progressStatesEqual(current, merged) ? current : merged;
      });
      setStatus("synced");
    } catch (error) {
      if (sessionRef.current?.user.id === userId) {
        setStatus("error");
        setMessage(error instanceof Error ? error.message : "Progress could not sync.");
        setMessageIsError(true);
      }
    } finally {
      syncInFlight.current = false;
      if (syncPending.current) {
        syncPending.current = false;
        const activeUserId = sessionRef.current?.user.id;
        if (activeUserId) {
          window.setTimeout(() => void runSyncRef.current(activeUserId), 0);
        }
      }
    }
  }, [setProgress]);
  runSyncRef.current = runSync;

  useEffect(() => {
    if (!supabase) {
      setAuthReady(true);
      setStatus("local-only");
      return;
    }

    let active = true;
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!active) {
        return;
      }
      if (nextSession) {
        activateLocalAccount(nextSession.user.id);
      }
      sessionRef.current = nextSession;
      setSession(nextSession);
      setAuthReady(true);
      setReadyUserId(null);
      setStatus(nextSession ? "syncing" : "signed-out");
      setMessage(null);
      setMessageIsError(false);
    });

    void supabase.auth.getSession().then(({ data, error }) => {
      if (!active) {
        return;
      }
      if (error) {
        setStatus("error");
        setMessage(error.message);
        setMessageIsError(true);
      }
      if (data.session) {
        activateLocalAccount(data.session.user.id);
      }
      sessionRef.current = data.session;
      setSession(data.session);
      setAuthReady(true);
      setStatus(data.session ? "syncing" : "signed-out");
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [activateLocalAccount]);

  const userId = session?.user.id ?? null;

  useEffect(() => {
    if (!userId) {
      setReadyUserId(null);
      if (authReady && cloudSyncConfigured) {
        setStatus("signed-out");
      }
      return;
    }

    let active = true;
    setReadyUserId(null);
    void runSync(userId).finally(() => {
      if (active) {
        setReadyUserId(userId);
      }
    });
    return () => {
      active = false;
    };
  }, [authReady, runSync, userId]);

  useEffect(() => {
    if (!userId || readyUserId !== userId) {
      return;
    }
    setStatus("syncing");
    setMessage(null);
    const timeout = window.setTimeout(() => void runSync(userId), 700);
    return () => window.clearTimeout(timeout);
  }, [progress, readyUserId, runSync, userId]);

  useEffect(() => {
    if (!userId || readyUserId !== userId) {
      return;
    }
    const refresh = () => {
      if (document.visibilityState === "visible") {
        void runSync(userId);
      }
    };
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    const interval = window.setInterval(refresh, 30_000);
    return () => {
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
      window.clearInterval(interval);
    };
  }, [readyUserId, runSync, userId]);

  const sendSignInLink = useCallback(async (email: string): Promise<boolean> => {
    if (!supabase) {
      return false;
    }
    setMessage("Sending a sign-in link…");
    setMessageIsError(false);
    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: {
        emailRedirectTo: window.location.href.split("#")[0],
      },
    });
    if (error) {
      const isEmailRateLimit =
        error.code === "over_email_send_rate_limit"
        || error.message.toLowerCase().includes("email rate limit exceeded");
      setMessage(isEmailRateLimit
        ? "Email sending was rate-limited. Supabase’s built-in sender allows only two messages per hour. Configure custom SMTP in Supabase → Authentication → Emails → SMTP Settings. If SMTP is already enabled, check Authentication → Rate Limits and your provider quota. Deploying the app alone will not change these settings."
        : error.message);
      setMessageIsError(true);
      return false;
    }
    setMessage("Sign-in link sent. Open it on this device, then sign in on the other device too.");
    setMessageIsError(false);
    return true;
  }, []);

  const signOut = useCallback(async () => {
    if (!supabase) {
      return;
    }
    const { error } = await supabase.auth.signOut();
    if (error) {
      setMessage(error.message);
      setMessageIsError(true);
      setStatus("error");
    } else {
      setMessage("Signed out. This browser keeps its saved progress and stops syncing.");
      setMessageIsError(false);
    }
  }, []);

  return {
    configured: cloudSyncConfigured,
    authReady,
    userId,
    email: session?.user.email ?? null,
    status,
    message,
    messageIsError,
    sendSignInLink,
    signOut,
  };
}
