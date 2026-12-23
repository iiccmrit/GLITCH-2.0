# GLITCH 2.0

Official website for **GLITCH 2.0** (Second Edition), an innovation hackathon organized by the **Institute Innovation Council (IIC)**.

Live URL: https://glitch-2-o.vercel.app/

## Stack & Open-Source Assets

- **Framework:** Next.js 16 (App Router, MIT)
- **UI:** React 19 (MIT), TypeScript (Apache-2.0), Tailwind CSS 4 (MIT)
- **Motion & Icons:** Framer Motion (MIT), Lucide React (ISC)
- **Typography (Google Fonts, SIL OFL 1.1):** Bricolage Grotesque (display), Manrope (body/UI), IBM Plex Mono (small metadata/labels)
- **Illustrations:** Original inline SVG stick-figure scenes in `src/components/illustrations/StickFigures.tsx`

## Development & Checks

```bash
npm install
npm run dev
npm run lint
npm run build
npm start
```

## Centralized Configuration

- **`src/config/site.ts`:** Canonical domain (`NEXT_PUBLIC_SITE_URL` override, fallback `https://glitch-2-o.vercel.app`), page metadata, Open Graph, `sitemap.xml`, `robots.txt`, and Schema.org JSON-LD.
- **`src/config/event.ts`:** All event facts, tracks, timeline milestones, prize pool, sponsors, team members, registration link, contact emails, socials, and FAQs. Unconfirmed fields consistently render `Announcing Soon`.
