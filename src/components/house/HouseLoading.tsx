/** Shown while the 3D code downloads. Plain SVG, so it costs nothing extra to load. */
export function HouseLoading() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 text-scene-muted">
      <svg
        viewBox="0 0 64 56"
        className="h-16 w-16 motion-safe:animate-pulse"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path d="M6 26 32 6l26 20" />
        <path d="M12 22v28h40V22" />
        <path d="M27 50V36h10v14" />
      </svg>
      <p className="font-mono text-sm">Opening the door…</p>
    </div>
  );
}
