import Link from "next/link";
import { Suspense } from "react";
import { NavLinks, NavLinksFallback } from "@/components/NavLinks";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/85 backdrop-blur">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2 sm:h-14 sm:flex-nowrap sm:px-6 sm:py-0">
        <Link href="/" className="font-mono text-sm font-medium tracking-tight">
          dahunsi<span className="text-accent">.</span>
        </Link>

        {/* Second row on phones so the CV button never gets squeezed out */}
        <nav aria-label="Main" className="order-last -mx-3 flex w-full sm:order-none sm:mx-0 sm:ml-auto sm:w-auto">
          {/* usePathname suspends under Cache Components on unknown dynamic params; keeps the header prerendered */}
          <Suspense fallback={<NavLinksFallback />}>
            <NavLinks />
          </Suspense>
        </nav>

        <a
          href="/cv.pdf"
          download="Dahunsi-Oluwadabira-CV.pdf"
          className="rounded-full bg-accent px-3 py-1.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          Download CV
        </a>
      </div>
    </header>
  );
}
