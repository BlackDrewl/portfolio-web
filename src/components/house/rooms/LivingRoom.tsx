"use client";

import { Block, Cylinder } from "../Block";
import { HOUSE, type Room } from "../layout";
import { glowMaterial } from "../looks";
import { Window } from "../Window";

const { colours } = HOUSE;

/** Sofa against the back wall facing the front door, a rug, a coffee table and a floor lamp that glows after dark. */
export function LivingRoom({ room }: { room: Room }) {
  const back = -room.depth / 2;
  const front = room.depth / 2;
  return (
    <group position={[room.x, 0, room.z]}>
      <Block size={[1.1, 0.01, 0.8]} position={[0, 0.005, 0.15]} color={colours.rug} />

      <Block size={[1.1, 0.22, 0.45]} position={[0, 0.13, back + 0.32]} color={colours.fabric} />
      <Block size={[1.1, 0.4, 0.12]} position={[0, 0.3, back + 0.1]} color={colours.fabric} />
      {[-1, 1].map((side) => (
        <Block key={side} size={[0.12, 0.3, 0.45]} position={[side * 0.55, 0.17, back + 0.32]} color={colours.fabric} />
      ))}

      <Block size={[0.5, 0.2, 0.3]} position={[0, 0.1, 0.35]} color={colours.wood} />

      <Window position={[-1.2, 0.8, front + HOUSE.wall / 2]} />

      <group name="lamp">
        <Cylinder radius={0.02} height={0.9} position={[0.85, 0.45, back + 0.25]} color={colours.dark} />
        <mesh position={[0.85, 0.95, back + 0.25]} material={glowMaterial}>
          <cylinderGeometry args={[0.12, 0.12, 0.18, 20]} />
        </mesh>
      </group>
    </group>
  );
}
