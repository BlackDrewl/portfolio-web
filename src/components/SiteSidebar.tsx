import Link from "next/link";
import { Suspense } from "react";
import { NavLinks, NavLinksFallback } from "@/components/NavLinks";

// Left sidebar from md up; a compact top bar on phones, where a sidebar would take half the screen.
export function SiteSidebar() {
  return (
    <aside className="sticky top-0 z-10 border-b border-border bg-background/85 backdrop-blur md:h-dvh md:w-56 md:shrink-0 md:border-r md:border-b-0">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2 md:h-full md:flex-col md:flex-nowrap md:items-stretch md:justify-start md:gap-8 md:py-6">
        <Link href="/" className="font-mono text-sm font-medium tracking-tight md:px-3">
          dahunsi<span className="text-accent">.</span>
        </Link>

        <nav aria-label="Main" className="order-last -mx-3 flex w-full md:order-none md:mx-0 md:flex-col md:gap-1">
          {/* usePathname suspends under Cache Components on unknown dynamic params; keeps the sidebar prerendered */}
          <Suspense fallback={<NavLinksFallback />}>
            <NavLinks />
          </Suspense>
        </nav>

        <a
          href="/cv.pdf"
          download="Dahunsi-Oluwadabira-CV.pdf"
          className="rounded-full bg-accent px-3 py-1.5 text-center text-sm font-medium text-background transition-opacity hover:opacity-90 md:mt-auto md:py-2"
        >
          Download CV
        </a>
      </div>
    </aside>
  );
}
