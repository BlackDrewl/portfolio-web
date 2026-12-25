import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, caseStudyFor } from "@/content/case-studies";
import { projects } from "@/content/projects";

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

const find = (slug: string) => {
  const study = caseStudyFor(slug);
  const project = projects.find((p) => p.slug === slug);
  return study && project ? { study, project } : null;
};

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const found = find((await params).slug);
  if (!found) return {};
  const { name, summary, slug } = found.project;
  return {
    title: name,
    description: summary,
    // Setting any of these replaces the home page's whole set, so the shared image has to be named again.
    openGraph: { type: "article", title: name, description: summary, url: `/work/${slug}`, images: "/opengraph-image" },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const found = find((await params).slug);
  if (!found) notFound();
  const { study, project } = found;
  const next = caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length];
  const nextName = projects.find((p) => p.slug === next.slug)?.name;

  return (
    <main className="flex w-full max-w-5xl flex-1 flex-col gap-14 px-4 py-10 sm:px-6">
      <header className="flex flex-col gap-6">
        <Link href="/#work" className="w-fit text-sm text-accent underline underline-offset-4 pointer-coarse:py-3">
          Back to all work
        </Link>
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">{project.name}</h1>
          <p className="text-muted">
            {project.role} · {project.period}
          </p>
        </div>
        <p className="max-w-[60ch] text-xl text-pretty">{study.intro}</p>
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="press w-fit rounded-full bg-accent px-5 py-2.5 font-medium text-background hover:opacity-90"
          >
            Open the site
          </a>
        )}
        {project.preview && (
          <Image
            src={project.preview}
            alt={`The first screen of ${project.name}`}
            placeholder="blur"
            preload
            sizes="(min-width: 1024px) 61rem, 100vw"
            className="mt-4 rounded-2xl border border-border"
          />
        )}
      </header>

      {study.decisions.map(({ title, body, code }) => (
        <section key={title} className="flex flex-col gap-4">
          <h2 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">{title}</h2>
          {body.map((paragraph) => (
            <p key={paragraph} className="max-w-[65ch] text-lg text-pretty text-muted">
              {paragraph}
            </p>
          ))}
          {code && (
            <figure className="mt-2 flex min-w-0 flex-col gap-2">
              <figcaption className="font-mono text-xs text-muted">{code.file}</figcaption>
              {/* Focusable, so a keyboard can scroll it when the code is wider than the screen. */}
              <pre
                tabIndex={0}
                aria-label={`Code from ${code.file}`}
                role="region"
                className="overflow-x-auto rounded-xl border border-border bg-surface p-4 font-mono text-sm leading-relaxed"
              >
                <code>{code.text}</code>
              </pre>
            </figure>
          )}
        </section>
      ))}

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Still to do</h2>
        {study.open.map((paragraph) => (
          <p key={paragraph} className="max-w-[65ch] text-lg text-pretty text-muted">
            {paragraph}
          </p>
        ))}
      </section>

      <footer className="flex flex-col gap-6 border-t border-border pt-8">
        <ul aria-label="Tech stack" className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li key={tech} className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted">
              {tech}
            </li>
          ))}
        </ul>
        <p className="text-lg">
          Next:{" "}
          <Link href={`/work/${next.slug}`} className="font-semibold text-accent underline underline-offset-4">
            {nextName}
          </Link>
        </p>
      </footer>
    </main>
  );
}
