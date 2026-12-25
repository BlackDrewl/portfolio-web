import { readFileSync } from "node:fs";

type Oklch = [lightness: number, chroma: number, hue: number];

const css = readFileSync("src/app/globals.css", "utf8");

function sceneColour(time: string, name: string): Oklch {
  const block = css.match(new RegExp(`:root\\[data-time="${time}"\\] \\{([^}]*)\\}`))?.[1] ?? "";
  const value = block.match(new RegExp(`--${name}: oklch\\(([^)]*)\\)`))?.[1];
  if (!value) throw new Error(`No --${name} for ${time}`);
  return value.split(" ").map(Number) as Oklch;
}

// OKLCH -> OKLab -> linear sRGB -> relative luminance, using the published OKLab matrices.
function luminance([L, C, h]: Oklch): number {
  const a = C * Math.cos((h * Math.PI) / 180);
  const b = C * Math.sin((h * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const clamp = (x: number) => Math.min(1, Math.max(0, x));
  return (
    0.2126 * clamp(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s) +
    0.7152 * clamp(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s) +
    0.0722 * clamp(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s)
  );
}

function contrast(a: Oklch, b: Oklch): number {
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (light + 0.05) / (dark + 0.05);
}

// 4.5:1 is the WCAG AA minimum for normal-size text.
describe.each(["dawn", "day", "dusk", "night"])("scene colours at %s", (time) => {
  const colour = (name: string) => sceneColour(time, name);

  it.each(["scene-fg", "scene-muted"])("keeps %s readable from the top of the sky to the bottom", (text) => {
    expect(contrast(colour(text), colour("sky-a"))).toBeGreaterThanOrEqual(4.5);
    expect(contrast(colour(text), colour("sky-b"))).toBeGreaterThanOrEqual(4.5);
  });

  it("keeps the selected button's label readable", () => {
    expect(contrast(colour("sky-a"), colour("scene-accent"))).toBeGreaterThanOrEqual(4.5);
  });
});
