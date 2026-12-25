import type { Condition, Weather } from "@/lib/weather-types";

const WORDS: Record<Condition, string> = {
  clear: "clear",
  cloudy: "cloudy",
  rain: "raining",
  storm: "stormy",
  snow: "snowing",
};

/** Says in words what the scene shows. The link is Open-Meteo's condition for using its data. */
export function WeatherCaption({ weather }: { weather: Weather | null }) {
  if (!weather) return null;
  return (
    <p className="pointer-events-none absolute top-0 left-0 rounded-xl bg-sky-a/80 px-3 py-1.5 text-sm text-scene-muted backdrop-blur-sm">
      <span className="text-scene-fg">
        {weather.place}: {weather.temperature}°C, {WORDS[weather.condition]}
      </span>
      <br />
      <a
        href="https://open-meteo.com/"
        target="_blank"
        rel="noreferrer"
        className="pointer-events-auto text-xs underline underline-offset-2"
      >
        Weather by Open-Meteo
      </a>
    </p>
  );
}
