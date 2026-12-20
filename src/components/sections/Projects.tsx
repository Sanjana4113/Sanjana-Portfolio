import { ArrowUpRight } from "lucide-react";
import { FeaturedProjectCard } from "@/components/projects/ProjectCards";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { Section } from "@/components/Section";
import { projects } from "@/data/projects";
import { socials } from "@/data/site";

const featured = projects.filter((project) => project.featured);
const others = projects.filter((project) => !project.featured);

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Things I've built"
      intro="A selection of full-stack web apps, machine learning experiments and hardware projects, from coursework and internships to personal builds."
    >
      <ul className="grid gap-6 lg:grid-cols-2">
        {featured.map((project) => (
          <li key={project.slug} className="flex">
            <FeaturedProjectCard project={project} />
          </li>
        ))}
      </ul>

      <div className="mt-20">
        <ProjectGrid projects={others} />
      </div>

      <p className="mt-12 text-center">
        <a
          href={`${socials.github}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium text-accent hover:underline"
        >
          See all repositories on GitHub
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </p>
    </Section>
  );
}
