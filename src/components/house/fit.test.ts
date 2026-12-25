import { centreOf, fitDistance, steadyFitDistance, type Box } from "./fit";
import { VIEWS } from "./views";
import { ZOOM, zoomBy } from "./zoom";

const cube: Box = { min: [-1, -1, -1], max: [1, 1, 1] };
const RIGHT_ANGLE = Math.PI / 2;

describe("fitDistance", () => {
  it("backs off until the nearest face fills a square view exactly", () => {
    // 90° view, no margin: the front face is 1 nearer, then needs 1 more to fit its half-width of 1.
    expect(fitDistance(cube, 0, 0, RIGHT_ANGLE, 1, 1)).toBeCloseTo(2);
  });

  it("gives a cube the same distance from each side", () => {
    const front = fitDistance(cube, 0, 0.3, 0.6, 1.5);
    expect(fitDistance(cube, RIGHT_ANGLE, 0.3, 0.6, 1.5)).toBeCloseTo(front);
  });

  it("needs more room on a narrow screen than a wide one", () => {
    expect(fitDistance(cube, 0.4, 0.9, 0.6, 0.5)).toBeGreaterThan(fitDistance(cube, 0.4, 0.9, 0.6, 2));
  });

  it("leaves more air with a bigger margin", () => {
    expect(fitDistance(cube, 0, 0.5, 0.6, 1, 1.3)).toBeGreaterThan(fitDistance(cube, 0, 0.5, 0.6, 1, 1));
  });
});

describe("steadyFitDistance", () => {
  const long: Box = { min: [-3, 0, -1], max: [3, 1, 1] };

  it("is far enough for every way the box can be turned", () => {
    const steady = steadyFitDistance(long, 0.9, 0.6, 1.5);
    for (let yaw = 0; yaw < 2 * Math.PI; yaw += 0.1) {
      expect(steady).toBeGreaterThanOrEqual(fitDistance(long, yaw, 0.9, 0.6, 1.5) - 1e-6);
    }
  });

  it("is never further than the worst single angle needs", () => {
    let worst = 0;
    for (let yaw = 0; yaw < Math.PI; yaw += 0.001) worst = Math.max(worst, fitDistance(long, yaw, 0.9, 0.6, 1.5));
    expect(steadyFitDistance(long, 0.9, 0.6, 1.5)).toBeLessThanOrEqual(worst + 1e-6);
  });
});

describe("zoomBy", () => {
  it("multiplies the zoom", () => {
    const zoom = { current: 1 };
    zoomBy(zoom, 0.8);
    expect(zoom.current).toBeCloseTo(0.8);
  });

  it("stops at the closest and furthest limits", () => {
    const zoom = { current: 1 };
    zoomBy(zoom, 0.001);
    expect(zoom.current).toBe(ZOOM.min);
    zoomBy(zoom, 1000);
    expect(zoom.current).toBe(ZOOM.max);
  });
});

describe("views", () => {
  const [house, ...parts] = VIEWS;

  it("starts with the whole house, centred on the scene's origin", () => {
    expect(house.id).toBe("house");
    centreOf(house.box).forEach((axis) => expect(axis).toBeCloseTo(0));
  });

  it.each(parts.map((part) => [part.label, part.box] as const))("keeps %s inside the whole house", (_, box) => {
    for (let axis = 0; axis < 3; axis++) {
      expect(box.min[axis]).toBeGreaterThanOrEqual(house.box.min[axis] - 1e-9);
      expect(box.max[axis]).toBeLessThanOrEqual(house.box.max[axis] + 1e-9);
    }
  });

  it("opens the whole house closer than its fit, and everything else at its fit", () => {
    expect(house.startZoom).toBeLessThan(1);
    for (const part of parts) expect(part.startZoom).toBe(1);
  });

  it("starts every view inside the zoom limits", () => {
    for (const { startZoom } of VIEWS) {
      expect(startZoom).toBeGreaterThan(ZOOM.min);
      expect(startZoom).toBeLessThan(ZOOM.max);
    }
  });

  it("gives every view a unique id", () => {
    expect(new Set(VIEWS.map(({ id }) => id)).size).toBe(VIEWS.length);
  });
});
