import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected projects and case studies.",
};

export default function WorkPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 px-4 py-12 sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">Work</h1>
      <p className="text-muted">Projects and case studies are coming in the next piece.</p>
    </main>
  );
}
