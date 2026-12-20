import { Award, GraduationCap, HeartHandshake, Languages } from "lucide-react";
import { Section } from "@/components/Section";
import { certificates, education, languages, volunteering } from "@/data/background";

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Education & achievements">
      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <ol className="space-y-5">
          {education.map((item) => (
            <li key={item.degree}>
              <article className="flex gap-5 rounded-2xl border border-border bg-card p-6 shadow-sm">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                  <GraduationCap className="size-6" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                    <h3 className="font-display text-lg font-semibold leading-snug">{item.degree}</h3>
                    <p className="shrink-0 text-sm text-subtle">{item.period}</p>
                  </div>
                  <p className="mt-1 font-medium text-accent">
                    {item.school}
                    <span className="font-normal text-subtle"> · {item.location}</span>
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.current ? (
                      <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                        In progress
                      </span>
                    ) : null}
                    {item.grade ? (
                      <span className="rounded-full bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent">
                        {item.grade}
                      </span>
                    ) : null}
                  </div>
                  <ul className="mt-3 space-y-1.5">
                    {item.details.map((detail) => (
                      <li key={detail} className="text-sm leading-relaxed text-muted">
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </li>
          ))}
        </ol>

        <div className="space-y-5">
          <section aria-labelledby="certificates-heading" className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <h3 id="certificates-heading" className="flex items-center gap-2 font-display text-lg font-semibold">
              <Award className="size-5 text-accent" aria-hidden="true" />
              Publications & achievements
            </h3>
            <ul className="mt-4 space-y-4">
              {certificates.map((cert) => (
                <li key={cert.title} className="flex gap-4">
                  <span className="w-11 shrink-0 font-mono text-sm text-subtle">{cert.year}</span>
                  <div>
                    <p className="font-medium">{cert.title}</p>
                    <p className="text-sm text-muted">{cert.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="languages-heading" className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <h3 id="languages-heading" className="flex items-center gap-2 font-display text-lg font-semibold">
              <Languages className="size-5 text-accent" aria-hidden="true" />
              Languages
            </h3>
            <ul className="mt-4 space-y-4">
              {languages.map((language) => (
                <li key={language.name}>
                  <div className="flex items-baseline justify-between gap-4 text-sm">
                    <span className="font-medium">{language.name}</span>
                    <span className="text-subtle">{language.level}</span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label={`${language.name} proficiency`}
                    aria-valuenow={language.proficiency}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="mt-2 h-1.5 overflow-hidden rounded-full bg-border"
                  >
                    <div className="h-full rounded-full bg-accent" style={{ width: `${language.proficiency}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="volunteering-heading" className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <h3 id="volunteering-heading" className="flex items-center gap-2 font-display text-lg font-semibold">
              <HeartHandshake className="size-5 text-accent" aria-hidden="true" />
              Volunteering
            </h3>
            <div className="mt-4 flex gap-4">
              <span className="w-11 shrink-0 font-mono text-sm text-subtle">{volunteering.year}</span>
              <div>
                <p className="font-medium">{volunteering.title}</p>
                <p className="text-sm text-muted">{volunteering.detail}</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </Section>
  );
}
