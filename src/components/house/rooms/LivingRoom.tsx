"use client";

import { Block, Cylinder } from "../Block";
import { HOUSE, type Room } from "../layout";
import { glowMaterial } from "../looks";
import { Window } from "../Window";

const { colours } = HOUSE;

/** Sofa against the back wall, a rug, a coffee table and a floor lamp that glows after dark. */
export function LivingRoom({ room }: { room: Room }) {
  const back = -room.depth / 2;
  const right = room.width / 2;
  return (
    <group position={[room.x, room.floor, room.z]}>
      <Block size={[1.1, 0.01, 0.8]} position={[0, 0.005, 0.15]} color={colours.rug} />

      <Block size={[1.1, 0.22, 0.45]} position={[0, 0.13, back + 0.32]} color={colours.fabric} />
      <Block size={[1.1, 0.4, 0.12]} position={[0, 0.3, back + 0.1]} color={colours.fabric} />
      <Window x={0} back={back} />
      {[-1, 1].map((side) => (
        <Block key={side} size={[0.12, 0.3, 0.45]} position={[side * 0.55, 0.17, back + 0.32]} color={colours.fabric} />
      ))}

      <Block size={[0.5, 0.2, 0.3]} position={[0, 0.1, 0.35]} color={colours.wood} />

      {/* Forward of the back wall: from the camera's height, the upper floor's edge hides tall things at the back. */}
      <group name="lamp">
        <Cylinder radius={0.02} height={0.9} position={[right - 0.2, 0.45, -0.1]} color={colours.dark} />
        <mesh position={[right - 0.2, 0.95, -0.1]} material={glowMaterial}>
          <cylinderGeometry args={[0.12, 0.12, 0.18, 20]} />
        </mesh>
      </group>
    </group>
  );
}
