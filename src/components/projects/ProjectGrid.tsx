"use client";

import { useMemo, useState } from "react";
import { projectCategories, type Project } from "@/data/projects";
import { ProjectCard } from "./ProjectCards";

type Filter = (typeof projectCategories)[number];

/** Grid of additional projects with a category filter. */
export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter))),
    [filter, projects],
  );

  const counts = useMemo(() => {
    const result = {} as Record<Filter, number>;
    for (const category of projectCategories) {
      result[category] =
        category === "All" ? projects.length : projects.filter((p) => p.categories.includes(category)).length;
    }
    return result;
  }, [projects]);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="font-display text-2xl font-semibold">More projects</h3>
        <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
          {projectCategories
            .filter((category) => counts[category] > 0)
            .map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
                className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  filter === category
                    ? "border-accent bg-accent text-white dark:text-background"
                    : "border-border text-muted hover:border-accent hover:text-foreground"
                }`}
              >
                {category}
                <span className="ml-1.5 opacity-70">{counts[category]}</span>
              </button>
            ))}
        </div>
      </div>

      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        {visible.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </div>
  );
}
