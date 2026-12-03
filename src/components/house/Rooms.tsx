"use client";

import { ROOMS } from "./layout";
import { Bedroom } from "./rooms/Bedroom";
import { Garage } from "./rooms/Garage";
import { Kitchen } from "./rooms/Kitchen";
import { LivingRoom } from "./rooms/LivingRoom";
import { Mailbox } from "./rooms/Mailbox";
import { Study } from "./rooms/Study";

/** Everything inside and around the house. Each room places its own furniture within its space. */
export function Rooms() {
  return (
    <>
      <Garage room={ROOMS.garage} />
      <Kitchen room={ROOMS.kitchen} />
      <LivingRoom room={ROOMS.living} />
      <Bedroom room={ROOMS.bedroom} />
      <Study room={ROOMS.study} />
      <Mailbox />
    </>
  );
}
