"use client";

import { Block, Cylinder } from "../Block";
import { HOUSE, type Room } from "../layout";
import { Window } from "../Window";

const { colours } = HOUSE;

/** Fridge in the corner and a counter with the cup. The fridge and cup become clickable later. */
export function Kitchen({ room }: { room: Room }) {
  const back = -room.depth / 2;
  const left = -room.width / 2;
  const right = room.width / 2;
  return (
    <group position={[room.x, 0, room.z]}>
      <group name="fridge">
        <Block size={[0.5, 1.15, 0.5]} position={[left + 0.3, 0.575, back + 0.3]} color={colours.fridge} />
        <Block size={[0.03, 0.3, 0.03]} position={[left + 0.48, 0.8, back + 0.565]} color={colours.dark} />
      </group>

      <Block size={[0.95, 0.55, 0.45]} position={[right - 0.55, 0.275, back + 0.25]} color={colours.wood} />
      <Block size={[1, 0.04, 0.5]} position={[right - 0.55, 0.57, back + 0.27]} color={colours.white} />
      <Window position={[right - 0.55, 0.8, back - HOUSE.wall / 2]} />

      <group name="cup">
        <Cylinder radius={0.06} height={0.12} position={[right - 0.4, 0.65, back + 0.32]} color={colours.flag} />
      </group>
    </group>
  );
}
