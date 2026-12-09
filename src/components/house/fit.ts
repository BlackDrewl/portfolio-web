import type { Vec3 } from "./Block";

export type Box = { min: Vec3; max: Vec3 };

export function centreOf({ min, max }: Box): Vec3 {
  return [(min[0] + max[0]) / 2, (min[1] + max[1]) / 2, (min[2] + max[2]) / 2];
}

/**
 * How far from the box's centre a camera looking at it from `yaw` and `pitch` must sit so every corner
 * lands on screen. Fitting the real corners, not a ball around them, means the box fills the view at any angle.
 * `margin` is the air left around it: 1.1 keeps the corners a tenth in from the edges.
 */
export function fitDistance(box: Box, yaw: number, pitch: number, fovY: number, aspect: number, margin = 1.1): number {
  const [sy, cy, sp, cp] = [Math.sin(yaw), Math.cos(yaw), Math.sin(pitch), Math.cos(pitch)];
  // The camera's own axes: back points from the centre to the camera.
  const back: Vec3 = [cp * sy, sp, cp * cy];
  const right: Vec3 = [cy, 0, -sy];
  const up: Vec3 = [-sp * sy, cp, -sp * cy];
  const tanV = Math.tan(fovY / 2) / margin;
  const tanH = tanV * aspect;
  const centre = centreOf(box);
  const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

  let distance = 0;
  for (const x of [box.min[0], box.max[0]])
    for (const y of [box.min[1], box.max[1]])
      for (const z of [box.min[2], box.max[2]]) {
        const corner: Vec3 = [x - centre[0], y - centre[1], z - centre[2]];
        // A corner nearer the camera sits closer to the lens, so it needs more distance to fit.
        const nearer = dot(corner, back);
        distance = Math.max(
          distance,
          nearer + Math.abs(dot(corner, right)) / tanH,
          nearer + Math.abs(dot(corner, up)) / tanV,
        );
      }
  return distance;
}

/**
 * The distance that fits the box from every side at this pitch, so turning the camera never changes it.
 * A box looks the same turned half way round, so checking half a circle covers all of it.
 */
export function steadyFitDistance(box: Box, pitch: number, fovY: number, aspect: number, margin = 1.1): number {
  const STEPS = 48;
  let distance = 0;
  for (let i = 0; i < STEPS; i++) {
    distance = Math.max(distance, fitDistance(box, (i / STEPS) * Math.PI, pitch, fovY, aspect, margin));
  }
  return distance;
}
