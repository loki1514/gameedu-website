# GAME website — four design directions

Redesign concepts for gameedu.in (Global Academy of Management and Entrepreneurship).
All four share the same content and logo; only the look, feel and motion differ.

## Run it

```bash
cd "/Users/lohit/Website /game-web"
npm install   # first time only
npm run dev
```

Open the address Vite prints (usually http://localhost:5173). The home page lists the four directions;
a small pill in the bottom-left corner of each variant jumps between them.

| Route | Name | Personality |
|-------|------|-------------|
| `/v1` | Atelier | Editorial prestige. G-A-M-E letters become the chapters of the page. |
| `/v2` | Aurora | Immersive night sky, live light field, course "constellation". |
| `/v3` | Kinetic | Electric blue, giant moving type, "pick your subject" course finder. |
| `/v4` | Pathway | Explainer. A route line draws itself from Class XII to career as you scroll. |

## Where things live

- `src/shared/content.js` — every word on every variant. Edit here once, all four update.
  Items marked `PLACEHOLDER` (contact details, event dates, extra partners) need real data.
- `src/shared/GameMark.jsx` — vector rebuild of the GAME logo with its intro animation.
- `src/v1` … `src/v4` — one folder per design direction.
- `public/brand/` — original logo and deck artwork.

## Content sources

- GAME logo (supplied).
- "Synergeversity" website-layout deck, 2026 (page structure, the ten university capabilities).
- "2027 Admissions Support Plan" — Future Ready Skills Development Series 2027 (the 20 courses).
- The live gameedu.in is currently a "coming soon" page, so there was no live content to carry over.
