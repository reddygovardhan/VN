# VNC Corporate Website

Corporate website starter for Vijaya Nainika Consulting Pvt. Ltd. built with Next.js App Router, TypeScript, and Tailwind CSS.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

Copy `.env.example` to `.env.local` and set:

- `CONTENTFUL_SPACE_ID`
- `CONTENTFUL_ENVIRONMENT` (default: `master`)
- `CONTENTFUL_ACCESS_TOKEN` (Content Delivery API token)

## Included Homepage Sections

1. Sticky header with dark mode toggle and proposal CTA
2. Hero section (2-column, 90vh)
3. About snapshot with stats
4. Services grid (4 cards)
5. Government projects highlight
6. Portfolio preview
7. Clients auto-scroll carousel
8. Testimonials cards
9. Full-width CTA banner
10. Multi-column footer

## Design Tokens

- Primary: `#0B3CFF`
- Secondary: `#00D4FF`, `#6C5CE7`
- Dark mode: `#0A0F1C`, `#111827`
- Light mode: `#F8FAFF`, `#FFFFFF`
- Section spacing: `py-24`
- Card radius: `rounded-2xl`

## Contentful Integration

CMS fetchers are implemented in `lib/cms.ts` and used in `app/page.tsx`.

### Content Types (Contentful IDs)

1. `services`: `title`, `description`, `icon`, `category`
2. `projects`: `title`, `slug`, `category`, `client`, `description`, `image`
3. `clients`: `name`, `logo`, `type`
4. `testimonials`: `name`, `designation`, `company`, `content`, `photo`

Typed models are in `types/contentful.ts`.
