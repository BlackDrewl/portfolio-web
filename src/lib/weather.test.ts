/** @jest-environment node */
import { conditionOf, weatherAt } from "./weather";

jest.mock("next/cache", () => ({ cacheLife: jest.fn() }));

it.each([
  [0, "clear"],
  [1, "clear"],
  [3, "cloudy"],
  [45, "cloudy"],
  [51, "rain"],
  [67, "rain"],
  [71, "snow"],
  [77, "snow"],
  [80, "rain"],
  [82, "rain"],
  [86, "snow"],
  [95, "storm"],
  [99, "storm"],
])("shows weather code %i as %s", (code, condition) => {
  expect(conditionOf(code)).toBe(condition);
});

describe("asking for the weather", () => {
  const answer = (body: unknown, ok = true) => {
    global.fetch = jest.fn(async () => ({ ok, json: async () => body }) as Response);
  };

  it("rounds the temperature", async () => {
    answer({ current: { weather_code: 61, temperature_2m: 28.6 } });
    expect(await weatherAt(6.5, 3.4)).toEqual({ condition: "rain", temperature: 29 });
  });

  it("gives up quietly when the service is down or makes no sense", async () => {
    answer({}, false);
    expect(await weatherAt(6.5, 3.4)).toBeNull();
    answer({ current: {} });
    expect(await weatherAt(6.5, 3.4)).toBeNull();
  });
});
