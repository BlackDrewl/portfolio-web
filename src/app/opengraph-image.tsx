import { ImageResponse } from "next/og";

export const alt = "Dahunsi Oluwadabira, full-stack developer in Lagos. Welcome to my home.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The card shown when the site is shared on WhatsApp, LinkedIn and the like. Built once at build time. */
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 72,
          padding: "0 96px",
          // The dusk sky from the site.
          backgroundImage: "linear-gradient(180deg, #3b2766 0%, #8a4a6a 55%, #d9814f 100%)",
          color: "#fdf8f2",
        }}
      >
        <svg
          width="220"
          height="192"
          viewBox="0 0 64 56"
          fill="none"
          stroke="#ffd99a"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <path d="M6 26 32 6l26 20" />
          <path d="M12 22v28h40V22" />
          <path d="M27 50V36h10v14" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 30, letterSpacing: 2, color: "#ffd99a" }}>LAGOS, NIGERIA</div>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>Dahunsi Oluwadabira</div>
          <div style={{ fontSize: 40, color: "#f3e3d6" }}>Full-stack developer</div>
          <div style={{ fontSize: 30, marginTop: 24, color: "#f3e3d6" }}>Welcome to my home.</div>
        </div>
      </div>
    ),
    size,
  );
}
