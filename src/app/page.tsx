import Link from "next/link";

const phases = ["dawn", "day", "dusk", "night"] as const;

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <section className="flex flex-1 flex-col justify-end gap-6 bg-linear-to-b from-sky-a to-sky-b px-4 py-16 sm:px-6">
        <p className="font-mono text-sm text-accent">Lagos, Nigeria</p>
        <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">Dahunsi Oluwadabira</h1>
        <p className="max-w-xl text-lg text-muted">
          Full-stack developer building reliable, easy-to-use web products.
        </p>

        {/* Temporary: preview each palette */}
        <nav className="flex flex-wrap gap-4 font-mono text-sm" aria-label="Preview time of day">
          <span className="text-muted">preview:</span>
          {phases.map((phase) => (
            <Link key={phase} href={`/?time=${phase}`} className="text-accent underline underline-offset-4">
              {phase}
            </Link>
          ))}
          <Link href="/" className="text-accent underline underline-offset-4">
            live
          </Link>
        </nav>
      </section>
    </main>
  );
}
