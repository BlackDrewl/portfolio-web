"use client";

import { Block, Cylinder } from "../Block";
import { HOUSE } from "../layout";

const { depth, slab, openings, colours } = HOUSE;

/** On the yard beside the path to the front door. Becomes the contact form later, with the flag going up when a letter is sent. */
export function Mailbox() {
  return (
    <group name="mailbox" position={[openings.door.x + 0.7, -slab, depth / 2 + 1.1]}>
      <Cylinder radius={0.03} height={0.7} position={[0, 0.35, 0]} color={colours.wood} />
      <Block size={[0.25, 0.18, 0.4]} position={[0, 0.79, 0]} color={colours.mailbox} />
      <Block size={[0.02, 0.16, 0.08]} position={[0.14, 0.9, -0.1]} color={colours.flag} />
    </group>
  );
}
