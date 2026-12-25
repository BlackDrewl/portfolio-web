"use client";

import { useLayoutEffect } from "react";
import { useSearchParams } from "next/navigation";
import { applyTimeOfDay } from "@/lib/time-of-day";

/**
 * The inline script in layout.tsx sets the phase before first paint.
 * This component keeps it correct afterwards:
 * - re-applies it after React's dev-mode remount wipes attributes on <html>
 * - re-applies when ?time or ?place changes during client-side navigation
 * - re-checks every minute so the colours change if someone stays on the page past dusk
 */
export function TimeOfDay() {
  const params = useSearchParams();
  const preview = params.get("time");
  const place = params.get("place");

  useLayoutEffect(() => {
    applyTimeOfDay(preview, place);
    const id = setInterval(() => applyTimeOfDay(preview, place), 60_000);
    return () => clearInterval(id);
  }, [preview, place]);

  return null;
}
