import { Suspense } from "react";
import { TimePicker } from "@/components/TimePicker";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { WorkSection } from "@/components/sections/WorkSection";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      {/* Scene colours only: text here follows the sky (time of day), not light/dark mode. */}
      <section
        id="home"
        aria-label="Welcome"
        className="relative flex min-h-[calc(100dvh-3rem)] scroll-mt-12 flex-col bg-linear-to-b from-sky-a to-sky-b px-4 py-10 text-scene-fg sm:px-6 md:min-h-dvh md:scroll-mt-0"
      >
        <div className="flex flex-col gap-3">
          <p className="font-mono text-sm text-scene-accent">Lagos, Nigeria</p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">Welcome to my home.</h1>
          <p className="max-w-xl text-lg text-scene-muted">
            I&apos;m Dahunsi Oluwadabira, a full-stack developer. Look around, or scroll down to{" "}
            <a href="#work" className="font-semibold text-scene-fg underline decoration-scene-accent decoration-2 underline-offset-4">
              my work
            </a>
            .
          </p>
        </div>

        <div
          aria-hidden
          className="mt-8 flex flex-1 items-center justify-center rounded-3xl border border-dashed border-scene-muted/40 font-mono text-sm text-scene-muted"
        >
          house goes here
        </div>

        <div className="mt-6">
          <Suspense fallback={null}>
            <TimePicker />
          </Suspense>
        </div>
      </section>

      <WorkSection />
      <AboutSection />
      <ContactSection />
    </main>
  );
}
