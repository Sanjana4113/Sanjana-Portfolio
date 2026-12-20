import { Section } from "@/components/Section";
import { about } from "@/data/profile";

export function About() {
  return (
    <Section id="about" eyebrow="About me" title="Developer, student and lifelong learner">
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-5 text-lg leading-relaxed text-muted">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>

        <aside aria-label="Quick facts" className="h-fit rounded-2xl border border-border bg-card p-6 shadow-sm">
          <h3 className="font-display text-lg font-semibold">Quick facts</h3>
          <dl className="mt-4 divide-y divide-border">
            {about.facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-0.5 py-3 sm:flex-row sm:justify-between sm:gap-6">
                <dt className="text-sm text-subtle">{fact.label}</dt>
                <dd className="text-sm font-medium sm:text-right">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </Section>
  );
}
