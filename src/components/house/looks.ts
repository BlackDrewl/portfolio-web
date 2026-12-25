import { Color, MeshStandardMaterial, Vector3 } from "three";
import { HOUSE } from "./layout";
import type { Condition } from "@/lib/weather-types";
import type { Phase } from "./useTimeOfDay";

type Look = {
  ambient: { color: string; intensity: number };
  /** The sun by day, the moon at night. Position is the direction it shines from. */
  sun: { color: string; intensity: number; position: [number, number, number] };
  /** What the window glass shows: roughly the sky's colour for the phase (see --sky-a in globals.css). */
  pane: string;
  /** How far the room lights are on, 0 to 1. */
  glow: number;
};

export const LOOKS: Record<Phase, Look> = {
  dawn: {
    ambient: { color: "#ffe4e1", intensity: 0.6 },
    sun: { color: "#ffb48c", intensity: 1.1, position: [-5, 2.5, 5] },
    pane: "#e8b4cc",
    glow: 0.35,
  },
  day: {
    ambient: { color: "#ffffff", intensity: 0.9 },
    sun: { color: "#ffffff", intensity: 1.6, position: [3, 6, 5] },
    pane: "#a9d8f5",
    glow: 0,
  },
  dusk: {
    ambient: { color: "#e6c4d6", intensity: 0.45 },
    sun: { color: "#ff9a5c", intensity: 0.9, position: [5, 2, 5] },
    pane: "#6e3f80",
    glow: 0.75,
  },
  night: {
    ambient: { color: "#8490c4", intensity: 0.3 },
    sun: { color: "#a4b6ff", intensity: 0.35, position: [-3, 6, 4] },
    pane: "#1b2250",
    glow: 1,
  },
};

/**
 * What the weather does to the time of day: how much of the sun and general light gets through,
 * and how far the lamps come on because it is gloomy.
 */
export const WEATHER_LIGHT: Record<Condition, { sun: number; ambient: number; glow: number }> = {
  clear: { sun: 1, ambient: 1, glow: 0 },
  cloudy: { sun: 0.6, ambient: 0.9, glow: 0 },
  rain: { sun: 0.35, ambient: 0.8, glow: 0.35 },
  storm: { sun: 0.2, ambient: 0.65, glow: 0.6 },
  snow: { sun: 0.5, ambient: 0.95, glow: 0.25 },
};

/** How far the windows are open, 0 to 1. A plain object that every window reads each frame, like the shared materials below. */
export const airing = { open: 0 };

/** The same looks as three.js objects, built once so the fade doesn't allocate every frame. */
export const TARGETS = Object.fromEntries(
  Object.entries(LOOKS).map(([phase, look]) => [
    phase,
    {
      ambient: new Color(look.ambient.color),
      sun: new Color(look.sun.color),
      sunFrom: new Vector3(...look.sun.position),
      pane: new Color(look.pane),
    },
  ]),
) as Record<Phase, { ambient: Color; sun: Color; sunFrom: Vector3; pane: Color }>;

export const ROOM_LIGHT = { color: "#ffc46b", intensity: 2.5, distance: 2.6 };

// Shared so every window and lamp changes together; the Lighting component fades them each frame.
// The glass lights itself a little, so it reads as sky rather than a painted shape on a shaded wall.
export const paneMaterial = new MeshStandardMaterial({ roughness: 0.3, emissiveIntensity: 0.6 });
export const glowMaterial = new MeshStandardMaterial({
  color: HOUSE.colours.lampshade,
  emissive: ROOM_LIGHT.color,
  emissiveIntensity: 0,
  roughness: 0.6,
});
