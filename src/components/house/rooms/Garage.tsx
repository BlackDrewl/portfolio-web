"use client";

import { Block, Cylinder } from "../Block";
import { HOUSE, type Room } from "../layout";
import { Window } from "../Window";

const { colours } = HOUSE;

/** A toy car, nose to the garage door. */
export function Garage({ room }: { room: Room }) {
  const wheels = [-1, 1].flatMap((side) => [-1, 1].map((end) => [side * 0.38, end * 0.45] as const));
  return (
    <group position={[room.x, 0, room.z]}>
      <Window position={[-room.width / 2 - HOUSE.wall / 2, 0.8, 0]} along="z" />
      <Block size={[0.75, 0.32, 1.35]} position={[0, 0.29, 0.1]} color={colours.blue} />
      <Block size={[0.66, 0.26, 0.7]} position={[0, 0.58, 0]} color={colours.blue} />
      {wheels.map(([x, z]) => (
        <Cylinder
          key={`${x} ${z}`}
          radius={0.13}
          height={0.1}
          position={[x, 0.13, z + 0.1]}
          rotation={[0, 0, Math.PI / 2]}
          color={colours.dark}
        />
      ))}
    </group>
  );
}
