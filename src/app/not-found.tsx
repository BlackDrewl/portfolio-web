import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col justify-center gap-4 px-4 py-16 sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">There&apos;s no room here.</h1>
      <p className="max-w-[55ch] text-lg text-muted">
        This page doesn&apos;t exist, or it has moved. The rest of the house is still standing.
      </p>
      <Link href="/#home" className="w-fit text-accent underline underline-offset-4 pointer-coarse:py-3">
        Go back home
      </Link>
    </main>
  );
}
