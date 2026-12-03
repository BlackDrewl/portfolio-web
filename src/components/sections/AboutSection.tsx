import { Section } from "@/components/sections/Section";
import { about, education, roles } from "@/content/experience";
import { skillGroups } from "@/content/skills";

export function AboutSection() {
  return (
    <Section id="about" title="About" intro={about}>
      <div className="flex flex-col gap-4">
        <h3 className="font-mono text-sm text-accent">Experience</h3>
        <ol className="flex flex-col divide-y divide-border border-y border-border">
          {roles.map(({ title, org, period, points }) => (
            <li key={`${org}-${period}`} className="grid gap-4 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12">
              <div className="flex flex-col gap-1">
                <h4 className="text-xl font-semibold tracking-tight">{org}</h4>
                <p className="text-sm text-muted">
                  {title} · {period}
                </p>
              </div>
              <ul className="flex list-disc flex-col gap-2 pl-5 text-muted marker:text-accent">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>

      <div className="flex flex-col gap-4">
        <h3 className="font-mono text-sm text-accent">Education</h3>
        <p className="border-y border-border py-5">
          <span className="font-semibold">{education.school}</span>
          <span className="text-muted"> · {education.degree}</span>
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <h3 className="font-mono text-sm text-accent">Skills</h3>
        <dl className="flex flex-col divide-y divide-border border-y border-border">
          {skillGroups.map(({ title, skills }) => (
            <div key={title} className="grid gap-3 py-5 sm:grid-cols-[10rem_1fr] sm:items-center">
              <dt className="text-sm text-muted">{title}</dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <li key={skill} className="rounded-full border border-border px-3 py-1 font-mono text-xs">
                      {skill}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
