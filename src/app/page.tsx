import { Suspense } from "react";
import { House } from "@/components/house/House";
import { ScenePickers } from "@/components/ScenePickers";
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
        className="relative flex min-h-[calc(100svh-3rem)] scroll-mt-12 flex-col bg-linear-to-b from-sky-a to-sky-b px-4 py-10 text-scene-fg [--focus:var(--scene-fg)] sm:px-6 md:min-h-svh md:scroll-mt-0"
      >
        <div className="flex flex-col gap-3">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">Welcome to my home.</h1>
          <p className="max-w-xl text-lg text-scene-muted">
            I&apos;m Dahunsi Oluwadabira, a Full-Stack Developer in Lagos, Nigeria. Look around, or scroll down to{" "}
            <a href="#work" className="font-semibold text-scene-fg underline decoration-scene-accent decoration-2 underline-offset-4">
              My Work
            </a>
            .
          </p>
        </div>

        <House />

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
          <Suspense fallback={null}>
            <ScenePickers />
          </Suspense>
          <p className="text-sm text-scene-muted">
            Drag to turn the house,{" "}
            <span className="pointer-coarse:hidden">ctrl+scroll to zoom</span>
            <span className="hidden pointer-coarse:inline">pinch to zoom</span>
          </p>
        </div>
      </section>

      <WorkSection />
      <AboutSection />
      <ContactSection />
    </main>
  );
}
