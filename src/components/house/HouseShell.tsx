"use client";

import { useMemo } from "react";
import { Shape } from "three";
import { HOUSE } from "./layout";

type Vec3 = [number, number, number];

function Block({ size, position, color }: { size: Vec3; position: Vec3; color: string }) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.8} />
    </mesh>
  );
}

/** The roof as one solid triangular block running the width of the house. */
function Roof({ base }: { base: number }) {
  const { width, depth, roof, colours } = HOUSE;
  const half = depth / 2 + roof.overhang;

  // A triangle in the house's depth (across) and height (up), stretched sideways below.
  const shape = useMemo(() => {
    const triangle = new Shape();
    triangle.moveTo(-half, 0);
    triangle.lineTo(half, 0);
    triangle.lineTo(0, roof.rise);
    triangle.closePath();
    return triangle;
  }, [half, roof.rise]);

  const length = width + 2 * roof.overhang;
  return (
    // Extrusion runs along its own z; a quarter turn about y points it along the house's width.
    <mesh position={[-length / 2, base, 0]} rotation={[0, Math.PI / 2, 0]}>
      <extrudeGeometry args={[shape, { depth: length, bevelEnabled: false }]} />
      <meshStandardMaterial color={colours.roof} roughness={0.7} />
    </mesh>
  );
}

/** Floors, outer walls, inside walls and roof. The front stays open so the rooms can be seen. */
export function HouseShell() {
  const { width, depth, storey, wall, slab, partitions, yard, colours } = HOUSE;
  const wallHeight = 2 * storey + slab;
  const insideDepth = depth - wall;
  // Inside things sit in front of the back wall, centred in the depth that's left.
  const insideZ = wall / 2;

  return (
    <group>
      <Block
        size={[width + 2 * yard.margin, yard.thickness, depth + yard.margin + yard.front]}
        position={[0, -slab - yard.thickness / 2, (yard.front - yard.margin) / 2]}
        color={colours.yard}
      />
      <Block size={[width, slab, depth]} position={[0, -slab / 2, 0]} color={colours.floor} />

      <Block size={[width, wallHeight, wall]} position={[0, wallHeight / 2, -depth / 2 + wall / 2]} color={colours.wall} />
      {[-1, 1].map((side) => (
        <Block
          key={side}
          size={[wall, wallHeight, depth]}
          position={[side * (width / 2 - wall / 2), wallHeight / 2, 0]}
          color={colours.wall}
        />
      ))}

      <Block size={[width - 2 * wall, slab, insideDepth]} position={[0, storey + slab / 2, insideZ]} color={colours.floor} />

      {partitions.ground.map((x) => (
        <Block key={`ground ${x}`} size={[wall, storey, insideDepth]} position={[x, storey / 2, insideZ]} color={colours.wall} />
      ))}
      {partitions.upper.map((x) => (
        <Block
          key={`upper ${x}`}
          size={[wall, storey, insideDepth]}
          position={[x, storey + slab + storey / 2, insideZ]}
          color={colours.wall}
        />
      ))}

      <Roof base={wallHeight} />
    </group>
  );
}
