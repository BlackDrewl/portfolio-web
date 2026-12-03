"use client";

import { Block } from "../Block";
import { HOUSE, type Room } from "../layout";
import { Window } from "../Window";

const { colours } = HOUSE;

/** Bed with its head to the back wall, a bedside table and a wardrobe. */
export function Bedroom({ room }: { room: Room }) {
  const back = -room.depth / 2;
  const left = -room.width / 2;
  const right = room.width / 2;
  const bedX = left + 0.7;
  return (
    <group position={[room.x, 0, room.z]}>
      <Block size={[1, 0.5, 0.06]} position={[bedX, 0.25, back + 0.03]} color={colours.wood} />
      <Window position={[bedX, 0.8, back - HOUSE.wall / 2]} />
      <Block size={[1, 0.22, 1.6]} position={[bedX, 0.11, back + 0.86]} color={colours.wood} />
      <Block size={[0.95, 0.1, 1.55]} position={[bedX, 0.27, back + 0.86]} color={colours.white} />
      <Block size={[0.97, 0.06, 1]} position={[bedX, 0.33, back + 1.15]} color={colours.blanket} />
      <Block size={[0.6, 0.1, 0.28]} position={[bedX, 0.37, back + 0.25]} color={colours.white} />

      <Block size={[0.35, 0.35, 0.35]} position={[left + 1.45, 0.175, back + 0.22]} color={colours.wood} />

      <Block size={[0.7, 1.2, 0.45]} position={[right - 0.45, 0.6, back + 0.25]} color={colours.wood} />
    </group>
  );
}
