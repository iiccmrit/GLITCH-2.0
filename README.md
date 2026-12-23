# GLITCH 2.0

Official website for **GLITCH 2.0** (Second Edition), an innovation hackathon organized under the **Institute Innovation Council (IIC)**.

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion
- Lucide React

## Development

```bash
npm install
npm run dev
```

## Production Build & Checks

```bash
npm run lint
npm run build
npm start
```

## Centralized Configuration

- **Domain & SEO Metadata:** `src/config/site.ts` — set `NEXT_PUBLIC_SITE_URL` in Vercel (or update the fallback URL) to update canonical URLs, Open Graph tags, `sitemap.xml`, `robots.txt`, and Schema.org JSON-LD together.
- **Event Details & Content:** `src/config/event.ts` — configure dates (activates the hero countdown automatically when `dates.startIso` is set), venue, registration URL, organizing team name, team members, tracks, prize pool, sponsors, contact emails, social links, timeline milestones, and FAQs.

Unconfirmed event details remain `null` or empty and render clean **Announcing Soon** states until officially confirmed.
