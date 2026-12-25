"use client";

import { createContext, useContext } from "react";
import type { Cup, FridgeNote } from "@/lib/api";
import type { ThingId } from "./things";

type HouseState = {
  /** Which things do something right now; the fridge and cup need the API. */
  open: ReadonlySet<ThingId>;
  select: (thing: ThingId) => void;
  /** Shows a thing's label next to the mouse, or hides it with null. */
  point: (at: { label: string; x: number; y: number } | null) => void;
  notes: FridgeNote[];
  cups: Cup[];
  /** True once the visitor's letter is on its way. */
  letterSent: boolean;
};

export const HouseContext = createContext<HouseState | null>(null);

export function useHouse(): HouseState {
  const state = useContext(HouseContext);
  if (!state) throw new Error("useHouse needs a HouseContext above it");
  return state;
}
