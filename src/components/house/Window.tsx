"use client";

import { Block } from "./Block";
import { HOUSE } from "./layout";
import { paneMaterial } from "./looks";

const FRAME = 0.04;

/** A window on a room's back wall: a white frame with a centre bar, and glass that shows the sky. */
export function Window({
  x,
  back,
  y = 1,
  width = 0.6,
  height = 0.5,
}: {
  x: number;
  back: number;
  y?: number;
  width?: number;
  height?: number;
}) {
  const white = HOUSE.colours.white;
  return (
    <group position={[x, y, back]}>
      <Block size={[width + 2 * FRAME, height + 2 * FRAME, 0.02]} position={[0, 0, 0.01]} color={white} />
      <mesh position={[0, 0, 0.025]} material={paneMaterial}>
        <boxGeometry args={[width, height, 0.01]} />
      </mesh>
      <Block size={[FRAME / 2, height, 0.012]} position={[0, 0, 0.034]} color={white} />
    </group>
  );
}
