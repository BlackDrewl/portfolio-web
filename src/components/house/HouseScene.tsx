"use client";

import { Canvas } from "@react-three/fiber";
import { CameraRig } from "./CameraRig";
import { HouseShell } from "./HouseShell";
import { Lighting } from "./Lighting";
import { Rooms } from "./Rooms";
import { HOUSE, HOUSE_HEIGHT } from "./layout";

// What must stay in view, in scene units: the house from its back wall to the mailbox out front, plus a little air.
const CONTENT = { back: -HOUSE.depth / 2, front: HOUSE.depth / 2 + 1.3, halfWidth: HOUSE.width / 2 + 0.3 };
const CENTRE_Z = (CONTENT.back + CONTENT.front) / 2;
// A ball around all of it: whichever way the house is turned, the ball's outline is the same, so it always fits.
const RADIUS = Math.hypot(CONTENT.halfWidth, (CONTENT.front - CONTENT.back) / 2, HOUSE_HEIGHT / 2);

export function HouseScene() {
  return (
    // Capped at 2x: past that, extra pixels cost GPU time without looking any sharper.
    // touch-pan-y leaves vertical swipes to the browser so phones still scroll past; sideways ones turn the house.
    <Canvas dpr={[1, 2]} camera={{ fov: 35 }} className="cursor-grab touch-pan-y active:cursor-grabbing">
      <CameraRig radius={RADIUS} />
      {/* Centred on the middle of what's in view, so the camera can simply circle the origin. */}
      <group position={[0, -HOUSE.wallHeight / 2, -CENTRE_Z]}>
        {/* Inside the group: the room lights are placed in house coordinates. */}
        <Lighting />
        <HouseShell />
        <Rooms />
      </group>
    </Canvas>
  );
}
