# Farm Stay UAE — preview concept (Next.js)

Next.js App Router + TypeScript + Tailwind CSS v4 rebuild of the v3 "Lineup"
concept. Preview concept prepared by Frontage Studio for Farm Stay UAE.
Prices and details from their website, December 2026.

## Run

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm start
```

Deploy on Vercel with the default Next.js framework preset (no overrides).

## Pages

- `/` Home — configurator checker hero, priced lineup, photo-trail gallery
  (their own photos; cursor trail on desktop, tap on phone, static grid with
  reduced motion), review
- `/farms` The twelve farms, filter by area
- `/farmhouse-7` Farmhouse 7 detail with checker and collapsible details
- `/prices` Whole-farm price lineup and collapsible rules
- `/booking` Configurator with live WhatsApp message preview
- `/about`, `/contact`

WhatsApp: +971 50 454 6725, prefilled from the checker (area, date, guests,
day/overnight). Photos are the business's own, in `public/images/`.
Farm data lives in `lib/farms.ts`.
