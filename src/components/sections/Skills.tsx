import { BrainCircuit, Code2, Database, LayoutTemplate, Sparkles, Wrench, type LucideIcon } from "lucide-react";
import { Section } from "@/components/Section";
import { skillGroups, type SkillGroup } from "@/data/background";

const icons: Record<SkillGroup["icon"], LucideIcon> = {
  code: Code2,
  layout: LayoutTemplate,
  database: Database,
  brain: BrainCircuit,
  wrench: Wrench,
  sparkles: Sparkles,
};

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="My toolkit"
      intro="Technologies I use to design, build and ship software, from the interface down to the data layer."
      className="bg-card/50"
    >
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => {
          const Icon = icons[group.icon];
          return (
            <li
              key={group.title}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-colors hover:border-accent/40"
            >
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-lg bg-accent-soft text-accent">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-semibold">{group.title}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-border bg-background px-3 py-1.5 text-sm text-foreground/90"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
