"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact me" },
] as const;

const base = "rounded-full px-3 py-1.5 text-sm transition-colors md:rounded-lg md:py-2";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

function Links({ pathname }: { pathname: string | null }) {
  return links.map(({ href, label }) => {
    const active = pathname !== null && isActive(pathname, href);
    return (
      <Link
        key={href}
        href={href}
        aria-current={active ? "page" : undefined}
        className={`${base} ${active ? "bg-border/60 text-foreground" : "text-muted hover:text-foreground"}`}
      >
        {label}
      </Link>
    );
  });
}

export function NavLinks() {
  return <Links pathname={usePathname()} />;
}

// Separate export rather than NavLinks.Static: properties on a client component don't cross to the server.
export function NavLinksFallback() {
  return <Links pathname={null} />;
}
