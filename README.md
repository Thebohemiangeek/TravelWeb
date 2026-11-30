# Week Scapade

**Short escapes for people with long weeks.** Week Scapade is an editorial travel site for weekend and long-weekend trips, planned around the annual leave you actually have. Every trip shows its length, how many working days off it needs and a day-by-day plan.

- Live: https://theweekgetaway.netlify.app/
- Author: John Diaz, [Citron Red](https://www.citronred.com/)

> Originally built in 2020, rebuilt in 2026. The 2020 version was a Gatsby 2 + Contentful site with GSAP page transitions, still carrying the branding of the course starter it grew from. The 2026 rebuild keeps the idea (tours, a blog, a contact form and animated page changes) and replaces everything else.

## Stack

- [Astro 7](https://astro.build/), TypeScript (strict), static output
- Content collections with Zod schemas: `trips` and `journal`, written in Markdown in `src/content/`
- `astro:assets` for responsive WebP images with explicit sizes
- Astro view transitions (`<ClientRouter />`): trip images morph from card to page header
- Self-hosted variable fonts (Fraunces and Inter) through Fontsource
- `@astrojs/sitemap`, Open Graph images generated at build time, JSON-LD (`TouristTrip`, `BlogPosting`)
- Netlify hosting (`netlify.toml`), with redirects from the 2020 URLs

## Features

- **15 trips** with a destination, region, style, nights, leave days, guide price, best months, what's included and a day-by-day itinerary
- **Trip filtering** by time away, style and region, plus sorting by price or length. This is progressive enhancement: without JavaScript every trip is still listed. Filter state is kept in the URL (`/trips/?length=weekend&style=coast`), so filtered views can be shared
- **Trip pages** with a sticky facts panel, an itinerary, related trips and an enquiry link that preselects the trip on the contact form
- **Journal** with short guides that link to the trips they mention
- **Contact form** that posts to Formspree and works without JavaScript
- **Accessibility:** semantic landmarks, skip link, visible focus styles, labelled form fields, descriptive alt text, AA colour contrast and live result counts for screen readers
- **Motion:** view transitions and hover effects are switched off under `prefers-reduced-motion`
- **Performance:** a single small script (the trip filter) beyond the router, lazy-loaded responsive images and no third-party requests at runtime

## Getting started

Requires Node 22+.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # astro check + static build into dist/
npm run preview
```

## Adding a trip

Create `src/content/trips/<slug>.md`. The schema in `src/content.config.ts` validates every field at build time:

```yaml
---
title: London After Dark
destination: London
country: United Kingdom
region: Europe          # Europe | Asia | Americas | Africa | Oceania
style: city             # city | coast | outdoors | culture | wildlife
nights: 2
leaveDays: 0
priceFrom: 340
bestMonths: October – March
summary: One or two sentences, up to 180 characters.
featured: true
cover: ../../assets/trips/london.jpg
coverAlt: Describe the photo.
includes: [...]
itinerary:
  - day: Friday
    title: South Bank at golden hour
    body: ...
---
Intro paragraphs in Markdown.
```

## Project structure

```
src/
  assets/        source images (optimised at build time)
  components/    Header, Footer, TripCard
  content/       trips/ and journal/ Markdown
  layouts/       Base layout with SEO and view transitions
  lib/           formatting and sorting helpers
  pages/         /, /trips, /trips/[slug], /journal, /journal/[slug], /contact, 404
```

## Notes

- Trips and prices are illustrative. This is a portfolio project, not a booking site.
- The photographs come from the original 2020 project, which pulled them from Contentful. Contentful is no longer used, so the images now live in the repo.

## License

MIT
