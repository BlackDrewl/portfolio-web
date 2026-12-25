import { HOUSE } from "./layout";
import { yardSpot } from "./yard";

it("never rains indoors, and never past the edge of the yard", () => {
  const { width, depth, yard } = HOUSE;
  for (let i = 0; i < 600; i++) {
    const { x, z } = yardSpot(i);
    expect(Math.abs(x) > width / 2 || Math.abs(z) > depth / 2).toBe(true);
    expect(Math.abs(x)).toBeLessThanOrEqual(width / 2 + yard.margin);
    expect(z).toBeGreaterThanOrEqual(-depth / 2 - yard.margin);
    expect(z).toBeLessThanOrEqual(depth / 2 + yard.front);
  }
});
