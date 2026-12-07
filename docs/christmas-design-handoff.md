# Christmas design exploration (MANNA-CHRISTMAS)

**Status (Dec 2026):** Christin chose **Golden Snowfall**. It is live with `CHRISTMAS_LIVE = true` and switches itself off at 11:59 PM Central on 1 Jan 2027 (`CHRISTMAS_ENDS_AT_CENTRAL`). The Snowfall concept also adds gold snow inside the open mobile menu.

Three Christmas directions for mannabread.com, built side by side so you can pick one. Nothing is live: with the flag off, the production site renders exactly as before.

Branch: `ops/manna-christmas-design` (local only, not pushed).

## The three concepts

Each concept is a homepage holiday banner (same slot as the Thanksgiving banner, above the hero) plus a light site-wide touch layer. Gold and cream on forest, site fonts only (Playfair, Lora, Libre Franklin).

### 1. Golden Snowfall
- **Look:** soft gold snow falling through the banner at three depths. Small sharp flecks, medium flecks, and large faint bokeh flecks that read as "close to the lens". Seven hand-drawn gold line-art snowflakes fall among them. A large gold snowflake sits in Manna's arch as the emblem, with a warm glow behind the copy and a thin frost-gold edge around the card.
- **Motion:** slow fall with a gentle side sway, line-art flakes turn slowly, the arch snowflake rotates once every 90 seconds and softly breathes.
- **Site-wide touch:** a very sparse gold snowfall that stays in the outer page margins (left and right 10%) so it never sits over text. Fixed layer, below the navbar, ignores clicks.
- **Mobile:** about half the particles; emblem centred above the text.

### 2. Lamplight in the Snow
- **Look:** a quiet snowy evening. A gold line-art Victorian street lamp stands in a small drift, its lantern lit, with a halo of light and a warm pool on the snow beneath. Soft snow hills along the bottom with a gold horizon line, small gold pines at the edges, cream snow falling. A storybook nod to a lamppost in the snow; nothing names it.
- **Motion:** the halo and the pool of light breathe slowly together; snow falls and fades as it reaches the ground.
- **Site-wide touch:** a soft warm lamplit glow at the edges and lower corners of the screen that slowly breathes, plus an occasional snowflake drifting down the margins.
- **Mobile:** smaller lamp centred above the text, pines trimmed to two, fewer flakes.

### 3. The Braided Wreath
- **Look:** a gold line-art wreath made of three braided strands of bread (a vánočka or stollen braid) inside Manna's arch, with evergreen sprigs, gold berries and a small ribbon. Faint gold arched alcoves sit behind the banner, echoing the arches in the bakery. A nod to old-world Christmas baking and the German Christmas Market down the road, without naming either.
- **Motion:** twelve small glints light up one after another around the braid, so a shimmer travels round the wreath every six seconds. A few gold flecks drift upward.
- **Site-wide touch:** a small braided-bread flourish with a sprig at each end sits centred on every boundary between homepage sections and on top of the footer, gently shimmering.
- **Mobile:** smaller arch and wreath centred above the text, flourishes scale down.

### Shared quality notes
- Motion is transform and opacity only, CSS only, no new packages. Every loop is seamless (particles fade in and out at the ends, sways alternate).
- `prefers-reduced-motion` stops all motion and shows a still scene: particles frozen at varied heights, halos steady, a few glints lit.
- Touch layers use `pointer-events: none` and sit below the navbar (z-index 40, nav is 50).
- Mobile: rounded banner card with 12px side margins, like the Thanksgiving banner, and the scenes clip their own overflow so nothing causes sideways scrolling.

## How to preview

Homepage plus touches on every page:

```
NEXT_PUBLIC_PREVIEW_CHRISTMAS=snowfall npm run dev
NEXT_PUBLIC_PREVIEW_CHRISTMAS=lamplight npm run dev
NEXT_PUBLIC_PREVIEW_CHRISTMAS=wreath npm run dev
```

Side by side: run `npm run dev` and open `http://localhost:3000/dev/christmas`. It shows all three banners at desktop width, each in a frame with its touch layer over two stand-in sections. This page is a 404 in production, `noindex`, and not linked from the nav, footer or sitemap.

Both switches only work under `next dev`; production ignores them.

## Which files belong to which concept

| File | What it is |
|---|---|
| `lib/christmas.ts` | Concept names, the `CHRISTMAS_LIVE` flag, the live concept, the cutoff, and the dev preview switch |
| `components/christmas/ChristmasBanner.tsx` + `.module.css` | Shared banner card, the sample copy for all three, picks the concept's scene and emblem |
| `components/christmas/ChristmasArt.tsx` | All the gold SVG line art (snowflake, lamp, pine, braided wreath, braid flourish, glint) |
| `components/christmas/Snowfall.tsx` + `.module.css` | Concept 1: scene, emblem, site-wide snowfall |
| `components/christmas/Lamplight.tsx` + `.module.css` | Concept 2: scene, lamp emblem, site-wide glow |
| `components/christmas/Wreath.tsx` + `.module.css` | Concept 3: scene, wreath emblem, divider flourish styles |
| `components/christmas/ChristmasTouches.tsx` | Client-only site-wide layer mounted in the layout; also measures section boundaries for the wreath flourishes |
| `app/dev/christmas/page.tsx` | Dev-only comparison page |
| `app/page.tsx` | Renders the banner above the hero when a concept is active |
| `app/layout.tsx` | Mounts `<ChristmasTouches />` after the footer |

Once a concept is chosen, the other two concept files can be deleted along with their entries in `ChristmasBanner.tsx`, `ChristmasTouches.tsx` and `CHRISTMAS_CONCEPTS`.

## Going live later

In `lib/christmas.ts`:
1. Set `CHRISTMAS_LIVE_CONCEPT` to `'snowfall'`, `'lamplight'` or `'wreath'`.
2. Set `CHRISTMAS_LIVE = true`.

It then shows until `CHRISTMAS_ENDS_AT_CENTRAL` (`2026-12-26T23:59:00-06:00`, 11:59 PM Central on 26 Dec). The homepage banner uses the same `TimedVisibility` cutoff as Thanksgiving and the page already rebuilds hourly, and the touch layer is client-only so it never lingers in cached HTML. There is no start date; if one is wanted, add a `startsAt` to the `TimedVisibility` call in `app/page.tsx`.

## Open questions for Dillan
1. Which concept, or which parts to mix (for example the Lamplight banner with the Snowfall touch layer)?
2. The copy is sample copy (marked in code). It needs Quill and Christin's sign-off, and if preorder or market-weekend details are confirmed, should the banner link somewhere?
3. Should the site-wide touches run on every page, or only the homepage?
4. The Wreath concept's line mentions "bread braided by hand". Keep it only if Manna will actually bake a braided Christmas bread (Athena's question 3 for Christin).
5. When should it start? Right now going live means "from the next deploy until 26 Dec".
6. I could not open a browser in this session, so the visuals were checked by build and rendered HTML only. Please eyeball `/dev/christmas` and the homepage at 390px and 360px before choosing.
