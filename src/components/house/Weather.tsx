"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { BufferAttribute, BufferGeometry, type Group } from "three";
import type { Condition } from "@/lib/weather-types";
import { Block } from "./Block";
import { HOUSE } from "./layout";
import { useReducedMotion } from "./useReducedMotion";
import { scatter, yardSpot } from "./yard";

const { slab, colours } = HOUSE;
const TOP = 3;
const GROUND = -slab;
const FALL = TOP - GROUND;

// Over the corners of the yard, clear of the rooms from the angles people look from.
const CLOUDS = [
  { x: -4.4, z: -1.6, size: 1 },
  { x: 4.5, z: -2, size: 1.1 },
  { x: -4.2, z: 3, size: 0.8 },
  { x: 4.4, z: 2.4, size: 0.8 },
];

const FALLING = {
  rain: { count: 260, speed: 5, length: 0.22 },
  storm: { count: 520, speed: 7, length: 0.3 },
  snow: { count: 260, speed: 0.6, length: 0.03 },
};

/** Clouds, rain and snow. It only falls on the yard: the house has no roof, and nobody wants a wet sofa. */
export function Weather({ condition }: { condition: Condition }) {
  if (condition === "clear") return null;
  return (
    <>
      <Clouds />
      {condition !== "cloudy" && <Falling key={condition} kind={condition} />}
    </>
  );
}

function Clouds() {
  const clouds = useRef<Group>(null);
  const still = useReducedMotion();

  useFrame(({ clock }) => {
    if (!still && clouds.current) clouds.current.position.x = Math.sin(clock.elapsedTime * 0.12) * 0.35;
  });

  return (
    <group ref={clouds}>
      {CLOUDS.map(({ x, z, size }) => (
        <group key={`${x} ${z}`} position={[x, 2.3, z]} scale={size}>
          <Block size={[1.1, 0.26, 0.6]} position={[0, 0, 0]} color={colours.cloud} />
          <Block size={[0.6, 0.26, 0.45]} position={[0.12, 0.2, 0]} color={colours.cloud} />
          <Block size={[0.4, 0.2, 0.5]} position={[-0.5, -0.03, 0.12]} color={colours.cloud} />
        </group>
      ))}
    </group>
  );
}

function Falling({ kind }: { kind: keyof typeof FALLING }) {
  const { count, speed, length } = FALLING[kind];
  const still = useReducedMotion();

  // One line per drop, all in one geometry, so a storm costs a single draw call.
  const geometry = useMemo(() => {
    const points = new Float32Array(count * 6);
    for (let i = 0; i < count; i++) {
      const { x, z } = yardSpot(i);
      const y = GROUND + scatter(i, 99) * FALL;
      points.set([x, y, z, x, y + length, z], i * 6);
    }
    return new BufferGeometry().setAttribute("position", new BufferAttribute(points, 3));
  }, [count, length]);

  useFrame((_, delta) => {
    if (still) return;
    const position = geometry.getAttribute("position") as BufferAttribute;
    // Coming back to the tab gives one huge delta; without the remainder, every drop would land at once.
    const step = (speed * delta) % FALL;
    for (let i = 0; i < count; i++) {
      let y = position.getY(i * 2) - step;
      if (y < GROUND) y += FALL;
      position.setY(i * 2, y);
      position.setY(i * 2 + 1, y + length);
    }
    position.needsUpdate = true;
  });

  return (
    <lineSegments geometry={geometry} frustumCulled={false}>
      <lineBasicMaterial color={kind === "snow" ? colours.white : colours.rain} transparent opacity={0.75} />
    </lineSegments>
  );
}
