import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact me",
  description: "Get in touch with Dahunsi Oluwadabira.",
};

const channels = [
  { label: "Email", value: "dahunsidabira@gmail.com", href: "mailto:dahunsidabira@gmail.com" },
  { label: "GitHub", value: "github.com/BlackDrewl", href: "https://github.com/BlackDrewl" },
] as const;

export default function ContactPage() {
  return (
    <main className="flex flex-1 flex-col gap-8 px-4 py-12 sm:px-6">
      <div className="flex flex-col gap-3">
        <h1 className="text-4xl font-semibold tracking-tight">Contact me</h1>
        <p className="max-w-xl text-muted">
          Open to full-time roles, internships and freelance work. Based in Lagos, Nigeria (WAT, UTC+1).
        </p>
      </div>

      <ul className="flex flex-col divide-y divide-border border-y border-border">
        {channels.map(({ label, value, href }) => (
          <li key={label}>
            <a
              href={href}
              {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
              className="flex items-baseline justify-between gap-4 py-4 transition-colors hover:text-accent"
            >
              <span className="font-mono text-sm text-muted">{label}</span>
              <span className="text-lg">{value}</span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
