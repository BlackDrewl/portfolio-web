/**
 * Every size and colour of the house in one place. Units are metres-ish scene units: the house is 6 wide.
 * x runs left to right, y up, z towards the viewer. One floor and no roof, so the rooms are seen from above.
 */
export const HOUSE = {
  width: 6,
  depth: 4.6,
  // Low enough that, looking down at an angle, a wall doesn't hide much of the room behind it.
  wallHeight: 1.2,
  wall: 0.12,
  slab: 0.12,
  yard: { margin: 1.5, front: 1.8, thickness: 0.15 },
  /** The wall between the back and front rows of rooms, as a z position from the centre. */
  divider: -0.1,
  /** Inside walls in each row, as x positions from the centre. Rooms fill the gaps between them. */
  partitions: {
    back: [-0.8, 1], // bedroom | study | kitchen
    front: [-1], // garage | living room
  },
  /** Openings in the front wall: centre x and width. */
  openings: {
    garage: { x: -2, width: 1.1 },
    door: { x: 0.9, width: 0.6 },
  },
  colours: {
    wall: "#f2ece2",
    floor: "#c9a27a",
    yard: "#8fb573",
    path: "#d8cdb8",
    wood: "#8a6a4f",
    white: "#f4f4f1",
    fridge: "#cfd8de",
    dark: "#2e3033",
    blue: "#3d6fb6",
    fabric: "#5a7d9a",
    blanket: "#c96f5b",
    rug: "#d9b8a0",
    lampshade: "#e8b85c",
    mailbox: "#2f5d50",
    flag: "#d64545",
    letter: "#fbf7ec",
    cloud: "#eef2f5",
    rain: "#a9c9e6",
  },
} as const;

/** The house's full height, from the yard to the top of the walls. */
export const HOUSE_HEIGHT = HOUSE.slab + HOUSE.wallHeight;

/**
 * The space inside one room, for placing furniture. Inside a room's group, y = 0 is the floor, the room's
 * back wall is at z = -depth / 2 and its front wall at z = depth / 2, with x running from -width / 2 to width / 2.
 */
export type Room = { x: number; z: number; width: number; depth: number };

/** Splits one row (from z `back` to z `front`) into rooms at the inside walls, leaving room for the walls. */
function roomsBetween(cuts: readonly number[], back: number, front: number): Room[] {
  const { width, wall } = HOUSE;
  const edges = [-width / 2 + wall, ...cuts, width / 2 - wall];
  return edges.slice(1).map((end, i) => {
    const start = edges[i] + (i > 0 ? wall / 2 : 0);
    const stop = end - (i < edges.length - 2 ? wall / 2 : 0);
    return { x: (start + stop) / 2, z: (back + front) / 2, width: stop - start, depth: front - back };
  });
}

const { depth, wall, divider, partitions } = HOUSE;
const [bedroom, study, kitchen] = roomsBetween(partitions.back, -depth / 2 + wall, divider - wall / 2);
const [garage, living] = roomsBetween(partitions.front, divider + wall / 2, depth / 2 - wall);
export const ROOMS = { garage, kitchen, living, bedroom, study };
