"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { MathUtils, PerspectiveCamera, Vector3 } from "three";
import { centreOf, steadyFitDistance } from "./fit";
import { useReducedMotion } from "./useReducedMotion";
import type { View } from "./views";
import { zoomBy } from "./zoom";

const DEG = Math.PI / 180;
// How far above the house the camera looks from: low enough to see the walls, never underneath.
const PITCH = { min: 30 * DEG, max: 85 * DEG };
// Per second: how quickly the view catches up with a drag. Higher feels tighter.
const EASE_RATE = 10;
// Slower for flying between views, so the move reads as travel rather than a cut.
const TRAVEL_RATE = 4;
// Zoom per pixel of wheel scroll. Trackpad pinches arrive as small ctrl+wheel steps, mouse wheels as ~100.
const WHEEL_ZOOM = 0.002;

type Point = { x: number; y: number };

/**
 * Circles the camera around the current view: drag to turn it, and with a mouse, up and down to look from
 * higher or lower. Pinch, or ctrl+scroll, zooms. The distance fits the view from every side, so turning
 * never moves the camera in or out; only tilting and zooming do.
 */
export function CameraRig({ view, zoom }: { view: View; zoom: RefObject<number> }) {
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);
  const canvas = useThree((state) => state.gl.domElement);
  const instant = useReducedMotion();
  const target = useRef({ yaw: 0, pitch: view.pitch });
  const current = useRef<{ yaw: number; pitch: number; centre: Vector3; distance: number } | null>(null);
  const centre = useMemo(() => new Vector3(...centreOf(view.box)), [view]);

  useEffect(() => {
    target.current.pitch = MathUtils.clamp(view.pitch, PITCH.min, PITCH.max);
    // The nearest full turn, so it swings the short way round.
    if (view.faceOn) target.current.yaw = Math.round(target.current.yaw / (2 * Math.PI)) * 2 * Math.PI;
  }, [view]);

  useEffect(() => {
    const pointers = new Map<number, Point & { tilt: boolean }>();
    const spread = () => {
      const [a, b] = [...pointers.values()];
      return Math.hypot(a.x - b.x, a.y - b.y);
    };

    const down = (event: PointerEvent) => {
      if (event.button !== 0) return;
      // On touch, up-down belongs to page scrolling, so a finger only turns the house.
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY, tilt: event.pointerType !== "touch" });
      canvas.setPointerCapture(event.pointerId);
    };
    const move = (event: PointerEvent) => {
      const pointer = pointers.get(event.pointerId);
      if (!pointer) return;
      if (pointers.size === 2) {
        const before = spread();
        pointer.x = event.clientX;
        pointer.y = event.clientY;
        // Fingers moving apart bring the camera closer.
        if (before > 0) zoomBy(zoom, before / spread());
        return;
      }
      const box = canvas.getBoundingClientRect();
      // A drag across the whole canvas turns the house half way round.
      target.current.yaw -= ((event.clientX - pointer.x) / box.width) * Math.PI;
      if (pointer.tilt) {
        const tilt = ((event.clientY - pointer.y) / box.height) * (PITCH.max - PITCH.min);
        target.current.pitch = MathUtils.clamp(target.current.pitch + tilt, PITCH.min, PITCH.max);
      }
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };
    const end = (event: PointerEvent) => {
      pointers.delete(event.pointerId);
    };
    // A plain wheel scrolls the page past the house; only ctrl+wheel (and trackpad pinch, which sends it) zooms.
    const wheel = (event: WheelEvent) => {
      if (!event.ctrlKey) return;
      event.preventDefault();
      zoomBy(zoom, Math.exp(event.deltaY * WHEEL_ZOOM));
    };

    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", end);
    canvas.addEventListener("pointercancel", end);
    // Not passive, or preventDefault can't stop the browser zooming the whole page.
    canvas.addEventListener("wheel", wheel, { passive: false });
    return () => {
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", end);
      canvas.removeEventListener("pointercancel", end);
      canvas.removeEventListener("wheel", wheel);
    };
  }, [canvas, zoom]);

  useFrame((_, delta) => {
    if (!(camera instanceof PerspectiveCamera)) return;
    const fit = (pitch: number) =>
      steadyFitDistance(view.box, pitch, camera.fov * DEG, size.width / size.height) * zoom.current;

    // The first frame, and anyone who asks for less motion, go straight there.
    if (!current.current || instant) {
      const { yaw, pitch } = target.current;
      current.current = { yaw, pitch, centre: centre.clone(), distance: fit(pitch) };
    } else {
      const now = current.current;
      const t = 1 - Math.exp(-EASE_RATE * delta);
      const travel = 1 - Math.exp(-TRAVEL_RATE * delta);
      now.yaw += (target.current.yaw - now.yaw) * t;
      now.pitch += (target.current.pitch - now.pitch) * t;
      now.centre.lerp(centre, travel);
      now.distance += (fit(now.pitch) - now.distance) * travel;
    }

    const { yaw, pitch, centre: at, distance } = current.current;
    const flat = distance * Math.cos(pitch);
    camera.position.set(at.x + flat * Math.sin(yaw), at.y + distance * Math.sin(pitch), at.z + flat * Math.cos(yaw));
    camera.lookAt(at);
  });

  return null;
}
