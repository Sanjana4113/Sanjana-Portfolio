import { ArrowRight, Download, MapPin } from "lucide-react";
import { Container } from "@/components/Container";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";
import { hero, highlights } from "@/data/profile";
import { site, socials } from "@/data/site";

const codeLines: { key: string; value: string }[] = [
  { key: "name", value: `"${site.shortName}"` },
  { key: "role", value: `"${site.role}"` },
  { key: "studying", value: '"M.Sc. CS @ Paderborn"' },
  { key: "frontend", value: '["React", "Next.js", "TypeScript"]' },
  { key: "languages", value: '["Java", "Python", "SQL"]' },
  { key: "interests", value: '["Web", "ML", "IoT"]' },
  { key: "openToWork", value: "true" },
];

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Decorative background: soft glow and grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-accent/15 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:56px_56px] opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      </div>

      <Container className="grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
        <div className="min-w-0">
          <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs sm:text-sm text-muted shadow-sm">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            {hero.availability}
          </p>

          <h1 id="hero-heading" className="mt-6 font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Hi, I&apos;m {site.shortName.split(" ")[0]}.
            <span className="mt-3 block bg-gradient-to-r text-3xl leading-tight sm:text-4xl lg:text-5xl from-accent to-fuchsia-500 bg-clip-text text-transparent dark:to-fuchsia-400">
              {hero.headline}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{hero.summary}</p>

          <p className="mt-4 inline-flex items-center gap-1.5 text-sm text-subtle">
            <MapPin className="size-4" aria-hidden="true" />
            {site.location}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition-all hover:bg-accent-strong hover:shadow-accent/40 dark:text-background"
            >
              View my work
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <a
              href={site.resumePath}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
            >
              <Download className="size-4" aria-hidden="true" />
              Download CV
            </a>
            <div className="flex items-center gap-1 pl-1">
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:bg-accent-soft hover:text-accent"
              >
                <GitHubIcon className="size-5" />
              </a>
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:bg-accent-soft hover:text-accent"
              >
                <LinkedInIcon className="size-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Profile rendered as a code snippet */}
        <div className="relative mx-auto w-full min-w-0 max-w-md lg:max-w-none">
          <div aria-hidden="true" className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-br from-accent/25 via-fuchsia-500/10 to-transparent blur-2xl" />
          <figure className="overflow-hidden rounded-2xl border border-border bg-card shadow-xl shadow-black/5">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <span className="size-3 rounded-full bg-red-400" />
              <span className="size-3 rounded-full bg-amber-400" />
              <span className="size-3 rounded-full bg-emerald-400" />
              <figcaption className="ml-3 font-mono text-xs text-subtle">sanjana.ts</figcaption>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7 sm:text-sm">
              <code>
                <span className="text-fuchsia-600 dark:text-fuchsia-400">const</span>{" "}
                <span className="text-accent">developer</span> = {"{"}
                {"\n"}
                {codeLines.map((line) => (
                  <span key={line.key}>
                    {"  "}
                    <span className="text-sky-700 dark:text-sky-300">{line.key}</span>:{" "}
                    <span className="text-emerald-700 dark:text-emerald-300">{line.value}</span>,{"\n"}
                  </span>
                ))}
                {"};"}
              </code>
            </pre>
          </figure>
        </div>
      </Container>

      <Container className="mt-16 sm:mt-20">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
          {highlights.map((item) => (
            <div key={item.label} className="flex flex-col-reverse bg-card px-6 py-6 text-center">
              <dt className="mt-1 text-sm text-muted">{item.label}</dt>
              <dd className="font-display text-3xl font-semibold tracking-tight text-foreground">{item.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
