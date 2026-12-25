"use client";

import { createContext, useContext } from "react";

export type Vec3 = [number, number, number];

/** True inside an object the mouse is over (see Clickable), so its pieces light up together. */
export const Highlight = createContext(false);

function useSurface(color: string) {
  return { color, emissive: color, emissiveIntensity: useContext(Highlight) ? 0.45 : 0 };
}

/** The house is built from these: a coloured box, positioned by its centre. */
export function Block({ size, position, color }: { size: Vec3; position: Vec3; color: string }) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial {...useSurface(color)} roughness={0.8} />
    </mesh>
  );
}

/** An upright cylinder, positioned by its centre. Lie it down with `rotation`. */
export function Cylinder({
  radius,
  height,
  position,
  color,
  rotation,
}: {
  radius: number;
  height: number;
  position: Vec3;
  color: string;
  rotation?: Vec3;
}) {
  return (
    <mesh position={position} rotation={rotation}>
      <cylinderGeometry args={[radius, radius, height, 20]} />
      <meshStandardMaterial {...useSurface(color)} roughness={0.6} />
    </mesh>
  );
}
