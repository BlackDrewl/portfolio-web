"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { Block, Cylinder } from "../Block";
import { Clickable } from "../Clickable";
import { useHouse } from "../HouseContext";
import { HOUSE } from "../layout";
import { useReducedMotion } from "../useReducedMotion";

const { depth, slab, openings, colours } = HOUSE;
const SECONDS = 1.4;

/** On the yard beside the path to the front door. A sent letter slides in, and then the flag goes up. */
export function Mailbox() {
  const { letterSent } = useHouse();
  const instant = useReducedMotion();
  const letter = useRef<Group>(null);
  const flag = useRef<Group>(null);
  const progress = useRef(0);

  useFrame((_, delta) => {
    if (!letterSent) progress.current = 0;
    else progress.current = instant ? 1 : Math.min(1, progress.current + delta / SECONDS);
    const p = progress.current;

    if (letter.current) {
      const slide = Math.min(1, p / 0.7);
      const eased = 1 - (1 - slide) ** 3;
      letter.current.visible = slide > 0 && slide < 1;
      letter.current.position.set(0, 0.79 + (1 - eased) * 0.35, 0.85 - eased * 0.75);
    }
    if (flag.current) {
      // Down lies back along the box, up stands straight.
      const up = Math.max(0, (p - 0.7) / 0.3);
      flag.current.rotation.x = (1 - up) * (-Math.PI / 2);
    }
  });

  return (
    <group name="mailbox" position={[openings.door.x + 0.7, -slab, depth / 2 + 1.1]}>
      <Clickable thing="mailbox" bead={[0, 1.15, 0]}>
        <Cylinder radius={0.03} height={0.7} position={[0, 0.35, 0]} color={colours.wood} />
        <Block size={[0.25, 0.18, 0.4]} position={[0, 0.79, 0]} color={colours.mailbox} />
        <group ref={flag} position={[0.14, 0.8, 0.02]}>
          <Block size={[0.025, 0.3, 0.03]} position={[0, 0.15, 0]} color={colours.flag} />
          <Block size={[0.025, 0.1, 0.13]} position={[0, 0.25, -0.05]} color={colours.flag} />
        </group>
      </Clickable>
      <group ref={letter} visible={false}>
        <Block size={[0.18, 0.015, 0.26]} position={[0, 0, 0]} color={colours.letter} />
        <Block size={[0.04, 0.017, 0.04]} position={[0, 0.001, 0]} color={colours.flag} />
      </group>
    </group>
  );
}
