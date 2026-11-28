import { Section } from "@/components/sections/Section";
import { skillGroups } from "@/content/skills";

export function AboutSection() {
  return (
    <Section id="about" title="About" intro="What I build with. Experience is coming next.">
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
