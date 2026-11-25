import type { Metadata } from "next";
import { projects, type Project, type ProjectStatus } from "@/content/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected projects: internal banking tools, client websites and what's coming next.",
};

const sections: { status: ProjectStatus; title: string }[] = [
  { status: "current", title: "Now" },
  { status: "live", title: "Shipped" },
  { status: "soon", title: "Coming soon" },
];

export default function WorkPage() {
  return (
    <main className="flex flex-1 flex-col gap-14 px-4 py-12 sm:px-6">
      <header className="flex max-w-2xl flex-col gap-3">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Work</h1>
        <p className="text-lg text-muted">
          Banking tools I&apos;m building now, sites I&apos;ve shipped for real clients, and something I&apos;m
          building from scratch.
        </p>
      </header>

      {sections.map(({ status, title }) => (
        <section key={status} aria-labelledby={`work-${status}`} className="flex flex-col gap-4">
          <h2 id={`work-${status}`} className="font-mono text-sm text-accent">
            {title}
          </h2>
          <ul className="flex flex-col divide-y divide-border border-y border-border">
            {projects
              .filter((p) => p.status === status)
              .map((project) => (
                <ProjectRow key={project.slug} project={project} />
              ))}
          </ul>
        </section>
      ))}
    </main>
  );
}

function ProjectRow({ project }: { project: Project }) {
  const { name, role, period, summary, highlights, stack, url } = project;

  return (
    <li className="grid gap-4 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12">
      <div className="flex flex-col gap-1">
        <h3 className="text-2xl font-semibold tracking-tight">{name}</h3>
        <p className="text-sm text-muted">
          {role} · {period}
        </p>
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="mt-2 w-fit text-sm text-accent underline underline-offset-4"
          >
            {new URL(url).hostname} ↗
          </a>
        )}
      </div>

      <div className="flex flex-col gap-4">
        <p className="text-lg">{summary}</p>
        {highlights.length > 0 && (
          <ul className="flex list-disc flex-col gap-2 pl-5 text-muted marker:text-accent">
            {highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}
        <ul aria-label="Tech stack" className="flex flex-wrap gap-2">
          {stack.map((tech) => (
            <li key={tech} className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted">
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
