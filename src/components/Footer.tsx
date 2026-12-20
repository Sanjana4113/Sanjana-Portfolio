import { Mail } from "lucide-react";
import { site, socials } from "@/data/site";
import { Container } from "./Container";
import { GitHubIcon, LinkedInIcon } from "./Icons";

const links = [
  { href: socials.github, label: "GitHub", icon: GitHubIcon },
  { href: socials.linkedin, label: "LinkedIn", icon: LinkedInIcon },
  { href: socials.email, label: "Email", icon: Mail },
];

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <Container className="flex flex-col items-center justify-between gap-4 text-sm text-subtle sm:flex-row">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <ul className="flex items-center gap-2">
          {links.map(({ href, label, icon: Icon }) => {
            const external = href.startsWith("http");
            return (
              <li key={label}>
                <a
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className="inline-flex size-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-accent-soft hover:text-accent"
                >
                  <Icon className="size-[18px]" aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </Container>
    </footer>
  );
}
