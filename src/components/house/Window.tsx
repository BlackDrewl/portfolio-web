"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { Block, type Vec3 } from "./Block";
import { HOUSE } from "./layout";
import { airing, paneMaterial } from "./looks";

const FRAME = 0.04;
const SHUTTER = 0.02;
const WIDE_OPEN = 1.9;

/**
 * A window set into an outside wall, centred at `position`. The glass runs through the wall, so it shows
 * from inside and out as the house turns. `along` is the direction the wall runs. The shutters swing open
 * while the house airs itself (see Lighting).
 */
export function Window({
  position,
  along = "x",
  width = 0.6,
  height = 0.4,
}: {
  position: Vec3;
  along?: "x" | "z";
  width?: number;
  height?: number;
}) {
  const { wall, colours } = HOUSE;
  const shutters = useRef<(Group | null)[]>([]);
  // Which way is outdoors: windows sit on the edge of their room, so away from the room's centre.
  const outside = Math.sign(along === "x" ? position[2] : position[0]);

  useFrame(() => {
    shutters.current.forEach((shutter, i) => {
      if (shutter) shutter.rotation.y = airing.open * WIDE_OPEN * outside * (i ? 1 : -1);
    });
  });

  return (
    <group position={position} rotation={[0, along === "z" ? Math.PI / 2 : 0, 0]}>
      <Block size={[width + 2 * FRAME, height + 2 * FRAME, wall + 0.02]} position={[0, 0, 0]} color={colours.white} />
      <mesh material={paneMaterial}>
        <boxGeometry args={[width, height, wall + 0.03]} />
      </mesh>
      <Block size={[FRAME / 2, height, wall + 0.04]} position={[0, 0, 0]} color={colours.white} />
      {[-1, 1].map((side, i) => (
        // The group sits on the hinge, so turning it swings the shutter.
        <group
          key={side}
          ref={(shutter) => {
            shutters.current[i] = shutter;
          }}
          position={[side * (width / 2 + FRAME), 0, outside * (wall / 2 + 0.03)]}
        >
          <Block size={[width / 4, height, SHUTTER]} position={[side * (width / 8), 0, 0]} color={colours.mailbox} />
        </group>
      ))}
    </group>
  );
}
