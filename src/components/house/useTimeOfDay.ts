"use client";

import { useSyncExternalStore } from "react";

export const PHASES = ["dawn", "day", "dusk", "night"] as const;
export type Phase = (typeof PHASES)[number];

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-time"] });
  return () => observer.disconnect();
}

function read(): Phase {
  const value = document.documentElement.dataset.time;
  return PHASES.find((phase) => phase === value) ?? "day";
}

/**
 * The phase the page is showing, read from `data-time` on <html> (set from Lagos time or ?time=).
 * Watching the attribute keeps the house in step with the sky, the Time picker and the minute re-check.
 */
export function useTimeOfDay(): Phase {
  return useSyncExternalStore(subscribe, read, () => "day");
}
