import Link from "next/link";

const phases = ["dawn", "day", "dusk", "night"] as const;

// Scene colours only: text here follows the sky (time of day), not light/dark mode.
export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <section className="relative flex flex-1 flex-col bg-linear-to-b from-sky-a to-sky-b px-4 py-10 text-scene-fg sm:px-6">
        <div className="flex flex-col gap-3">
          <p className="font-mono text-sm text-scene-accent">Lagos, Nigeria</p>
          <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">Welcome to my home.</h1>
          <p className="max-w-xl text-lg text-scene-muted">
            I&apos;m Dahunsi Oluwadabira, a full-stack developer. Look around, or head to{" "}
            <Link href="/work" className="underline underline-offset-4">
              my work
            </Link>
            .
          </p>
        </div>

        <div
          aria-hidden
          className="mt-8 flex flex-1 items-center justify-center rounded-3xl border border-dashed border-scene-muted/40 font-mono text-sm text-scene-muted"
        >
          house goes here
        </div>

        {/* Temporary: preview each scene palette */}
        <nav className="mt-6 flex flex-wrap gap-4 font-mono text-sm" aria-label="Preview time of day">
          <span className="text-scene-muted">preview:</span>
          {phases.map((phase) => (
            <Link key={phase} href={`/?time=${phase}`} className="text-scene-accent underline underline-offset-4">
              {phase}
            </Link>
          ))}
          <Link href="/" className="text-scene-accent underline underline-offset-4">
            live
          </Link>
        </nav>
      </section>
    </main>
  );
}
