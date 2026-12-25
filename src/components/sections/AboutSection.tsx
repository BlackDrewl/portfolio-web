import { Section } from "@/components/sections/Section";
import { about, education, roles } from "@/content/experience";
import { skillGroups } from "@/content/skills";

export function AboutSection() {
  return (
    <Section id="about" title="About" intro={about}>
      <div className="flex flex-col gap-4">
        <h3 className="text-xl font-semibold tracking-tight text-accent">Experience</h3>
        <ol className="flex flex-col divide-y divide-border border-y border-border">
          {roles.map(({ title, org, period, line }) => (
            <li key={`${org}-${period}`} className="grid gap-1 py-5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-x-6">
              <p className="font-mono text-xs text-muted sm:row-span-2 sm:pt-1">{period}</p>
              <h4 className="font-semibold">
                {org} <span className="font-normal text-muted">· {title}</span>
              </h4>
              <p className="max-w-[70ch] text-pretty text-muted">{line}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="flex flex-col gap-4">
        <h3 className="text-xl font-semibold tracking-tight text-accent">Education</h3>
        <p className="border-y border-border py-5">
          <span className="font-semibold">{education.school}</span>
          <span className="text-muted"> · {education.degree}</span>
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <h3 className="text-xl font-semibold tracking-tight text-accent">Skills</h3>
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
