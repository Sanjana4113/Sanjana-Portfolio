/**
 * Global site configuration: identity, links and navigation.
 * Update values here to change them everywhere on the site.
 */

export const site = {
  name: "Sanjana Basoor Hemanth Kumar",
  shortName: "Sanjana B H",
  initials: "SB",
  role: "Full-Stack Developer",
  tagline: "M.Sc. Computer Science student at Paderborn University building fast, accessible web applications.",
  location: "Paderborn, Germany",
  email: "sanjanabh2003@gmail.com",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sanjana-bh.vercel.app",
  resumePath: "/Sanjana_Basoor_Hemanth_Kumar_CV.pdf",
  photoPath: "/sanjana-profile.jpg",
  keywords: [
    "Sanjana Basoor Hemanth Kumar",
    "Sanjana B H",
    "Full-Stack Developer",
    "React Developer",
    "Next.js",
    "Software Developer",
    "Werkstudentin",
    "Working Student",
    "Paderborn University",
    "Computer Science",
  ],
} as const;

export const socials = {
  github: "https://github.com/Sanjana4113",
  linkedin: "https://www.linkedin.com/in/sanjana-b-h/",
  email: `mailto:${site.email}`,
} as const;

export const navItems = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export type NavId = (typeof navItems)[number]["id"];
