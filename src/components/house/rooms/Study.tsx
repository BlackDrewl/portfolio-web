"use client";

import { Block } from "../Block";
import { HOUSE, type Room } from "../layout";
import { Window } from "../Window";

const { colours } = HOUSE;

const BOOKS = [colours.blue, colours.blanket, colours.mailbox, colours.lampshade];

/** Desk with a monitor and a chair, and a bookshelf in the corner. */
export function Study({ room }: { room: Room }) {
  const back = -room.depth / 2;
  const left = -room.width / 2;
  const right = room.width / 2;
  const deskZ = back + 0.32;
  return (
    <group position={[room.x, 0, room.z]}>
      {/* Left of the desk: the monitor and bookshelf fill the wall elsewhere. */}
      <Window position={[left + 0.35, 0.8, back - HOUSE.wall / 2]} width={0.45} />
      <Block size={[1.2, 0.05, 0.55]} position={[-0.2, 0.72, deskZ]} color={colours.wood} />
      {[-1, 1].flatMap((side) =>
        [-1, 1].map((end) => (
          <Block
            key={`${side} ${end}`}
            size={[0.05, 0.7, 0.05]}
            position={[-0.2 + side * 0.55, 0.35, deskZ + end * 0.22]}
            color={colours.wood}
          />
        )),
      )}
      <Block size={[0.06, 0.14, 0.06]} position={[-0.2, 0.81, back + 0.15]} color={colours.dark} />
      <Block size={[0.5, 0.32, 0.03]} position={[-0.2, 1.02, back + 0.15]} color={colours.dark} />

      <Block size={[0.4, 0.06, 0.4]} position={[-0.2, 0.45, deskZ + 0.55]} color={colours.dark} />
      <Block size={[0.4, 0.45, 0.05]} position={[-0.2, 0.7, deskZ + 0.75]} color={colours.dark} />

      <Block size={[0.6, 1.2, 0.3]} position={[right - 0.45, 0.6, back + 0.17]} color={colours.wood} />
      {BOOKS.map((color, i) => (
        <Block key={color} size={[0.1, 0.22, 0.2]} position={[right - 0.65 + i * 0.12, 0.85, back + 0.25]} color={color} />
      ))}
    </group>
  );
}
