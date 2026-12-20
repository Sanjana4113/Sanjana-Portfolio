import { ArrowUpRight, BrainCircuit, Code2, Cpu, Globe, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { GitHubIcon } from "@/components/Icons";
import { Tag } from "@/components/Tag";
import type { Project, ProjectCategory } from "@/data/projects";

const categoryIcon: Record<ProjectCategory, LucideIcon> = {
  Web: Globe,
  "AI & ML": BrainCircuit,
  IoT: Cpu,
  "Java & Tools": Code2,
};

const cardFocus =
  "has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-ring";

/** Links the title to the live website; the link's ::after stretches over the whole card. */
function ProjectTitle({ project, className }: { project: Project; className: string }) {
  if (!project.demo) return <h3 className={className}>{project.title}</h3>;
  return (
    <h3 className={className}>
      <a
        href={project.demo}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:outline-none"
      >
        {project.title}
        <ArrowUpRight
          className="size-4 shrink-0 text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
          aria-hidden="true"
        />
        <span className="sr-only">(opens live website)</span>
      </a>
    </h3>
  );
}

function PillLink({
  href,
  label,
  primary = false,
  children,
}: {
  href: string;
  label: string;
  primary?: boolean;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`relative z-10 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
        primary
          ? "bg-accent text-white hover:bg-accent-strong dark:text-background"
          : "border border-border bg-card hover:border-accent hover:text-accent"
      }`}
    >
      {children}
    </a>
  );
}

function ProjectLinks({ project, className = "" }: { project: Project; className?: string }) {
  if (!project.repo && !project.demo) return null;
  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {project.demo ? (
        <PillLink href={project.demo} label={`${project.title} live website`} primary>
          Live site
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </PillLink>
      ) : null}
      {project.repo ? (
        <PillLink href={project.repo} label={`${project.title} source code on GitHub`}>
          <GitHubIcon className="size-4" />
          Code
        </PillLink>
      ) : null}
    </div>
  );
}

export function FeaturedProjectCard({ project }: { project: Project }) {
  const Icon = categoryIcon[project.categories[0]];
  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-accent/10 ${project.demo ? `cursor-pointer ${cardFocus}` : ""}`}
    >
      <div className="flex items-start justify-between gap-4 border-b border-border bg-gradient-to-br from-accent-soft via-card to-card p-6">
        <div className="flex items-center gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-white shadow-md shadow-accent/30 dark:text-background">
            <Icon className="size-5" aria-hidden="true" />
          </span>
          <div>
            <ProjectTitle project={project} className="font-display text-xl font-semibold leading-tight" />
            {project.subtitle ? <p className="mt-0.5 text-sm text-subtle">{project.subtitle}</p> : null}
          </div>
        </div>
        {project.metric ? (
          <div className="shrink-0 text-right">
            <p className="font-display text-2xl font-semibold text-accent">{project.metric.value}</p>
            <p className="text-xs text-subtle">{project.metric.label}</p>
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-muted">{project.description}</p>
        {project.highlights ? (
          <ul className="mt-4 space-y-2">
            {project.highlights.map((item) => (
              <li key={item.slice(0, 32)} className="flex gap-3 text-sm text-muted">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : null}

        <ul aria-label="Technologies used" className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li key={tech}>
              <Tag>{tech}</Tag>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
          {project.period ? <p className="text-sm text-subtle">{project.period}</p> : <span />}
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const Icon = categoryIcon[project.categories[0]];
  return (
    <article
      className={`group relative flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg ${project.demo ? `cursor-pointer ${cardFocus}` : ""}`}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="grid size-10 place-items-center rounded-lg bg-accent-soft text-accent">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <ProjectLinks project={project} className="justify-end" />
      </div>
      <ProjectTitle project={project} className="mt-4 font-display text-lg font-semibold" />
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>
      <ul aria-label="Technologies used" className="mt-5 flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <li key={tech}>
            <Tag>{tech}</Tag>
          </li>
        ))}
      </ul>
    </article>
  );
}
