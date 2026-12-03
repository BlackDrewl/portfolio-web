/**
 * Every size and colour of the house in one place. Units are metres-ish scene units: the house is 6 wide.
 * x runs left to right, y up, z towards the viewer; the front (z+) is left open like a dollhouse.
 */
export const HOUSE = {
  width: 6,
  depth: 3,
  storey: 1.5,
  wall: 0.12,
  slab: 0.12,
  roof: { rise: 1.2, overhang: 0.2 },
  yard: { margin: 1.5, front: 1.5, thickness: 0.15 },
  /** Where the inside walls stand, as x positions from the centre. Rooms fill the gaps between them. */
  partitions: {
    ground: [-1, 1], // garage | kitchen | living
    upper: [0], // bedroom | study
  },
  colours: {
    wall: "#f2ece2",
    floor: "#c9a27a",
    roof: "#c4553a",
    yard: "#8fb573",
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
  },
} as const;

/** The house's full height, from the yard to the roof's ridge. */
export const HOUSE_HEIGHT = 2 * HOUSE.storey + 2 * HOUSE.slab + HOUSE.roof.rise;

/**
 * The space inside one room, for placing furniture. Inside a room's group, y = 0 is the floor, the back
 * wall is at z = -depth / 2 and the open front at z = depth / 2, with x running from -width / 2 to width / 2.
 */
export type Room = { x: number; floor: number; z: number; width: number; depth: number };

/** Splits a storey into rooms at the inside walls, leaving room for the walls themselves. */
function roomsBetween(cuts: readonly number[], floor: number): Room[] {
  const { width, depth, wall } = HOUSE;
  const edges = [-width / 2 + wall, ...cuts, width / 2 - wall];
  return edges.slice(1).map((end, i) => {
    const start = edges[i] + (i > 0 ? wall / 2 : 0);
    const stop = end - (i < edges.length - 2 ? wall / 2 : 0);
    return { x: (start + stop) / 2, floor, z: wall / 2, width: stop - start, depth: depth - wall };
  });
}

const [garage, kitchen, living] = roomsBetween(HOUSE.partitions.ground, 0);
const [bedroom, study] = roomsBetween(HOUSE.partitions.upper, HOUSE.storey + HOUSE.slab);
export const ROOMS = { garage, kitchen, living, bedroom, study };
