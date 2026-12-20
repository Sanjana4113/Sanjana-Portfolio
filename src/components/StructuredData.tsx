import { site, socials } from "@/data/site";

/** Schema.org Person data so search engines can show a rich profile. */
export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    alternateName: site.shortName,
    url: site.url,
    email: `mailto:${site.email}`,
    jobTitle: site.role,
    address: { "@type": "PostalAddress", addressLocality: "Paderborn", addressCountry: "DE" },
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Paderborn University" },
      { "@type": "CollegeOrUniversity", name: "Global Academy of Technology" },
    ],
    knowsAbout: ["React", "Next.js", "TypeScript", "JavaScript", "Java", "Python", "Machine Learning", "IoT"],
    sameAs: [socials.github, socials.linkedin],
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here: all values are static strings from site config.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
