import { cacheLife } from "next/cache";
import type { Condition, Weather } from "@/lib/weather-types";

export const LAGOS = { latitude: 6.5, longitude: 3.4 };

/** Groups the World Meteorological Organization's weather codes into what the scene can show. */
export function conditionOf(code: number): Condition {
  if (code >= 95) return "storm";
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "snow";
  if (code >= 51) return "rain";
  if (code >= 2) return "cloudy";
  return "clear";
}

/** The weather now, from Open-Meteo (free, no key). Everyone in the same place shares one answer for 15 minutes. */
export async function weatherAt(latitude: number, longitude: number): Promise<Omit<Weather, "place"> | null> {
  "use cache";
  try {
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=weather_code,temperature_2m`,
      { signal: AbortSignal.timeout(5000) },
    );
    if (!response.ok) throw new Error(`Open-Meteo answered ${response.status}`);
    const { current } = await response.json();
    const temperature = Math.round(current.temperature_2m);
    if (!Number.isFinite(temperature) || !Number.isFinite(current.weather_code)) throw new Error("Unexpected answer");
    cacheLife({ stale: 900, revalidate: 900, expire: 3600 });
    return { condition: conditionOf(current.weather_code), temperature };
  } catch {
    // The house just shows a clear sky, and we ask again soon. A failed build over the weather would be silly.
    cacheLife({ stale: 60, revalidate: 60, expire: 3600 });
    return null;
  }
}
