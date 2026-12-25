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
 * `faceOn` also swings round to the front, for things whose front is the point.
 */
export type View = { box: Box; pitch: number; startZoom: number; faceOn?: boolean };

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
    faceOn: true,
  },
] as const satisfies readonly (View & { id: string; label: string })[];

const kitchen = {
  left: ROOMS.kitchen.x - ROOMS.kitchen.width / 2,
  right: ROOMS.kitchen.x + ROOMS.kitchen.width / 2,
  back: ROOMS.kitchen.z - ROOMS.kitchen.depth / 2,
};
// Steep enough to see over the wall between the kitchen and the living room.
const CLOSE_PITCH = 45 * DEG;

/** Closer looks at single things, reached by using them rather than from the row of buttons. */
const CLOSE_UPS = {
  fridge: {
    box: shifted([kitchen.left - 0.1, 0, kitchen.back + 0.3], [kitchen.left + 0.7, 1.2, kitchen.back + 0.6]),
    pitch: CLOSE_PITCH,
    startZoom: 1,
    faceOn: true,
  },
  counter: {
    box: shifted([kitchen.right - 1.05, 0.5, kitchen.back + 0.1], [kitchen.right, 0.9, kitchen.back + 0.5]),
    pitch: CLOSE_PITCH,
    startZoom: 0.8,
    faceOn: true,
  },
} satisfies Record<string, View>;

export type ViewId = (typeof VIEWS)[number]["id"] | keyof typeof CLOSE_UPS;

export function viewOf(id: ViewId): View {
  return id in CLOSE_UPS ? CLOSE_UPS[id as keyof typeof CLOSE_UPS] : (VIEWS.find((view) => view.id === id) ?? VIEWS[0]);
}
