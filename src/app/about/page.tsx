import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Experience, skills and background.",
};

export default function AboutPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 px-4 py-12 sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">About</h1>
      <p className="text-muted">Experience and skills are coming in the next piece.</p>
    </main>
  );
}
