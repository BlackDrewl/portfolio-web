"use client";

import { useCallback } from "react";
import type { Cup } from "@/lib/api";
import { Block, Cylinder, type Vec3 } from "./Block";
import { HOUSE } from "./layout";
import { fitText, siteFont, useTexture } from "./useTexture";

const { colours } = HOUSE;
/** As many as fit on the tray at a size where the names can be read. The panel lists everyone. */
const ROOM_FOR = 6;
const COLUMNS = 3;

/** Supporters' cups, each with a name on it, the way a barista would write it. */
export function CoffeeTray({ cups, position }: { cups: Cup[]; position: Vec3 }) {
  return (
    <group position={position}>
      <Block size={[0.48, 0.02, 0.32]} position={[0, 0.01, 0]} color={colours.mailbox} />
      {cups.slice(0, ROOM_FOR).map((cup, i) => (
        <NamedCup
          key={cup.id}
          name={cup.name}
          position={[((i % COLUMNS) - 1) * 0.15, 0.02, i < COLUMNS ? 0.08 : -0.08]}
        />
      ))}
    </group>
  );
}

function NamedCup({ name, position }: { name: string; position: Vec3 }) {
  const draw = useCallback(
    (context: CanvasRenderingContext2D, width: number, height: number) => {
      context.fillStyle = "#b98a5e";
      context.fillRect(0, 0, width, height);
      context.fillStyle = "#2a1a10";
      // Short names are written large; long ones shrink to a size that still reads, then get cut.
      const room = width * 0.68; // The rest of the sleeve curves out of sight.
      let size = 60;
      do context.font = `600 ${size}px ${siteFont()}`;
      while (context.measureText(name).width > room && (size -= 4) >= 32);
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText(fitText(context, name, room), width / 2, height / 2);
    },
    [name],
  );
  const texture = useTexture(256, 96, draw);

  return (
    <group position={position}>
      <Cylinder radius={0.062} height={0.13} position={[0, 0.065, 0]} color={colours.white} />
      {/* The sleeve covers the front of the cup, facing out of the kitchen. */}
      <mesh position={[0, 0.06, 0]}>
        <cylinderGeometry args={[0.065, 0.065, 0.075, 20, 1, true, -1.4, 2.8]} />
        <meshStandardMaterial map={texture} roughness={0.8} />
      </mesh>
    </group>
  );
}
