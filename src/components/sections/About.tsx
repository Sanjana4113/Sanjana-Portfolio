import Image from "next/image";
import { Section } from "@/components/Section";
import { about } from "@/data/profile";
import { site } from "@/data/site";

export function About() {
  return (
    <Section id="about" eyebrow="About me" title="Developer, student and lifelong learner">
      <div className="grid items-start gap-10 md:grid-cols-[260px_1fr] lg:grid-cols-[300px_1fr] lg:gap-14">
        <div className="relative mx-auto w-full max-w-[260px] md:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -inset-3 -z-10 rounded-3xl bg-gradient-to-br from-accent/30 via-fuchsia-500/15 to-transparent blur-2xl"
          />
          <Image
            src={site.photoPath}
            alt={`Portrait of ${site.name}`}
            width={640}
            height={799}
            sizes="(min-width: 1024px) 300px, 260px"
            className="aspect-[4/5] w-full rounded-2xl border border-border object-cover object-top shadow-lg"
          />
        </div>

        <div>
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>

          <dl aria-label="Quick facts" className="mt-8 grid gap-3 sm:grid-cols-2 sm:[&>*:last-child:nth-child(odd)]:col-span-2">
            {about.facts.map((fact) => (
              <div key={fact.label} className="rounded-xl border border-border bg-card px-4 py-3 shadow-sm">
                <dt className="text-xs font-medium uppercase tracking-wide text-subtle">{fact.label}</dt>
                <dd className="mt-1 text-sm font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
