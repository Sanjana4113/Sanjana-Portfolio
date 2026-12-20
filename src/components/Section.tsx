import type { ReactNode } from "react";
import { Container } from "./Container";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
};

/** Standard page section with a consistent heading block. */
export function Section({ id, eyebrow, title, intro, children, className = "" }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={`py-16 sm:py-20 ${className}`}>
      <Container>
        <header data-reveal className="mb-12 max-w-2xl">
          <p className="font-mono text-sm font-medium uppercase tracking-widest text-accent">{eyebrow}</p>
          <h2 id={headingId} className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {title}
          </h2>
          {intro ? <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p> : null}
        </header>
        <div data-reveal>{children}</div>
      </Container>
    </section>
  );
}
