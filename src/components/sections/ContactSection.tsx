import { Section } from "@/components/sections/Section";
import { EMAIL } from "@/content/contact";

const channels = [
  { label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  { label: "GitHub", value: "github.com/BlackDrewl", href: "https://github.com/BlackDrewl" },
] as const;

export function ContactSection() {
  return (
    <Section
      id="contact"
      title="Contact me"
      intro="Open to full-time, contract and remote roles. Available to start immediately. Based in Lagos, Nigeria (WAT, UTC+1)."
    >
      <ul className="flex flex-col divide-y divide-border border-y border-border">
        {channels.map(({ label, value, href }) => (
          <li key={label}>
            <a
              href={href}
              {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
              className="grid gap-1 py-5 transition-colors hover:text-accent sm:grid-cols-[10rem_minmax(0,1fr)] sm:items-baseline sm:gap-x-6"
            >
              <span className="text-sm text-muted">{label}</span>
              <span className="text-xl font-medium break-words sm:text-2xl">{value}</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
