import { headers } from "next/headers";
import { weatherAt } from "@/lib/weather";

/**
 * The weather where the visitor is. Vercel works out the rough area from the connection and adds these headers,
 * so there is no location prompt and the browser sends nothing extra. Rounded to about 10 km before it goes any further.
 */
export async function GET() {
  const list = await headers();
  const rounded = (name: string) => {
    const value = list.get(name);
    return value === null ? NaN : Math.round(Number(value) * 10) / 10;
  };
  const latitude = rounded("x-vercel-ip-latitude");
  const longitude = rounded("x-vercel-ip-longitude");
  const known = Number.isFinite(latitude) && Number.isFinite(longitude);
  const weather = known ? await weatherAt(latitude, longitude) : null;

  let place = "Where you are";
  try {
    place = decodeURIComponent(list.get("x-vercel-ip-city") ?? "") || place;
  } catch {
    // A badly encoded city name isn't worth losing the weather over.
  }
  // Private: a shared cache must never hand one visitor's place to another.
  return Response.json(weather && { ...weather, place }, { headers: { "Cache-Control": "private, max-age=900" } });
}
