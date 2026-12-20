# Sanjana Basoor Hemanth Kumar — Portfolio

Personal portfolio of **Sanjana Basoor Hemanth Kumar**, M.Sc. Computer Science student at Paderborn University and full-stack developer.

## Tech stack

- [Next.js](https://nextjs.org) (App Router) with React and TypeScript
- [Tailwind CSS](https://tailwindcss.com) v4
- [Lucide](https://lucide.dev) icons
- Statically rendered, deployable to Vercel with zero configuration

## Features

- Sections for about, experience, projects, skills, education and contact
- Light and dark themes that follow the system setting and remember the visitor's choice
- Filterable project grid with links to source code
- Responsive layout, keyboard navigation, skip link and reduced-motion support
- SEO: metadata, Open Graph image, structured data (schema.org Person), sitemap and robots.txt
- Security headers configured in `next.config.ts`

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command             | Description                        |
| ------------------- | ---------------------------------- |
| `npm run dev`       | Start the development server       |
| `npm run build`     | Create a production build          |
| `npm run start`     | Serve the production build         |
| `npm run lint`      | Lint the codebase with ESLint      |
| `npm run typecheck` | Type-check the project             |

## Project structure

```text
src/
├── app/          # Routes, layout, global styles and metadata
├── components/   # Reusable UI components
├── data/         # All site content (edit these files to update the site)
└── lib/          # Hooks and utilities
public/           # Static assets, including the downloadable CV
```

## Updating content

All text content lives in `src/data/`. Edit those files to update experience, projects, skills or links; no component changes are needed.

## Deployment

Import the repository in [Vercel](https://vercel.com/new). Vercel detects Next.js automatically. Optionally set `NEXT_PUBLIC_SITE_URL` to the final domain so that canonical URLs and social previews use it.
