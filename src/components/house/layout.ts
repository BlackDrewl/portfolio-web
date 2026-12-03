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
  },
} as const;

/** The house's full height, from the yard to the roof's ridge. */
export const HOUSE_HEIGHT = 2 * HOUSE.storey + 2 * HOUSE.slab + HOUSE.roof.rise;
