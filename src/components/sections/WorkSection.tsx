import Image from "next/image";
import Link from "next/link";
import { caseStudyFor } from "@/content/case-studies";
import { projects, type Project, type ProjectStatus } from "@/content/projects";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { Section } from "@/components/sections/Section";

const groups: { status: ProjectStatus; title: string }[] = [
  { status: "current", title: "Now" },
  { status: "live", title: "Shipped" },
  { status: "soon", title: "Coming soon" },
];

export function WorkSection() {
  return (
    <Section
      id="work"
      title="Work"
      intro="Banking tools I'm building now, sites I've shipped for real clients, and something I'm building from scratch."
    >
      {groups.map(({ status, title }) => (
        <div key={status} className="flex flex-col gap-4">
          <h3 className="text-xl font-semibold tracking-tight text-accent">{title}</h3>
          <ul className="flex flex-col gap-6">
            {projects
              .filter((p) => p.status === status)
              .map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
          </ul>
        </div>
      ))}
      <RevealOnScroll />
    </Section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const { slug, name, role, period, summary, highlights, stack, url, preview } = project;

  return (
    <li
      data-reveal-card
      className="grid gap-4 rounded-2xl border border-border bg-surface p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12"
    >
      <div className="flex flex-col gap-1">
        <h4 className="text-2xl font-semibold tracking-tight">{name}</h4>
        <p className="text-sm text-muted">
          {role} · {period}
        </p>
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="mt-2 w-fit text-sm text-accent pointer-coarse:py-3 underline underline-offset-4"
          >
            {new URL(url).hostname} ↗
          </a>
        )}
        {url && preview && (
          // The hostname link above already names the site, so this copy is skipped by keyboard and screen readers.
          <a href={url} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden className="group mt-4 block">
            <Image
              src={preview}
              alt=""
              placeholder="blur"
              sizes="(min-width: 1024px) 30vw, 90vw"
              className="rounded-lg border border-border transition-transform duration-300 group-hover:-translate-y-1"
            />
          </a>
        )}
      </div>

      <div className="flex flex-col gap-4">
        <p className="max-w-[60ch] text-lg text-pretty">{summary}</p>
        {highlights.length > 0 && (
          <ul className="flex max-w-[70ch] list-disc flex-col gap-2 pl-5 text-pretty text-muted marker:text-accent">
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
        {caseStudyFor(slug) && (
          <Link
            href={`/work/${slug}`}
            className="mt-2 w-fit font-medium text-accent underline underline-offset-4 pointer-coarse:py-3"
          >
            How I built {name}
          </Link>
        )}
      </div>
    </li>
  );
}
