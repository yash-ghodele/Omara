"use client";

import {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
} from "react";
import { getStoredConsent, setAnalyticsConsent } from "@/lib/analytics";

type ConsentState = "granted" | "declined" | null;

interface ConsentContextValue {
  consent: ConsentState;
  loaded: boolean;
  accept: () => void;
  decline: () => void;
}

const ConsentContext = createContext<ConsentContextValue>({
  consent: null,
  loaded: false,
  accept: () => {},
  decline: () => {},
});

const listeners = new Set<() => void>();

function subscribe(callback: () => void): () => void {
  listeners.add(callback);
  const onStorage = (event: StorageEvent) => {
    if (event.key === "omara_analytics_consent") callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const consent = useSyncExternalStore<ConsentState>(
    subscribe,
    () => getStoredConsent(),
    () => null
  );
  const loaded = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );

  const accept = useCallback(() => {
    setAnalyticsConsent("granted");
    emitChange();
  }, []);

  const decline = useCallback(() => {
    setAnalyticsConsent("declined");
    emitChange();
  }, []);

  return (
    <ConsentContext.Provider value={{ consent, loaded, accept, decline }}>
      {children}
    </ConsentContext.Provider>
  );
}

export function useConsent() {
  return useContext(ConsentContext);
}
