"use client";

import { useEffect, useState } from "react";
import type { Weather } from "@/lib/weather-types";

const REFRESH = 15 * 60_000;

/** The weather in Lagos, or where the visitor is. Null until it arrives, or if it can't be found. */
export function useWeather(here: boolean): Weather | null {
  const [weather, setWeather] = useState<Weather | null>(null);

  useEffect(() => {
    // Switching place quickly must not let the slower, older answer win.
    const controller = new AbortController();
    const load = () =>
      fetch(here ? "/api/weather/here" : "/api/weather", { signal: controller.signal })
        .then((response) => (response.ok ? response.json() : null))
        .then(setWeather)
        .catch(() => {
          if (!controller.signal.aborted) setWeather(null);
        });
    load();
    const id = setInterval(load, REFRESH);
    return () => {
      controller.abort();
      clearInterval(id);
    };
  }, [here]);

  return weather;
}
