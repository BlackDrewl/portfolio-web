"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Mesh } from "three";

/** Placeholder until step 3 builds the house: proves the canvas loads, renders and animates. */
function TestCube() {
  const cube = useRef<Mesh>(null);

  // delta is seconds since the last frame, so the speed is the same at 60Hz and 120Hz.
  useFrame((_, delta) => {
    if (cube.current) cube.current.rotation.y += delta * 0.4;
  });

  return (
    <mesh ref={cube} rotation={[0.3, 0.6, 0]}>
      <boxGeometry args={[1.6, 1.6, 1.6]} />
      <meshStandardMaterial color="#e8e2d6" roughness={0.6} />
    </mesh>
  );
}

export function HouseScene() {
  return (
    // Capped at 2x: past that, extra pixels cost GPU time without looking any sharper.
    <Canvas dpr={[1, 2]} camera={{ position: [0, 1.5, 5], fov: 40 }}>
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} />
      <TestCube />
    </Canvas>
  );
}
