import Link from "next/link";
import { Suspense } from "react";
import { MobileNav } from "@/components/MobileNav";
import { NavLinks, NavLinksFallback } from "@/components/NavLinks";

// Left sidebar from md up; on phones a single slim bar whose menu opens a side drawer.
export function SiteSidebar() {
  return (
    <aside className="sticky top-0 z-10 border-b border-border bg-background/85 backdrop-blur md:h-dvh md:w-56 md:shrink-0 md:border-r md:border-b-0">
      <div className="flex h-12 items-center gap-2 px-4 md:h-full md:flex-col md:items-stretch md:gap-8 md:py-6">
        <MobileNav />

        <Link href="/" className="font-mono text-sm font-medium tracking-tight md:px-3">
          dahunsi<span className="text-accent">.</span>
        </Link>

        <nav aria-label="Main" className="hidden md:flex md:flex-col md:gap-1">
          {/* usePathname suspends under Cache Components on unknown dynamic params; keeps the sidebar prerendered */}
          <Suspense fallback={<NavLinksFallback />}>
            <NavLinks />
          </Suspense>
        </nav>

        <a
          href="/cv.pdf"
          download="Dahunsi-Oluwadabira-CV.pdf"
          className="ml-auto rounded-full bg-accent px-3 py-1.5 text-center text-sm font-medium text-background transition-opacity hover:opacity-90 md:mt-auto md:ml-0 md:py-2"
        >
          Download CV
        </a>
      </div>
    </aside>
  );
}
