/**
 * Sets `data-time` on <html> to dawn | day | dusk | night, based on the time in Lagos,
 * or on the visitor's own clock with ?place=here.
 * CSS reads that attribute to pick the colour palette.
 *
 * This function is serialised with .toString() into an inline <head> script,
 * so it must stay self-contained: no imports, no references to outside variables.
 *
 * Preview any phase with ?time=dawn|day|dusk|night
 * The client component passes `preview` and `place`; the inline script calls it with no
 * arguments and reads the URL itself.
 */
export function applyTimeOfDay(preview?: string | null, place?: string | null): void {
  const phases = ["dawn", "day", "dusk", "night"];
  const root = document.documentElement;

  if (preview === undefined) {
    const params = new URLSearchParams(window.location.search);
    preview = params.get("time");
    place = params.get("place");
  }
  if (preview && phases.includes(preview)) {
    root.dataset.time = preview;
    return;
  }

  // Lagos sits near the equator, so sunrise/sunset barely move during the year
  // (around 06:45 and 18:50), which makes fixed hour ranges good enough.
  // Elsewhere they are a fair guess, and simpler than working out each visitor's sunrise.
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: place === "here" ? undefined : "Africa/Lagos",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(new Date());

  const read = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  const hour = read("hour") + read("minute") / 60;

  let phase = "night";
  if (hour >= 6 && hour < 7.5) phase = "dawn";
  else if (hour >= 7.5 && hour < 17.5) phase = "day";
  else if (hour >= 17.5 && hour < 19.5) phase = "dusk";

  root.dataset.time = phase;
}
