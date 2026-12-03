"use client";

import { useEffect } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { PerspectiveCamera } from "three";
import { HouseShell } from "./HouseShell";
import { Rooms } from "./Rooms";
import { HOUSE, HOUSE_HEIGHT } from "./layout";

// What must stay in view, in scene units: the house plus a little air. The yard may run off the edges.
const FRAME = { width: HOUSE.width + 1, height: HOUSE_HEIGHT + 0.6 };

/** Backs the camera off until the frame fits, so narrow phone screens still show the whole house. */
function FitCamera() {
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);

  useEffect(() => {
    if (!(camera instanceof PerspectiveCamera)) return;
    const vertical = (camera.fov * Math.PI) / 180;
    const horizontal = 2 * Math.atan(Math.tan(vertical / 2) * (size.width / size.height));
    const fit = Math.max(FRAME.height / 2 / Math.tan(vertical / 2), FRAME.width / 2 / Math.tan(horizontal / 2));
    // The fit is measured to the open front, which sits half the house's depth nearer than the centre.
    const distance = fit + HOUSE.depth / 2;
    // Slightly above, looking down a touch, so both floors read clearly.
    camera.position.set(0, distance * 0.18, distance);
    camera.lookAt(0, 0, 0);
  }, [camera, size]);

  return null;
}

export function HouseScene() {
  return (
    // Capped at 2x: past that, extra pixels cost GPU time without looking any sharper.
    <Canvas dpr={[1, 2]} camera={{ fov: 35 }}>
      <FitCamera />
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 6, 5]} intensity={1.6} />
      {/* Centred on the house's middle height, so the camera can simply look at the origin. */}
      <group position={[0, -HOUSE_HEIGHT / 2 + HOUSE.slab, 0]}>
        <HouseShell />
        <Rooms />
      </group>
    </Canvas>
  );
}
