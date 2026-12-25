"use client";

import { Block, Cylinder } from "../Block";
import { Clickable } from "../Clickable";
import { CoffeeTray } from "../CoffeeTray";
import { FridgeDoor } from "../FridgeDoor";
import { useHouse } from "../HouseContext";
import { HOUSE, type Room } from "../layout";
import { Window } from "../Window";

const { colours } = HOUSE;

/** Fridge in the corner with visitors' names on it, and a counter with the coffee cup and the supporters' tray. */
export function Kitchen({ room }: { room: Room }) {
  const { notes, cups } = useHouse();
  const back = -room.depth / 2;
  const left = -room.width / 2;
  const right = room.width / 2;
  return (
    <group position={[room.x, 0, room.z]}>
      <group name="fridge">
        <Clickable thing="fridge" bead={[left + 0.3, 1.32, back + 0.35]}>
          <Block size={[0.5, 1.15, 0.5]} position={[left + 0.3, 0.575, back + 0.3]} color={colours.fridge} />
          <Block size={[0.03, 0.3, 0.03]} position={[left + 0.52, 0.8, back + 0.565]} color={colours.dark} />
          <FridgeDoor notes={notes} size={[0.42, 1.05]} position={[left + 0.27, 0.58, back + 0.555]} />
        </Clickable>
      </group>

      <Block size={[0.95, 0.55, 0.45]} position={[right - 0.55, 0.275, back + 0.25]} color={colours.wood} />
      <Block size={[1, 0.04, 0.5]} position={[right - 0.55, 0.57, back + 0.27]} color={colours.white} />
      <Window position={[right - 0.55, 0.8, back - HOUSE.wall / 2]} />

      <group name="cup">
        <Clickable thing="coffee" bead={[right - 0.22, 0.9, back + 0.34]}>
          <Cylinder radius={0.075} height={0.15} position={[right - 0.22, 0.665, back + 0.34]} color={colours.flag} />
          <Cylinder radius={0.06} height={0.004} position={[right - 0.22, 0.741, back + 0.34]} color={colours.dark} />
          <CoffeeTray cups={cups} position={[right - 0.68, 0.59, back + 0.32]} />
        </Clickable>
      </group>
    </group>
  );
}
