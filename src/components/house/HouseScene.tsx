"use client";

import { useEffect } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { PerspectiveCamera } from "three";
import { HouseShell } from "./HouseShell";
import { Lighting } from "./Lighting";
import { Rooms } from "./Rooms";
import { HOUSE, HOUSE_HEIGHT } from "./layout";

// What must stay in view, in scene units: the house from its back wall to the mailbox out front, plus a little air.
const CONTENT = { back: -HOUSE.depth / 2, front: HOUSE.depth / 2 + 1.3, halfWidth: HOUSE.width / 2 + 0.3 };
const CENTRE_Z = (CONTENT.back + CONTENT.front) / 2;
// A ball around all of it: whichever way the house is turned, the ball's outline is the same, so it always fits.
const RADIUS = Math.hypot(CONTENT.halfWidth, (CONTENT.front - CONTENT.back) / 2, HOUSE_HEIGHT / 2);
// Looking down at this angle shows into the rooms over the walls.
const PITCH = (55 * Math.PI) / 180;

/** Backs the camera off until the house fits, so narrow phone screens still show all of it. */
function FitCamera() {
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);

  useEffect(() => {
    if (!(camera instanceof PerspectiveCamera)) return;
    const vertical = (camera.fov * Math.PI) / 180;
    const horizontal = 2 * Math.atan(Math.tan(vertical / 2) * (size.width / size.height));
    const distance = RADIUS / Math.sin(Math.min(vertical, horizontal) / 2);
    camera.position.set(0, distance * Math.sin(PITCH), distance * Math.cos(PITCH));
    camera.lookAt(0, 0, 0);
  }, [camera, size]);

  return null;
}

export function HouseScene() {
  return (
    // Capped at 2x: past that, extra pixels cost GPU time without looking any sharper.
    <Canvas dpr={[1, 2]} camera={{ fov: 35 }}>
      <FitCamera />
      {/* Centred on the middle of what's in view, so the camera can simply look at the origin. */}
      <group position={[0, -HOUSE.wallHeight / 2, -CENTRE_Z]}>
        {/* Inside the group: the room lights are placed in house coordinates. */}
        <Lighting />
        <HouseShell />
        <Rooms />
      </group>
    </Canvas>
  );
}
