# StartSuite Homepage — Visual Identity Inventory (Phase 1)

**Scope:** the homepage at `/` (`src/pages/index.astro`) only.
**Framework:** Astro 4. Styling is plain CSS — no Tailwind, no CSS-in-JS, no design-token library.
**Rendering mode:** dark-only. There is no light/dark toggle; every token row therefore uses `mode: default`.
**CSS sources loaded by `BaseLayout.astro` that affect the homepage:**
  - `src/styles/global.css` — defines `:root` tokens, body, nav, footer, hero, modal, generic component CSS.
  - `src/styles/v5.css` — homepage-specific overrides and new sections (`.cb-*`, `.dp-*`, `.proof-*`, `.bhq-*`, `.emp-*`, `.who-*`, `.vc-*`, `.sp-*`, `.final-cta-v5`).
  - `src/styles/brand-hq.css`, `for-founders.css`, `for-operators.css`, `for-partners.css`, `services.css` are imported globally but do not render on the homepage.

**Homepage component tree (`index.astro` → `BaseLayout` slot):**
1. `Nav` (with mega menu + mobile menu)
2. `HeroSection` (`hero-v5`, eyebrow, headline, sub, CTAs, `GlobeCanvas` with eco-orbit nodes)
3. `ClientBand` (LIVE ticker)
4. `DualPathRow` (editorial two-column split)
5. `ProofBar` (featured quote + pager)
6. `BrandHqReveal` (sticky mock + selectable list + closing pull)
7. `Empowerment` (don't/do pairs, services block, pull quote)
8. `WhoFor` (three-column audience cards)
9. `VcFirm` (single feature card)
10. `SecondProof` (large gradient quote)
11. `FinalCta` (centered headline + dual CTA)
12. `Footer` (with `footer-tagline`, `footer-powered`, `footer-legal`)
13. `ContactModal` (always in DOM)

The structured machine-readable inventory lives in `docs/visual-identity-inventory-homepage.json`. This document is the human-readable companion.

---

## Color

The homepage uses **~60 distinct color values** when raw `rgba()` instances are counted separately. Tokenized colors are concentrated in `:root` of `global.css` (lines 2–14). Two strong opinions structure the system:

- **Single brand hue (purple #8B6DB5 → light #B494D6 → accent #D4BEE8),** stepped through ~20 alpha variants from `0.04` to `0.50` for hovers, borders, washes, and glows.
- **Cool off-white text (`#EDEBF4`)** stepped to three alpha levels (1.0 / 0.55 / 0.3) for primary / muted / dim.

### Tokenized surfaces (`:root` CSS variables)

| token_key | value | usage |
|---|---|---|
| `color-bg-base` (`--bg`) | `#08080B` | body, marquee strip background |
| `color-bg-alt` (`--bg2`) | `#0C0C10` | `.section-alt` striped panels |
| `color-surface` (`--surface`) | `#131318` | cards, modal, nav-pill base |
| `color-surface-2` (`--surface2`) | `#19191F` | hover/nested surfaces |
| `color-border-base` (`--border`) | `rgba(255,255,255,0.06)` | hairlines everywhere |
| `color-border-strong` (`--border-hi`) | `rgba(255,255,255,0.11)` | outline button, modal frame |
| `color-brand-purple` (`--purple`) | `#8B6DB5` | CTA gradient start, brand accent |
| `color-brand-purple-light` (`--purple-light`) | `#B494D6` | eyebrows, rails, em italic |
| `color-brand-purple-glow` (`--purple-glow`) | `rgba(139,109,181,0.18)` | CTA shadow alpha |
| `color-brand-purple-dim` (`--purple-dim`) | `rgba(139,109,181,0.09)` | inactive purple wash |
| `color-brand-accent` (`--accent`) | `#D4BEE8` | headline gradient end stop |
| `color-text-primary` (`--text`) | `#EDEBF4` | body text |
| `color-text-muted` (`--text-muted`) | `rgba(237,235,244,0.55)` | secondary text |
| `color-text-dim` (`--text-dim`) | `rgba(237,235,244,0.3)` | tertiary / microcopy |
| `color-status-live` (`--green`) | `#4ADE80` | LIVE indicators |
| `color-mark` (`--mark`) | `rgba(255,255,255,0.08)` | marginalia / dim-line ink |
| `color-mark-hi` (`--mark-hi`) | `rgba(255,255,255,0.12)` | marginalia / redline labels |

`--warm` (`#E8C9A0`) and `--red` (`rgba(239,68,68,1)`) are defined but not rendered on the homepage.

### Ad-hoc purple ramp (raw `rgba()` outside `:root`)

A roughly continuous ramp of `rgba(139,109,181,α)` appears across components, with `α ∈ {0.04, 0.05, 0.06, 0.07, 0.08, 0.10, 0.12, 0.14, 0.15, 0.16, 0.18, 0.20, 0.22, 0.25, 0.28, 0.30, 0.35, 0.40, 0.45, 0.50}`. Each is treated as a separate row in the JSON inventory (`color-purple-04` through `color-purple-50`). They cluster around three jobs:

- **0.04–0.10:** soft hover washes (`.btn-ghost:hover`, `.proof-pager-item:hover`).
- **0.12–0.22:** mid-emphasis fills (`.nav-mega-icon`, `.bhq-mock-nav.is-active`, `.emp-services`).
- **0.25–0.50:** hover borders, decorative top-line gradient stops, CTA hover shadow.

The brighter accent counterpart `rgba(196,169,224,α)` (visually identical RGB to `--accent` but used as a raw value) shows up for active rails, globe city dots, and the `.proof-emphasis` highlight strip.

### Off-system colors (ad-hoc)

| token_key | value | where |
|---|---|---|
| `color-bg-nav-mega` | `#0E0E13` | `.nav-mega` background only |
| `color-bg-nav-mega-card` | `#1B1B23` | mega-menu card background only |
| `color-brand-purple-deep` | `#9B7BC4` | `.btn-primary` gradient end stop only |
| `color-bg-clientband-grad-start` | `rgba(91,70,135,0.4)` | client-band gradient (`#5B4687`) |
| `color-bg-clientband-grad-end` | `rgba(58,42,90,0.48)` | client-band gradient (`#3A2A5A`) |
| `color-brand-purple-globe` | `rgba(123,94,167,*)` | hero globe canvas only (`#7B5EA7`) |
| `color-text-pure-white` | `#fff` | text-gradient start, CTA fill |

### Observations

- **Two different "brand purples" coexist.** `--purple` is `#8B6DB5` = `rgb(139,109,181)`, but the hero globe canvas (`public/scripts/global.js`) is drawn entirely in `rgba(123,94,167,*)` = `#7B5EA7`. These are visually close but distinct hues. The globe is one of the most prominent visual elements on the homepage and is *not* using the brand purple token.
- **`#9B7BC4`** appears as the end stop of the primary CTA gradient (`linear-gradient(135deg, var(--purple) 0%, #9B7BC4 100%)`) — the only place this hex is used.
- **The `--purple` alpha ramp is unusually granular** (20 distinct alpha values) and inconsistently spaced. Some near-duplicates (0.04 vs 0.05 vs 0.06; 0.18 vs 0.20 vs 0.22) likely reflect organic accumulation rather than an intentional scale.
- **The `--mono` token is a font-family-only alias, not a color**, but is co-located with color tokens in `:root` — flagging because the design system table may need to distinguish.
- **`--warm` and `--red`** are declared but unused on the homepage. They would be excluded from the seed migration under the "homepage only" rule, but worth knowing they exist as brand-system reservations.
- **The active-rail glow color** `rgba(196,169,224,0.4–0.45)` is brighter than `--accent` (`#D4BEE8` = `rgb(212, 190, 232)`) — close but slightly cooler. Likely could canonicalize.
- **Two surface gradients** show up frequently: the dark-on-dark elevated card (`var(--surface)` → `rgba(139,109,181,0.06)`) and the deep purple wash on the client band. These are not extracted as their own tokens — they're inline `linear-gradient(...)` calls.

### Open questions

- Should the globe be repainted to use `--purple` / `--purple-light` instead of its own `rgba(123,94,167,*)` ramp?
- Is `#9B7BC4` (CTA gradient end) intentional, or should the CTA also use `--accent` / `--purple-light`?
- Do we want to collapse the 20-step purple alpha ramp into a documented 6–8 step scale (e.g. `purple-wash-1` … `purple-wash-8`)?
- Are `#0E0E13` / `#1B1B23` (nav mega only) the start of a "surface-3 / surface-4" tier, or one-off divergences?
- Is the green `#4ADE80` actually a system color (used in client band + service-page-only-but-loaded `.f-final-note`, `.why-team-item-tag`), or a single-purpose live indicator?

---

## Typography

The homepage uses **one type family** (`Plus Jakarta Sans`) loaded with weights `300, 400, 500, 600, 700, 800` plus `400 italic`. A serif (`Georgia`) is hand-coded inside three components for pull-quote treatments.

### Family

| token_key | value | role |
|---|---|---|
| `font-family-primary` (`--font`) | `'Plus Jakarta Sans', sans-serif` | everything |
| `font-family-mono-alias` (`--mono`) | `'Plus Jakarta Sans', monospace` | semantic eyebrow / metadata label — **resolves to the same font** |
| `font-family-quote-serif` | `'Georgia', 'Times New Roman', serif` | proof-bar, second-proof, empowerment pull quotes |

### Weight

`300` is loaded but unused on the homepage. Active weights are `400, 500, 600, 700, 800`. `800` is the universal display weight (`h1`–`h5` inherit `font-weight:800` from a global rule).

### Size scale

The site does **not** use a tidy stepped scale. Sizes are picked per-component, with frequent half-step variants (`9.5px`, `10.5px`, `11.5px`, `12.5px`, `13.5px`, `14.5px`). Counted distinct sizes used on the homepage (excluding pages that aren't rendered):

**Micro / eyebrow tier (7–11.5px):** `7px`, `8px`, `9px`, `9.5px`, `10px` (most-used eyebrow), `10.5px`, `11px`, `11.5px`.

**Body tier (12–16px):** `12px`, `12.5px`, `13px` (UI default), `14px`, `14.5px`, `15px` (body default for sections), `16px` (subheads).

**Card / list tier (17–22px):** `17px`, `18px`, `19px`, `20px`, `22px`.

**Display tier (clamp-based responsive ramps):**

| token_key | value | example |
|---|---|---|
| `font-size-display-h3-clamp` | `clamp(22px, 2.4vw, 30px)` | `.bhq-closing p` |
| `font-size-display-h3-large-clamp` | `clamp(22px, 2.6vw, 28px)` | `.emp-services-head h3`, `.who-card h3` |
| `font-size-display-h2-clamp` | `clamp(26px, 2.8vw, 36px)` | `.dp-card h3` |
| `font-size-display-quote-clamp` | `clamp(24px, 2.6vw, 36px)` | `.proof-featured-quote blockquote` |
| `font-size-display-pull-quote-clamp` | `clamp(20px, 2.2vw, 28px)` | `.emp-pull-quote blockquote` |
| `font-size-display-quote-second-clamp` | `clamp(28px, 3.8vw, 46px)` | `.sp-inner blockquote` |
| `font-size-display-h2-large-clamp` | `clamp(32px, 4.2vw, 52px)` | `.vc-card h2` |
| `font-size-display-h2-who-clamp` | `clamp(34px, 4.6vw, 54px)` | `.who-header h2` |
| `font-size-display-h2-emphatic-clamp` | `clamp(36px, 5vw, 60px)` | `.emp-header h2` |
| `font-size-display-h2-large-emphatic-clamp` | `clamp(36px, 5vw, 62px)` | `.bhq-header h2`, `.final-cta-v5 h2` |
| `font-size-display-hero-clamp` | `clamp(52px, 6.5vw, 86px)` | `.hero h1` |
| `font-size-display-pull-glyph-clamp` | `clamp(72px, 7vw, 108px)` | `.emp-pull-glyph` |
| `font-size-display-proof-glyph-clamp` | `clamp(80px, 9vw, 140px)` | `.proof-quote-glyph` |

### Line-height

Active values: `0.4` (collapsed for curly-quote glyphs), `1.04`, `1.08` (display default), `1.1` (`h1`–`h5` base), `1.12`, `1.15`, `1.18`, `1.2`, `1.25`, `1.3`, `1.32`, `1.36`, `1.4`, `1.42`, `1.45`, `1.5`, `1.55`, `1.6`, `1.65`, `1.68`, `1.7`, `1.72`, `1.75`, `1.76`, `1.78` (body default — set on `body`), `1.85` (loosest body).

### Letter-spacing

Two clusters: **tight** for display type, **wide** for eyebrows.

Tight: `-0.05em`, `-0.04em`, `-0.035em`, `-0.03em`, `-0.025em` (`h1`–`h5` default), `-0.02em`, `-0.015em`, `-0.01em`, `-0.005em`.

Wide: `0.01em`, `0.02em`, `0.04em`, `0.05em`, `0.06em`, `0.08em`, `0.1em`, `0.12em`, `0.14em`, `0.16em`, `0.18em`, `0.22em` (only the LIVE label).

### Observations

- **The `--mono` token is a lie.** It's declared as `'Plus Jakarta Sans', monospace` and used semantically across ~30 element rules to mark "this is a metadata/eyebrow label" — but visually it falls back to the same primary sans. If a real monospace is ever added, this aliasing flips a *huge* number of small labels at once.
- **No size scale.** There are 25+ distinct size values, with arbitrary half-steps. Eyebrow sizes alone include `9px`, `9.5px`, `10px`, `10.5px`, `11px`, `11.5px` — most of which are visually indistinguishable.
- **Headline sizing is fully `clamp()`-driven** and lives in 13 separate component-level rules. There's no shared "display-XL / display-L / display-M" naming.
- **The hero H1 is the only place reaching 86px.** All other displays cap below 62px.
- **Italic emphasis pattern** is consistent: every `h1`/`h2` with a gradient text-fill uses `em { font-weight:400; font-style:italic; -webkit-text-fill-color:var(--purple-light); letter-spacing:-0.02em; }` to break the gradient with a purple italic word. This is a strong, repeatable identity move worth canonicalizing.
- **The serif quote treatment** (`Georgia`, italic, oversized opacity-32% curly glyph, dash-rule attribution) appears in three places with near-identical structure — clear candidate for a single tokenized pattern.

### Open questions

- Do we want a canonical 8–10 step size scale, or keep per-component clamp() recipes?
- Should the half-step sizes (`9.5`, `10.5`, `11.5`, `12.5`, `14.5px`) be snapped to the nearest whole pixel?
- Is the `--mono` semantic alias worth keeping (in case a real monospace is added later), or should it be retired and these labels just rendered with the primary font and the existing eyebrow class?
- Should the Georgia serif quote treatment become a documented motif (e.g. "editorial pull-quote") with its own tokens?

---

## Spacing

The homepage uses a **dense but non-uniform spacing ramp**, mostly in 2px / 4px / 8px increments but with frequent off-grid values like `13px`, `22px`, `26px`, `44px`, `72px`.

### Scale (pixel values actually used on the homepage)

`1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `14`, `16`, `18`, `20`, `22`, `24`, `26`, `28`, `30`, `32`, `36`, `40`, `44`, `48`, `56`, `60`, `64`, `72`, `80`, `96`.

### Section padding (vertical / horizontal recipes)

| token_key | value | section |
|---|---|---|
| `space-section-100` | `100px` | proof-bar bottom-only |
| `space-section-120` | `120px` | dual-path top, vc-wrap top, sp-wrap, final-cta-v5 bottom |
| `space-section-140` | `140px` | proof-bar top, bhq-wrap, emp-wrap, who-wrap, final-cta-v5 top |
| `space-section-180` | `180px` | hero top (clears the floating nav) |

Horizontal section padding is consistent at `48px` desktop / `28px` tablet / `20–28px` mobile across nearly every section.

### Container max-widths

| token_key | value | where |
|---|---|---|
| `container-max-default` | `1200px` | most inner content |
| `container-max-narrow` | `1100px` | empowerment, emp-services, vc-card |
| `container-max-wide` | `1280px` | proof-bar |
| `container-max-text-narrow` | `980px` | second-proof |
| `container-max-text` | `780px` | final-cta-v5 inner, vc-body |
| `container-max-reading` | `760px` | bhq-header, emp-header, who-header, emp-body |
| `container-max-subhead` | `640px` | various centered subheads |
| `container-max-final-cta` | `600px` | final-cta-v5 paragraph cap |

### Nav-specific

`nav-pill-max-width: 820px` / `nav-mega-width: 720px` / `nav-pill-height: 56px` / `nav-pill-offset-top: 16px`.

### Observations

- **No formal scale.** 33 distinct pixel values are in active use. Some near-duplicates (`9 / 10 / 11`, `13 / 14`, `22 / 24 / 26 / 28`, `44 / 48`) look like accumulated decisions rather than intent.
- **Section vertical padding is the loudest signal** in the system. The big-section pattern is `140px–200px` top/bottom on desktop, collapsing to `60–100px` on tablet and `48–88px` on mobile. This is the closest thing to a documented rhythm.
- **Container widths are very fragmented** — at least 8 different max-widths in use. Most rooms (`1200px` and `760px`) carry the load; the others are one-off section caps.
- **Inline `gap` values are everywhere** and rarely match `padding` decisions in the same component (e.g. a card with `padding: 36px 32px` and `gap: 12px`). Will need to decide whether to canonicalize each component's "compact / standard / loose" stack.
- **No declared `space-*` CSS variables.** Every pixel literal is hard-coded.

### Open questions

- Should we collapse to a 4px / 8px scale (e.g. `space-4 = 4`, `space-8 = 8`, … up to `space-200 = 200`) and snap off-grid values like `13`, `22`, `26`, `44`?
- Section padding should clearly be tokenized (`section-pad-sm / md / lg / xl`). Is the right desktop-default `140px` or `180px`?
- Are the eight different container widths intentional editorial choices, or should we converge on 3–4 standard widths (`reading`, `default`, `wide`)?

---

## Motion

The homepage runs **one default transition** (`var(--duration) var(--ease)`) and adds component-specific durations for entry animations, quote crossfades, and decorative loops.

### Duration

| token_key | value | role |
|---|---|---|
| `duration-default` (`--duration`) | `0.6s` | shared on most hover transitions |
| `duration-instant` | `0.2s` | mega-menu open/close |
| `duration-fast` | `0.22s` | mega-card hover |
| `duration-fast-2` | `0.24s` | pill-tooltip |
| `duration-medium` | `0.28s` | modal enter, mega-icon hover |
| `duration-medium-2` | `0.3s` | nav-caret rotation, hamburger |
| `duration-mid` | `0.4s` | nav-link color, bhq active rail, footer hover |
| `duration-long` | `0.5s` | bhq-mock-variant fade, emp-pair-line stroke |
| `duration-longer` | `0.7s` | proof-quote crossfade, del-card reveal |
| `duration-longest` | `0.8s` | `.scroll-reveal` entrance |

**Pulses / floats:** `1.8s` (cb-live), `2s` (eco-thread pulse), `2.5s` (mobile dot-hint), `5.2s–7s` (eco-node floats `fl1` / `fl2`).

**Marquees / orbits:** `40s` (marquee-strip + eco-orbit-1), `60s` (eco-orbit-2 reverse), `80s` (cb-track), `56s` (legacy pills).

### Easing

| token_key | value | role |
|---|---|---|
| `easing-default` (`--ease`) | `cubic-bezier(0.16, 1, 0.3, 1)` | universal — used for every UI transition |
| `easing-overshoot` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | eco-node reveal, mobile node-inner |
| `easing-linear` | `linear` | infinite-loop marquees and orbits |
| `easing-ease-in-out` | `ease-in-out` | floats and pulses |
| `easing-ease` | `ease` | `@keyframes fadeUp`, `mobileDotReveal` |

### Stagger patterns

- **Scroll-reveal:** siblings receive incremental `transition-delay` of `0.08s` through `0.28s` based on nth-child position.
- **Empowerment pairs:** each pair offsets by `calc(var(--i) * 90ms)` plus a `+180ms` offset on the line-draw stroke animation.

### Observations

- **One canonical ease** is used absolutely everywhere (`cubic-bezier(0.16, 1, 0.3, 1)`). This is a strong signature.
- **Ten distinct UI durations** between `0.2s` and `0.8s` — most overlapping. The `0.22 / 0.24 / 0.28 / 0.3` cluster is doing similar work in different components.
- **`prefers-reduced-motion`** is handled in two specific places: the brand-HQ mock variants and the empowerment pair reveal. Most decorative animations (orbit, marquee, pulse, scroll-reveal) do **not** check `prefers-reduced-motion`.
- **Long-running infinite animations** (40s / 60s / 80s) are unique to ambient elements (marquee, orbits, ticker) — they run forever unless paused on `:hover` / `:focus-within`.

### Open questions

- Do we want a documented 3- or 4-step duration scale (`fast / default / slow / entrance`) and retire the half-step cluster?
- Should `prefers-reduced-motion` be applied globally to the decorative loops (marquee, orbits, eco-node floats)?
- Is the universal `cubic-bezier(0.16, 1, 0.3, 1)` the canonical brand ease? It has noticeable overshoot — worth confirming.

---

## Shadow

Shadows on the homepage fall into two families: **neutral elevation** (dark-on-dark drop shadows with an inner-bevel hairline) and **purple glow** (CTA, rails, globe, live dot).

### Elevation recipes

| token_key | recipe |
|---|---|
| `shadow-nav-idle` | `0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.03) inset` |
| `shadow-nav-scrolled` | `0 4px 20px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.03) inset` |
| `shadow-cta-primary-idle` | `0 2px 16px var(--purple-glow), 0 0 0 1px rgba(139,109,181,0.2) inset` |
| `shadow-cta-primary-hover` | `0 4px 28px rgba(139,109,181,0.35), 0 0 0 1px rgba(180,148,214,0.3) inset` |
| `shadow-eco-node-idle` | `0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04) inset` |
| `shadow-eco-node-hover` | `0 12px 40px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.06) inset` |
| `shadow-modal` | `0 32px 100px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.03) inset` |
| `shadow-pill-tooltip` | `0 12px 40px rgba(0,0,0,0.55), 0 0 0 1px rgba(139,109,181,0.08) inset` |
| `shadow-nav-mega` | `0 24px 64px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.04) inset` |
| `shadow-bhq-visual` | `0 24px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(139,109,181,0.06) inset` |
| `shadow-pill-chip-hover` | `0 4px 16px rgba(139,109,181,0.15)` |

### Glow recipes

| token_key | recipe |
|---|---|
| `shadow-globe-drop` | `drop-shadow(0 0 60px rgba(139,109,181,0.18))` on `canvas#globe` |
| `shadow-globe-pulse-mobile` | stacked `drop-shadow(0 0 80px …) drop-shadow(0 0 30px …)` on `.globe-pulse` |
| `shadow-rail-active` | `0 0 12px rgba(196,169,224,0.4|0.45)` on active rails |
| `shadow-live-dot-pulse` | `0 0 0 0 rgba(74,222,128,0.55), 0 0 8px rgba(74,222,128,0.55)` (animated) |
| `shadow-eco-thread` | `0 0 6px rgba(196,169,224,0.8)` |
| `shadow-mega-pill-glow` | `0 0 5px rgba(196,169,224,0.55)` |
| `shadow-nav-mark-scrolled` | `0 0 12px rgba(139,109,181,0.35)` (logo mark on scroll) |

### Observations

- **Every elevation shadow uses the same two-part structure:** an outer drop shadow + a `0 0 0 1px ... inset` hairline. This is consistent enough to be the canonical shadow primitive.
- **Elevation depth ladder** seems to be (from light → heavy): pill-chip → CTA → nav-idle / eco-node-idle → nav-scrolled / eco-node-hover → nav-mega / bhq-visual → modal. Five-step ladder, plausible to canonicalize.
- **The inset hairline color varies** between `rgba(255,255,255,0.03)`, `0.04`, `0.06`, and `rgba(139,109,181,0.06|0.08)`. Three or four functionally-identical recipes.
- **Globe filter** uses `drop-shadow` (filter syntax), not box-shadow — separate code path. Worth noting that the mobile pulse stacks two drop-shadows for a layered halo.
- **No shadow tokens exist as CSS variables** — every recipe is hand-coded in component CSS.

### Open questions

- Should the shadow system collapse to a documented elevation ladder (`shadow-1 / shadow-2 / shadow-3 / shadow-4 / shadow-modal`)?
- Should the "inset hairline" be its own token (e.g. `shadow-bevel-subtle`) layered onto any elevation?
- Is `shadow-globe-drop` a system token (purple aura primitive) or globe-specific?

---

## Radius

| token_key | value | role |
|---|---|---|
| `radius-sm` (`--radius-sm`) | `10px` | form inputs, mobile menu items |
| `radius-md` (`--radius-md`) | `16px` | tooltips, small cards |
| `radius-lg` (`--radius-lg`) | `24px` | hero stats, bhq-visual, emp-services |
| `radius-xl` (`--radius-xl`) | `32px` | modal, vc-card |
| `radius-pill` | `100px` | buttons, nav, tags, status chips |
| `radius-circle` | `50%` | globe, dots, icon containers |

### Ad-hoc radii used outside the scale

`4px` (bhq-mock-bar), `6px` (bhq-mock-nav span), `7px`, `8px` (nav-mega-card, mock grid cells, nav-mark icon), `9px` (nav-mega-icon container), `12px`, `14px` (eco-node-inner), `18px` (nav-mega panel), `20px`.

### Observations

- **The `:root` ramp (10 / 16 / 24 / 32)** is clean and used consistently for major surfaces.
- **But the nav mega menu uses its own ramp** (`8px` cards, `9px` icons, `18px` panel). These don't match the `:root` scale.
- **The eco-node chips are `14px`**, between `--radius-sm` (10px) and `--radius-md` (16px) — almost certainly should be one of those instead.
- **`100px` pill** is a magic number repeated ~20 times across CSS files — clearly canonical, but never extracted into a variable.

### Open questions

- Do we want to extend the official radius scale to include `8px` (small chips) and retire the ad-hoc `4 / 6 / 7 / 9 / 14 / 18 / 20px` values?
- Should `100px` (pill) and `50%` (circle) become tokens like `--radius-pill` and `--radius-circle`?

---

## Cross-cutting observations

1. **Strong identity signatures worth preserving as canon:**
   - Single typeface (`Plus Jakarta Sans`) at `800` weight for all display text, with `400 italic` purple-light em spans breaking gradient headlines.
   - Universal ease `cubic-bezier(0.16, 1, 0.3, 1)`.
   - Two-part shadow recipe (drop + inset hairline).
   - Headline gradient `linear-gradient(160deg, #fff 30%, var(--accent))` reused identically across hero, vc-card, sp-blockquote, final-cta v5.
   - Editorial serif pull-quote pattern (Georgia + oversized `0.32` opacity glyph + dash-rule attribution) — used 3× verbatim.
   - Vertical "rail" indicator (1–2px purple-light vertical line + `0 0 12px` glow) — used on `.bhq-list-item`, `.proof-pager-item`.

2. **Identity drift worth confronting in the canon phase:**
   - **Two brand purples coexist:** `--purple #8B6DB5` (UI) vs. `#7B5EA7 (rgb 123,94,167)` (hero globe). Visually different shades.
   - **Three different "lavender accents":** `--accent #D4BEE8`, raw `rgba(196,169,224,*)`, `rgba(180,148,214,0.3)` (CTA hover inset). Likely overlap.
   - **20-step alpha ramp** on the brand purple with no scale documentation.
   - **`--mono` is a font alias that resolves to the same family** as `--font`.
   - **Half-pixel font sizes** (`9.5`, `10.5`, `11.5`, `12.5`, `13.5`, `14.5`) interleave with whole-pixel ones with no apparent system.
   - **Section radii drift** in the nav mega menu (8/9/18) vs. the rest of the system (10/16/24/32).

3. **What is *not* tokenized as CSS vars but probably should be:**
   - Spacing scale (currently all literal pixels).
   - Section padding rhythm (`140px / 100px / 60px`).
   - Shadow elevation ladder.
   - Pill radius (`100px`) and circle radius (`50%`).
   - The serif-quote font family.

4. **What is in `:root` but not used on the homepage:**
   - `--warm: #E8C9A0`
   - `--red: rgba(239,68,68,1)`

   These exist in the brand system but render only on other pages (or not at all). Per the "homepage only" rule, they are not included as token rows in this inventory.

---

## Handoff notes for the canon-decisions phase

- **All decisions above are observations only.** No canonicalization has been performed. The JSON file (`docs/visual-identity-inventory-homepage.json`) is the raw record; this MD is the narrative companion.
- **Row count:** the JSON inventory contains **~230 token rows** across the six categories. Color is the densest (~70 rows including the alpha ramp), typography second (~75 rows), then spacing (~50), motion (~22), shadow (~18), radius (~12).
- **`is_primary` flagging in the JSON** reflects a working hypothesis about which decisions feel canonical (single-most-used surface, default body size, default eyebrow size, the brand purple itself) vs. which feel supporting/ad-hoc. The canon phase should re-evaluate these flags.
- **No "ad hoc" tag was added,** but every off-system value carries a description that flags its scope (e.g. "Ad-hoc surface color used only for…").
- **Mobile responsive rules** were inspected but only token-affecting ones (e.g. the mobile-only `0 0 80px` globe pulse, the mobile eco-node radial layout) are inventoried. Pure layout breakpoints (column collapses, font-size reductions in media queries) were not extracted as separate rows — the design intent is captured at the canonical (desktop) value.
