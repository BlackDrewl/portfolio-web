"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { AmbientLight, DirectionalLight, PointLight } from "three";
import { Cylinder } from "./Block";
import { HOUSE, ROOMS } from "./layout";
import { LOOKS, ROOM_LIGHT, TARGETS, glowMaterial, paneMaterial } from "./looks";
import { useReducedMotion } from "./useReducedMotion";
import { useTimeOfDay } from "./useTimeOfDay";

// Per second: most of a change between phases happens in the first second.
const FADE_RATE = 3;
// How far each ceiling light hangs below its ceiling.
const HANG = 0.3;

/** Sun or moon, the general light, and a ceiling light in every room, all following the time of day. */
export function Lighting() {
  const phase = useTimeOfDay();
  const instant = useReducedMotion();
  const ambient = useRef<AmbientLight>(null);
  const sun = useRef<DirectionalLight>(null);
  const roomLights = useRef<(PointLight | null)[]>([]);
  const glow = useRef<number | null>(null);

  useFrame((_, delta) => {
    const look = LOOKS[phase];
    const target = TARGETS[phase];
    // The first frame, and anyone who asks for less motion, jump straight to the phase.
    const t = instant || glow.current === null ? 1 : 1 - Math.exp(-FADE_RATE * delta);
    const toward = (from: number, to: number) => from + (to - from) * t;

    if (ambient.current) {
      ambient.current.color.lerp(target.ambient, t);
      ambient.current.intensity = toward(ambient.current.intensity, look.ambient.intensity);
    }
    if (sun.current) {
      sun.current.color.lerp(target.sun, t);
      sun.current.intensity = toward(sun.current.intensity, look.sun.intensity);
      sun.current.position.lerp(target.sunFrom, t);
    }

    paneMaterial.color.lerp(target.pane, t);
    paneMaterial.emissive.lerp(target.pane, t);

    glow.current = toward(glow.current ?? look.glow, look.glow);
    glowMaterial.emissiveIntensity = glow.current * 1.5;
    for (const light of roomLights.current) {
      if (light) light.intensity = glow.current * ROOM_LIGHT.intensity;
    }
  });

  return (
    <>
      <ambientLight ref={ambient} />
      <directionalLight ref={sun} />
      {Object.entries(ROOMS).map(([name, room], i) => (
        <group key={name} position={[room.x, room.floor + HOUSE.storey, room.z]}>
          <Cylinder radius={0.008} height={HANG} position={[0, -HANG / 2, 0]} color={HOUSE.colours.dark} />
          <mesh position={[0, -HANG, 0]} material={glowMaterial}>
            <cylinderGeometry args={[0.04, 0.1, 0.08, 20]} />
          </mesh>
          <pointLight
            ref={(light) => {
              roomLights.current[i] = light;
            }}
            position={[0, -HANG - 0.1, 0]}
            color={ROOM_LIGHT.color}
            intensity={0}
            distance={ROOM_LIGHT.distance}
            decay={2}
          />
        </group>
      ))}
    </>
  );
}
