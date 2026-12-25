import { LAGOS, weatherAt } from "@/lib/weather";

export async function GET() {
  const weather = await weatherAt(LAGOS.latitude, LAGOS.longitude);
  return Response.json(weather && { ...weather, place: "Lagos" });
}
