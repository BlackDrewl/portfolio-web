"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { MathUtils, PerspectiveCamera, Vector3 } from "three";
import { centreOf, fitDistance } from "./fit";
import { useReducedMotion } from "./useReducedMotion";
import type { View } from "./views";

const DEG = Math.PI / 180;
// How far above the house the camera looks from: low enough to see the walls, never underneath.
const PITCH = { min: 30 * DEG, max: 85 * DEG };
// Per second: how quickly the view catches up with a drag. Higher feels tighter.
const EASE_RATE = 10;
// Slower for flying between views, so the move reads as travel rather than a cut.
const TRAVEL_RATE = 4;

/**
 * Circles the camera around the current view: drag to turn it, and with a mouse, up and down to look from
 * higher or lower. The distance is refitted every frame, so the view's box always just fills the screen.
 */
export function CameraRig({ view }: { view: View }) {
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);
  const canvas = useThree((state) => state.gl.domElement);
  const instant = useReducedMotion();
  const target = useRef({ yaw: 0, pitch: view.pitch });
  const current = useRef<{ yaw: number; pitch: number; centre: Vector3; distance: number } | null>(null);
  const centre = useMemo(() => new Vector3(...centreOf(view.box)), [view]);

  useEffect(() => {
    target.current.pitch = MathUtils.clamp(view.pitch, PITCH.min, PITCH.max);
  }, [view]);

  useEffect(() => {
    let drag: { id: number; x: number; y: number; tilt: boolean } | null = null;

    const down = (event: PointerEvent) => {
      if (event.button !== 0) return;
      // On touch, up-down belongs to page scrolling, so a finger only turns the house.
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY, tilt: event.pointerType !== "touch" };
      canvas.setPointerCapture(event.pointerId);
    };
    const move = (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.id) return;
      const box = canvas.getBoundingClientRect();
      // A drag across the whole canvas turns the house half way round.
      target.current.yaw -= ((event.clientX - drag.x) / box.width) * Math.PI;
      if (drag.tilt) {
        const tilt = ((event.clientY - drag.y) / box.height) * (PITCH.max - PITCH.min);
        target.current.pitch = MathUtils.clamp(target.current.pitch + tilt, PITCH.min, PITCH.max);
      }
      drag.x = event.clientX;
      drag.y = event.clientY;
    };
    const end = (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.id) return;
      drag = null;
    };

    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", end);
    canvas.addEventListener("pointercancel", end);
    return () => {
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", end);
      canvas.removeEventListener("pointercancel", end);
    };
  }, [canvas]);

  useFrame((_, delta) => {
    if (!(camera instanceof PerspectiveCamera)) return;
    const fit = (yaw: number, pitch: number) =>
      fitDistance(view.box, yaw, pitch, camera.fov * DEG, size.width / size.height);

    // The first frame, and anyone who asks for less motion, go straight there.
    if (!current.current || instant) {
      const { yaw, pitch } = target.current;
      current.current = { yaw, pitch, centre: centre.clone(), distance: fit(yaw, pitch) };
    } else {
      const now = current.current;
      const t = 1 - Math.exp(-EASE_RATE * delta);
      const travel = 1 - Math.exp(-TRAVEL_RATE * delta);
      now.yaw += (target.current.yaw - now.yaw) * t;
      now.pitch += (target.current.pitch - now.pitch) * t;
      now.centre.lerp(centre, travel);
      now.distance += (fit(now.yaw, now.pitch) - now.distance) * travel;
    }

    const { yaw, pitch, centre: at, distance } = current.current;
    const flat = distance * Math.cos(pitch);
    camera.position.set(at.x + flat * Math.sin(yaw), at.y + distance * Math.sin(pitch), at.z + flat * Math.cos(yaw));
    camera.lookAt(at);
  });

  return null;
}
