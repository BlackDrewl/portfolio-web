import { HOUSE } from "./layout";

const { width, depth, yard } = HOUSE;

/** Repeatable scatter, so a drop's place depends only on its number. */
export const scatter = (i: number, salt: number) => {
  const value = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return value - Math.floor(value);
};

/** A spot on the yard, outside the walls. */
export function yardSpot(i: number): { x: number; z: number } {
  const halfX = width / 2 + yard.margin;
  const back = -depth / 2 - yard.margin;
  const front = depth / 2 + yard.front;
  for (let attempt = 0; ; attempt++) {
    const x = (scatter(i, attempt * 2) * 2 - 1) * halfX;
    const z = back + scatter(i, attempt * 2 + 1) * (front - back);
    if (Math.abs(x) > width / 2 + 0.05 || Math.abs(z) > depth / 2 + 0.05) return { x, z };
  }
}
