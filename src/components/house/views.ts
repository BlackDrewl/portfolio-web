import type { Vec3 } from "./Block";
import type { Box } from "./fit";
import { HOUSE, ROOMS, type Room } from "./layout";

const DEG = Math.PI / 180;
const { width, depth, wallHeight, wall, slab, openings } = HOUSE;
const MAILBOX = { x: openings.door.x + 0.7, z: depth / 2 + 1.1 };

// The whole house: back wall to the mailbox out front, plus a little air.
const CONTENT = { back: -depth / 2, front: MAILBOX.z + 0.4, halfWidth: width / 2 + 0.3 };

/** Where the house is drawn in the scene, so the camera can circle the origin when showing all of it. */
export const OFFSET: Vec3 = [0, -(wallHeight - slab) / 2, -(CONTENT.back + CONTENT.front) / 2];

function shifted(min: Vec3, max: Vec3): Box {
  return {
    min: [min[0] + OFFSET[0], min[1] + OFFSET[1], min[2] + OFFSET[2]],
    max: [max[0] + OFFSET[0], max[1] + OFFSET[1], max[2] + OFFSET[2]],
  };
}

function roomBox({ x, z, width, depth }: Room): Box {
  const w = width / 2 + wall;
  const d = depth / 2 + wall;
  return shifted([x - w, 0, z - d], [x + w, wallHeight, z + d]);
}

/**
 * `pitch` is the angle above the ground the camera swings to on arriving; dragging changes it after.
 * `startZoom` is the zoom it arrives with, where 1 fits the box from every side (see zoom.ts).
 */
export type View = { id: string; label: string; box: Box; pitch: number; startZoom: number };

// Rooms are looked into from higher up, so the near wall hides less of them.
const ROOM_PITCH = 62 * DEG;

export const VIEWS = [
  {
    id: "house",
    label: "Whole house",
    box: shifted([-CONTENT.halfWidth, -slab, CONTENT.back], [CONTENT.halfWidth, wallHeight, CONTENT.front]),
    pitch: 55 * DEG,
    // Closer than the every-side fit, so the house opens large; the yard's corners may leave the view while turning.
    startZoom: 0.8,
  },
  { id: "living", label: "Living room", box: roomBox(ROOMS.living), pitch: ROOM_PITCH, startZoom: 1 },
  { id: "kitchen", label: "Kitchen", box: roomBox(ROOMS.kitchen), pitch: ROOM_PITCH, startZoom: 1 },
  { id: "study", label: "Study", box: roomBox(ROOMS.study), pitch: ROOM_PITCH, startZoom: 1 },
  { id: "bedroom", label: "Bedroom", box: roomBox(ROOMS.bedroom), pitch: ROOM_PITCH, startZoom: 1 },
  { id: "garage", label: "Garage", box: roomBox(ROOMS.garage), pitch: ROOM_PITCH, startZoom: 1 },
  {
    id: "mailbox",
    label: "Mailbox",
    // Wider than the mailbox itself, so it is seen standing in the yard by the path.
    box: shifted([MAILBOX.x - 0.9, -slab, MAILBOX.z - 0.4], [MAILBOX.x + 0.9, wallHeight, MAILBOX.z + 0.4]),
    pitch: 35 * DEG,
    startZoom: 1,
  },
] as const satisfies readonly View[];

export type ViewId = (typeof VIEWS)[number]["id"];
