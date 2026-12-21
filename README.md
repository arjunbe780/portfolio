# Arjunan E — Portfolio

Personal portfolio for **Arjunan E**, a Frontend & React Native Developer with 4.5+ years of experience building FinTech, Field-Service, Consumer, and Sports Tech applications.

Built with Next.js (App Router), React, TypeScript, and Tailwind CSS.

## Highlights

- **Quiet Depth design** with light/dark themes, system preference detection, and `localStorage` persistence (no flash on load)
- **Bento About grid** and proof stats in the hero
- **Project case studies** with custom SVG product mockups, stack filters, and a slide-over detail drawer
- **Career timeline** with scroll-linked progress, education, and earlier experience
- **Printable résumé** modal with a clean light print stylesheet
- **Command palette** (`⌘K` / `Ctrl+K`) with full keyboard navigation (`↑`, `↓`, `Enter`, `Esc`)
- **Accessibility**: skip link, focus trapping, keyboard support, WCAG-friendly contrast, reduced-motion support
- **SEO**: metadata, Open Graph image, JSON-LD `Person` schema, `robots.txt`, and sitemap

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev     # Start development server
npm run build   # Production build
npm run start   # Run production build
npm run lint    # ESLint
```

## Configuration

Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://your-domain.com`) to control canonical URLs, the sitemap, and the Open Graph image URL. On Vercel, `VERCEL_PROJECT_PRODUCTION_URL` is used automatically when the variable is not set.

## Content

All résumé, project, skill, and experience data lives in [`app/data/portfolio.ts`](app/data/portfolio.ts). Update that file to change portfolio content without touching components.
