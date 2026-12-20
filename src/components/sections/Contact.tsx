import { Download, Mail, MapPin } from "lucide-react";
import { Container } from "@/components/Container";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";
import { site, socials } from "@/data/site";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-20 sm:py-28">
      <Container>
        <div data-reveal className="relative overflow-hidden rounded-3xl border border-border bg-card px-6 py-14 text-center shadow-sm sm:px-12 sm:py-20">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-0">
            <div className="absolute -top-24 left-1/2 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-accent/15 blur-3xl" />
          </div>

          <div className="relative">
            <p className="font-mono text-sm font-medium uppercase tracking-widest text-accent">Contact</p>
            <h2 id="contact-heading" className="mx-auto mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight sm:text-5xl">
              Let&apos;s build something great together
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted">
              I&apos;m looking for a working student (Werkstudentin) position or internship in software development. If
              you have a role in mind or just want to connect, my inbox is open.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={socials.email}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition-colors hover:bg-accent-strong dark:text-background"
              >
                <Mail className="size-4" aria-hidden="true" />
                Send me an email
              </a>
              <CopyEmailButton email={site.email} />
            </div>

            <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm text-muted">
              <li>
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-accent"
                >
                  <LinkedInIcon className="size-4" />
                  linkedin.com/in/sanjana-b-h
                </a>
              </li>
              <li>
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-accent"
                >
                  <GitHubIcon className="size-4" />
                  github.com/Sanjana4113
                </a>
              </li>
              <li>
                <a
                  href={site.resumePath}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 transition-colors hover:text-accent"
                >
                  <Download className="size-4" aria-hidden="true" />
                  Resume (PDF)
                </a>
              </li>
              <li className="inline-flex items-center gap-2">
                <MapPin className="size-4" aria-hidden="true" />
                {site.location}
              </li>
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
