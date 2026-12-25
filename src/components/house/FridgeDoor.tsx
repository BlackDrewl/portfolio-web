"use client";

import { useCallback } from "react";
import type { FridgeNote } from "@/lib/api";
import type { Vec3 } from "./Block";
import { fitText, siteFont, useTexture } from "./useTexture";

/** Fewer names get bigger notes, so an almost empty fridge can still be read. */
const GRIDS = [
  { columns: 1, rows: 4 },
  { columns: 2, rows: 6 },
  { columns: 3, rows: 8 },
];
const PAPER = ["#ffe08a", "#ffc4b0", "#bfe3c0", "#bcdcf5"];

/** The names on the fridge, as little paper notes. Long ones are cut here and written in full in the panel. */
export function FridgeDoor({ notes, size, position }: { notes: FridgeNote[]; size: [number, number]; position: Vec3 }) {
  const draw = useCallback(
    (context: CanvasRenderingContext2D, width: number, height: number) => {
      const { columns, rows } = GRIDS.find((grid) => notes.length <= grid.columns * grid.rows) ?? GRIDS[2];
      const cell = { width: width / columns, height: height / rows };
      const paper = { width: cell.width * 0.88, height: cell.height * 0.72 };
      const size = paper.height * 0.33;
      context.textAlign = "center";
      context.textBaseline = "middle";
      notes.slice(0, columns * rows).forEach(({ name, place }, i) => {
        context.save();
        context.translate(((i % columns) + 0.5) * cell.width, (Math.floor(i / columns) + 0.5) * cell.height);
        // Nobody sticks a note on quite straight.
        context.rotate((((i * 7) % 5) - 2) * 0.03);
        context.fillStyle = PAPER[i % PAPER.length];
        context.fillRect(-paper.width / 2, -paper.height / 2, paper.width, paper.height);
        context.fillStyle = "#2b2a28";
        context.font = `600 ${size}px ${siteFont()}`;
        context.fillText(fitText(context, name, paper.width * 0.9), 0, place ? -size * 0.45 : 0);
        if (place) {
          context.font = `500 ${size * 0.65}px ${siteFont()}`;
          context.fillText(fitText(context, place, paper.width * 0.9), 0, size * 0.65);
        }
        context.restore();
      });
    },
    [notes],
  );
  const texture = useTexture(512, 1024, draw);

  if (!notes.length) return null;
  return (
    <mesh position={position}>
      <planeGeometry args={size} />
      <meshStandardMaterial map={texture} transparent roughness={0.9} />
    </mesh>
  );
}
