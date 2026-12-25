"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const sections = [
  { id: "home", label: "Home" },
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact me" },
] as const;

type SectionId = (typeof sections)[number]["id"];

const base = "press rounded-lg px-3 py-2 text-sm max-md:py-3 max-md:text-base";

// Current = the last section whose top has passed 40% down the screen.
// The bottom-of-page check covers Contact, which is too short to ever reach that line.
function useActiveSection(): SectionId {
  const [active, setActive] = useState<SectionId>("home");

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let current: SectionId = "home";
      for (const { id } of sections) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= line) current = id;
      }
      setActive(atBottom ? sections[sections.length - 1].id : current);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return active;
}

export function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const section = useActiveSection();
  // Case studies have none of the home page's sections to scroll through.
  const active = usePathname().startsWith("/work/") ? "work" : section;

  return sections.map(({ id, label }) => (
    <Link
      key={id}
      href={`/#${id}`}
      onClick={onNavigate}
      aria-current={active === id ? "location" : undefined}
      className={`${base} ${active === id ? "bg-border/60 text-foreground" : "text-muted hover:text-foreground"}`}
    >
      {label}
    </Link>
  ));
}
