"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { MathUtils, PerspectiveCamera } from "three";
import { useReducedMotion } from "./useReducedMotion";

const DEG = Math.PI / 180;
// How far above the house the camera looks from: low enough to see the walls, never underneath.
const PITCH = { start: 55 * DEG, min: 30 * DEG, max: 85 * DEG };
// Per second: how quickly the view catches up with a drag. Higher feels tighter.
const EASE_RATE = 10;

/**
 * Circles the camera around the house's centre: drag to turn it, and with a mouse, up and down to look
 * from higher or lower. The distance fits a ball of `radius`, so the whole house stays in view at any angle.
 */
export function CameraRig({ radius }: { radius: number }) {
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);
  const canvas = useThree((state) => state.gl.domElement);
  const instant = useReducedMotion();
  const view = useRef({ yaw: 0, pitch: PITCH.start });
  const target = useRef({ yaw: 0, pitch: PITCH.start });

  const distance = useMemo(() => {
    if (!(camera instanceof PerspectiveCamera)) return 10;
    const vertical = camera.fov * DEG;
    const horizontal = 2 * Math.atan(Math.tan(vertical / 2) * (size.width / size.height));
    return radius / Math.sin(Math.min(vertical, horizontal) / 2);
  }, [camera, size, radius]);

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
    const t = instant ? 1 : 1 - Math.exp(-EASE_RATE * delta);
    const current = view.current;
    current.yaw += (target.current.yaw - current.yaw) * t;
    current.pitch += (target.current.pitch - current.pitch) * t;
    const flat = distance * Math.cos(current.pitch);
    camera.position.set(flat * Math.sin(current.yaw), distance * Math.sin(current.pitch), flat * Math.cos(current.yaw));
    camera.lookAt(0, 0, 0);
  });

  return null;
}
