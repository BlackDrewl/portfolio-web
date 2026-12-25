"use client";

import { Block } from "./Block";
import { HOUSE } from "./layout";

// Openings stop below the top of the wall, leaving a lintel across.
const OPENING_HEIGHT = { garage: 0.8, door: 0.9 };

/** The stretches of wall between openings, as [from, to] along x. */
function solidSpans(from: number, to: number, gaps: { x: number; width: number }[]): [number, number][] {
  const spans: [number, number][] = [];
  let at = from;
  for (const gap of [...gaps].sort((a, b) => a.x - b.x)) {
    spans.push([at, gap.x - gap.width / 2]);
    at = gap.x + gap.width / 2;
  }
  spans.push([at, to]);
  return spans;
}

/** Yard, floor, walls on every side and the inside walls. No roof, so the rooms can be seen from above. */
export function HouseShell() {
  const { width, depth, wallHeight, wall, slab, divider, partitions, openings, yard, colours } = HOUSE;
  const half = { x: width / 2, z: depth / 2 };
  const frontZ = half.z - wall / 2;
  const backRow = { from: -half.z + wall, to: divider - wall / 2 };
  const frontRow = { from: divider + wall / 2, to: half.z - wall };
  const pathLength = yard.front;

  return (
    // Taking part in pointer events makes the walls solid: a click on one can't reach something in the room behind it.
    <group onClick={(event) => event.stopPropagation()} onPointerOver={(event) => event.stopPropagation()}>
      <Block
        size={[width + 2 * yard.margin, yard.thickness, depth + yard.margin + yard.front]}
        position={[0, -slab - yard.thickness / 2, (yard.front - yard.margin) / 2]}
        color={colours.yard}
      />
      <Block
        size={[openings.door.width, 0.01, pathLength]}
        position={[openings.door.x, -slab + 0.005, half.z + pathLength / 2]}
        color={colours.path}
      />
      <Block size={[width, slab, depth]} position={[0, -slab / 2, 0]} color={colours.floor} />

      <Block size={[width, wallHeight, wall]} position={[0, wallHeight / 2, -half.z + wall / 2]} color={colours.wall} />
      {[-1, 1].map((side) => (
        <Block
          key={side}
          size={[wall, wallHeight, depth]}
          position={[side * (half.x - wall / 2), wallHeight / 2, 0]}
          color={colours.wall}
        />
      ))}

      {solidSpans(-half.x, half.x, [openings.garage, openings.door]).map(([from, to]) => (
        <Block
          key={from}
          size={[to - from, wallHeight, wall]}
          position={[(from + to) / 2, wallHeight / 2, frontZ]}
          color={colours.wall}
        />
      ))}
      {(["garage", "door"] as const).map((name) => {
        const { x, width: gap } = openings[name];
        const lintel = wallHeight - OPENING_HEIGHT[name];
        return (
          <Block
            key={name}
            size={[gap, lintel, wall]}
            position={[x, wallHeight - lintel / 2, frontZ]}
            color={colours.wall}
          />
        );
      })}

      <Block size={[width - 2 * wall, wallHeight, wall]} position={[0, wallHeight / 2, divider]} color={colours.wall} />

      {(
        [
          [partitions.back, backRow],
          [partitions.front, frontRow],
        ] as const
      ).flatMap(([cuts, row]) =>
        cuts.map((x) => (
          <Block
            key={`${x} ${row.from}`}
            size={[wall, wallHeight, row.to - row.from]}
            position={[x, wallHeight / 2, (row.from + row.to) / 2]}
            color={colours.wall}
          />
        )),
      )}
    </group>
  );
}
