"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import type { Group } from "three";
import { Highlight, type Vec3 } from "./Block";
import { useHouse } from "./HouseContext";
import { glowMaterial } from "./looks";
import { THINGS, type ThingId } from "./things";
import { useReducedMotion } from "./useReducedMotion";

// A press that moves further than this, in pixels, was a drag to turn the house.
const DRAG = 8;

/**
 * Makes part of a room do something. It lights up and shows its label under the mouse, and a small floating
 * bead marks it for touch screens, which have no hover. The canvas is hidden from screen readers and the
 * keyboard, so everything here is also a normal button under the house or a link in the menu.
 */
export function Clickable({ thing, bead, children }: { thing: ThingId; bead: Vec3; children: ReactNode }) {
  const { open, select, point } = useHouse();
  const [hovered, setHovered] = useState(false);
  const works = open.has(thing);

  const leave = () => {
    setHovered(false);
    point(null);
  };
  const enter = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    if (event.pointerType !== "mouse" || event.buttons) return;
    setHovered(true);
    point({ label: THINGS[thing].label, x: event.nativeEvent.offsetX, y: event.nativeEvent.offsetY });
  };
  const click = (event: ThreeEvent<MouseEvent>) => {
    if (event.delta > DRAG) return;
    event.stopPropagation();
    leave();
    select(thing);
  };

  if (!works) return children;
  return (
    <Highlight value={hovered}>
      <group onClick={click} onPointerOver={enter} onPointerOut={leave}>
        {children}
        <Bead position={bead} />
      </group>
    </Highlight>
  );
}

function Bead({ position }: { position: Vec3 }) {
  const bead = useRef<Group>(null);
  const still = useReducedMotion();

  useEffect(() => {
    if (still && bead.current) bead.current.position.y = 0;
  }, [still]);

  useFrame(({ clock }) => {
    if (!still && bead.current) bead.current.position.y = Math.sin(clock.elapsedTime * 2.2) * 0.03;
  });

  return (
    <group position={position}>
      <group ref={bead}>
        <mesh material={glowMaterial}>
          <sphereGeometry args={[0.045, 16, 12]} />
        </mesh>
        {/* A fingertip is far wider than the bead, so touches land on this instead. */}
        <mesh visible={false}>
          <sphereGeometry args={[0.16, 8, 6]} />
        </mesh>
      </group>
    </group>
  );
}
