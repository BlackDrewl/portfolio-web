"use client";

import { useEffect, useState } from "react";
import { API_URL, api, type Cup, type FridgeNote } from "@/lib/api";

// Awake already? Then it answers well inside this, and nobody sees a wake-up.
const NOTICEABLE = 1200;

/**
 * "none": there is no API to talk to. "calling": asked, no answer yet. "waking": it was asleep and is starting.
 * "gone": it didn't answer at all.
 */
export type BackendStatus = "none" | "calling" | "waking" | "awake" | "gone";

/** Wakes the free-tier API as the house loads, then brings the names for the fridge and the cups. */
export function useBackend() {
  const [status, setStatus] = useState<BackendStatus>(API_URL ? "calling" : "none");
  const [coffeeOpen, setCoffeeOpen] = useState(false);
  const [notes, setNotes] = useState<FridgeNote[]>([]);
  const [cups, setCups] = useState<Cup[]>([]);

  useEffect(() => {
    if (!API_URL) return;
    let left = false;
    const slow = setTimeout(() => setStatus("waking"), NOTICEABLE);

    api
      .wake()
      .then(async ({ coffee }) => {
        if (left) return;
        clearTimeout(slow);
        setStatus("awake");
        setCoffeeOpen(coffee);
        // Decoration: if either list fails, the fridge or tray is simply bare.
        const [notes, cups] = await Promise.all([api.notes().catch(() => []), api.cups().catch(() => [])]);
        if (left) return;
        setNotes(notes);
        setCups(cups);
      })
      .catch(() => {
        if (left) return;
        clearTimeout(slow);
        setStatus("gone");
      });

    return () => {
      left = true;
      clearTimeout(slow);
    };
  }, []);

  return { status, coffeeOpen, notes, cups };
}
