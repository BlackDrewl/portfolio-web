import Link from "next/link";
import { MobileNav } from "@/components/MobileNav";
import { NavLinks } from "@/components/NavLinks";
import { SidebarToggle } from "@/components/SidebarToggle";

// Left sidebar from md up (collapsible to a rail); on phones a slim bar whose menu opens a drawer.
export function SiteSidebar() {
  return (
    <aside
      id="site-sidebar"
      className="sticky top-0 z-10 border-b border-border bg-background/85 backdrop-blur md:h-dvh md:w-48 md:shrink-0 md:border-r md:border-b-0 md:transition-[width] md:duration-200 md:sidebar-closed:w-14 motion-reduce:transition-none"
    >
      <div className="flex h-12 items-center gap-2 px-4 md:h-full md:flex-col md:items-stretch md:gap-8 md:py-6 md:sidebar-closed:items-center md:sidebar-closed:px-2">
        <MobileNav />

        <div className="flex items-center md:justify-between">
          <Link href="/#home" className="font-mono text-sm font-medium tracking-tight md:px-3 md:sidebar-closed:hidden">
            dahunsi<span className="text-accent">.</span>
          </Link>
          <SidebarToggle />
        </div>

        <nav aria-label="Main" className="hidden md:flex md:flex-col md:gap-1 md:sidebar-closed:hidden">
          <NavLinks />
        </nav>

        <a
          href="/cv.pdf"
          download="Dahunsi-Oluwadabira-CV.pdf"
          className="press relative ml-auto rounded-full bg-accent px-3 py-1.5 text-center text-sm font-medium text-background after:absolute after:-inset-1.5 md:after:hidden hover:opacity-90 md:mt-auto md:ml-0 md:py-2 md:sidebar-closed:hidden"
        >
          Download CV
        </a>

        <a
          href="/cv.pdf"
          download="Dahunsi-Oluwadabira-CV.pdf"
          aria-label="Download CV"
          title="Download CV"
          className="press mt-auto hidden size-9 items-center justify-center rounded-full bg-accent text-background hover:opacity-90 md:sidebar-closed:flex"
        >
          <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </aside>
  );
}
