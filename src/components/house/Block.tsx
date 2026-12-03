"use client";

export type Vec3 = [number, number, number];

/** The house is built from these: a coloured box, positioned by its centre. */
export function Block({ size, position, color }: { size: Vec3; position: Vec3; color: string }) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.8} />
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
      <meshStandardMaterial color={color} roughness={0.6} />
    </mesh>
  );
}
