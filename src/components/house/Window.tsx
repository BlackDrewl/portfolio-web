"use client";

import { Block, type Vec3 } from "./Block";
import { HOUSE } from "./layout";
import { paneMaterial } from "./looks";

const FRAME = 0.04;

/**
 * A window set into an outside wall, centred at `position`. The glass runs through the wall, so it shows
 * from inside and out as the house turns. `along` is the direction the wall runs.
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
  return (
    <group position={position} rotation={[0, along === "z" ? Math.PI / 2 : 0, 0]}>
      <Block size={[width + 2 * FRAME, height + 2 * FRAME, wall + 0.02]} position={[0, 0, 0]} color={colours.white} />
      <mesh material={paneMaterial}>
        <boxGeometry args={[width, height, wall + 0.03]} />
      </mesh>
      <Block size={[FRAME / 2, height, wall + 0.04]} position={[0, 0, 0]} color={colours.white} />
    </group>
  );
}
