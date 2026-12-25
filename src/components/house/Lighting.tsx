"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { AmbientLight, DirectionalLight, PointLight } from "three";
import type { Condition } from "@/lib/weather-types";
import { HOUSE, ROOMS } from "./layout";
import { LOOKS, ROOM_LIGHT, TARGETS, WEATHER_LIGHT, airing, glowMaterial, paneMaterial } from "./looks";
import { useReducedMotion } from "./useReducedMotion";
import { useTimeOfDay } from "./useTimeOfDay";

// Per second: most of a change between phases happens in the first second.
const FADE_RATE = 3;
// While the API wakes: seconds between one room's light coming on and the next.
const ROOM_BY_ROOM = 1.2;

/**
 * Sun or moon, the general light, and a warm light in every room, following the time of day and the weather.
 * While `waking`, the lights come on room by room and the windows open, then everything settles back.
 */
export function Lighting({ condition, waking }: { condition: Condition; waking: boolean }) {
  const phase = useTimeOfDay();
  const instant = useReducedMotion();
  const ambient = useRef<AmbientLight>(null);
  const sun = useRef<DirectionalLight>(null);
  const roomLights = useRef<(PointLight | null)[]>([]);
  const glow = useRef<number | null>(null);
  const awakeFor = useRef(0);

  useFrame((_, delta) => {
    const look = LOOKS[phase];
    const target = TARGETS[phase];
    const weather = WEATHER_LIGHT[condition];
    awakeFor.current = waking ? awakeFor.current + delta : 0;
    // The first frame, and anyone who asks for less motion, jump straight to the phase.
    const t = instant || glow.current === null ? 1 : 1 - Math.exp(-FADE_RATE * delta);
    const toward = (from: number, to: number) => from + (to - from) * t;

    if (ambient.current) {
      ambient.current.color.lerp(target.ambient, t);
      ambient.current.intensity = toward(ambient.current.intensity, look.ambient.intensity * weather.ambient);
    }
    if (sun.current) {
      sun.current.color.lerp(target.sun, t);
      sun.current.intensity = toward(sun.current.intensity, look.sun.intensity * weather.sun);
      sun.current.position.lerp(target.sunFrom, t);
    }

    paneMaterial.color.lerp(target.pane, t);
    paneMaterial.emissive.lerp(target.pane, t);

    airing.open = toward(airing.open, waking ? 1 : 0);

    const base = Math.max(look.glow, weather.glow);
    glow.current = toward(glow.current ?? base, waking ? 1 : base);
    glowMaterial.emissiveIntensity = glow.current * 1.5;
    roomLights.current.forEach((light, i) => {
      if (!light) return;
      const on = awakeFor.current > i * ROOM_BY_ROOM ? 1 : base;
      light.intensity = toward(light.intensity, on * ROOM_LIGHT.intensity);
    });
  });

  return (
    <>
      <ambientLight ref={ambient} />
      <directionalLight ref={sun} />
      {Object.entries(ROOMS).map(([name, room], i) => (
        <pointLight
          key={name}
          ref={(light) => {
            roomLights.current[i] = light;
          }}
          position={[room.x, HOUSE.wallHeight - 0.1, room.z]}
          color={ROOM_LIGHT.color}
          intensity={0}
          distance={ROOM_LIGHT.distance}
          decay={2}
        />
      ))}
    </>
  );
}
