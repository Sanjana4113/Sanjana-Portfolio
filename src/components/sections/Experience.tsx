import { Briefcase, Calendar, MapPin } from "lucide-react";
import { Section } from "@/components/Section";
import { Tag } from "@/components/Tag";
import { experience } from "@/data/profile";

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Where I've worked"
      intro="Hands-on industry experience building production web interfaces with modern frontend frameworks."
      className="bg-card/50"
    >
      <ol className="relative space-y-10 border-l border-border pl-6 sm:pl-10">
        {experience.map((job) => (
          <li key={`${job.company}-${job.period}`} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[calc(1.5rem+0.5rem+1px)] top-1.5 grid size-4 place-items-center rounded-full border-2 border-accent bg-background sm:-left-[calc(2.5rem+0.5rem+1px)]"
            />
            <article className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md sm:p-8">
              <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-display text-xl font-semibold">{job.role}</h3>
                  <p className="mt-1 font-medium text-accent">{job.company}</p>
                </div>
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
                  <Briefcase className="size-3.5" aria-hidden="true" />
                  {job.type}
                </span>
              </header>

              <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-subtle">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="size-4" aria-hidden="true" />
                  {job.period}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-4" aria-hidden="true" />
                  {job.location}
                </span>
              </p>

              <p className="mt-4 text-muted">{job.summary}</p>
              <ul className="mt-4 space-y-2.5">
                {job.achievements.map((item) => (
                  <li key={item.slice(0, 32)} className="flex gap-3 text-muted">
                    <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <ul aria-label="Technologies used" className="mt-6 flex flex-wrap gap-2">
                {job.stack.map((tech) => (
                  <li key={tech}>
                    <Tag>{tech}</Tag>
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
