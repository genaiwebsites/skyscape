# Design: Skyscape Photography

Locked design system for Skyscape Photography (*299 m AGL down to touchdown*). Future design changes read this file first and defer to it. Amend intentionally when the system evolves.

## System
- **Genre:** Editorial · Atmospheric (fine-art aerial monograph × precision aviation deck)
- **Palette:** **Monochrome Darkroom Obsidian, Silver Bone & one quiet Warm Sand accent.** Photographs own 100% of the chroma; all UI chrome, airborne telemetry, radar strokes, and headings stay neutral silver/white (`#F2F1ED` / `#C8CDD3` / `#A8ACB2` / `#7E848C`). Muted **Warm Sand (`#C99A6B` / `#D8B185`)** is reserved strictly for focal and touchdown moments (landed altimeter state, quote top rule, active `Thermal` pill, Featured Plate & Contact accents, Instagram links). Muted crimson (`#C45C50`) is used solely for the `REC` tally dot. Zero blue text, zero neon.
- **Backdrop Texture:** Clean darkroom depth wash (`.atm-field`), calibrated `144px` crosshair dot-grid (`.sky-optic-grid`), slow-rotating aeronautical nadir compass with staggered radio-altimeter ping rings (`.sky-optic-svg`, GPU-only `transform`/`opacity`), velvety analog film grain (`.film-grain`, `0.036`), and subtle earth warmth at touchdown (`.earthshift`). No synthetic contour blobs.
- **Copy & Ornament Rules:** Zero italics, zero eyebrow headings, zero em-dashes (`—`) in UI copy/metadata/comments, and no glowing decorative badges or dots on inactive controls.
- **Source of truth:** [app/layout.tsx](app/layout.tsx), [app/page.tsx](app/page.tsx), [app/globals.css](app/globals.css), [components/TacticalOpticsConsole.tsx](components/TacticalOpticsConsole.tsx), [components/HeaderNav.tsx](components/HeaderNav.tsx), [components/WorkGallery.tsx](components/WorkGallery.tsx), and [components/SkyscapeEngine.tsx](components/SkyscapeEngine.tsx).

## Typography: Aerial Monograph × Avionics Deck

Three distinct registers with strict separation of roles. All fonts are self-hosted at build time (zero external CDN requests, metric-adjusted fallbacks, `font-synthesis-weight: none`). **Strictly upright: zero italics anywhere in the system.**

| Role | CSS Token | Typeface | Weights & Styles | Source | Used For |
| --- | --- | --- | --- | --- | --- |
| **Display** | `--display` | **Erode** (Indian Type Foundry · Nikhil Ranganathan) | `300`, `400`, `500`, `600` (normal only) | Self-hosted `next/font/local` (`app/fonts/Erode-*.woff2`, 4 files) | Balanced upright headlines (`h1`–`h3`, `.beat-l`), masthead wordmarks (header, preloader, footer, pilot caption), mobile menu links, Flight Philosophy pull quote, preloader & Flight Log lining numerals, descent HUD figure, gallery/lightbox titles, Contact email CTA. |
| **Body & UI** | `--body` | **Switzer** (Indian Type Foundry) | `400`, `500`, `600` | Self-hosted `next/font/local` (`app/fonts/Switzer-*.woff2`, 3 files) | Body prose, lede paragraphs, top navigation links, hero/contact meta labels & values, lens mode switcher (`Color`, `Thermal`, `Mono IR`), preloader status text & metric labels, altimeter status label (`HOVER`, `DESCENT`, `LANDED`), filter pills, pagination buttons, gallery locations, quote attribution, footer copyright & return link. |
| **Avionics / Telemetry** | `--mono` | **B612 Mono** (Airbus × ENAC × Intactile Design) | `400`, `700` | Build-time self-hosted `next/font/google` (`B612_Mono`) | **Instrument values only:** preloader live metric values, GPS/coordinates, altimeter rail ticks, altitude readout numeral & unit, hero HUD coordinates/AGL, altitude bands, audio toggle, gallery specs/altitude badges/counts/page numbers, Flight Log units (`+`, `h`, `km`, `m`, `min`), pilot coords badge/`REC`, lightbox telemetry values. |

### Typography & Color Rules
- **Zero italics anywhere:** Both `Erode-Italic.woff2` and `Erode-LightItalic.woff2` are deleted. Every headline and the Flight Philosophy quote render upright (`font-style: normal`).
- **No weight synthesis:** Only reference `Erode` (`300`, `400`, `500`, `600`), `Switzer` (`400`, `500`, `600`), and `B612 Mono` (`400`, `700`). Never use `500`/`600` on `--mono`.
- **Poised scale & hero parity:**
  - Opening hero `h1` (`.d1`): `clamp(36px, 4vw, 62px)`, `font-weight: 300`, `letter-spacing: -0.034em`, `line-height: 0.98`. Mobile (`≤420px`): `clamp(32px, 9vw, 44px)`. Ultrawide: `clamp(64px, 4.2vw, 78px)` (`≥1800px`), `clamp(72px, 4.2vw, 86px)` (`≥2560px`).
  - Hero scroll beats (`.beat-l`): `clamp(30px, 3.3vw, 50px)`, `font-weight: 300`, `letter-spacing: -0.028em`, `line-height: 1.03`.
  - Both `.hero-main-group .d1` and `.beat-l` render in full-brightness `#F2F1ED`, with `.em-part` stepping cleanly from `300` to `400` upright (zero blue tint, zero washed-out gray).
  - Non-hero section headings (`.d2`) use subtle tonal recession (`rgba(242, 241, 237, .66)`) on `.em-part`, with `var(--brass-hi)` on Featured Plate and Contact.
- **Numeric discipline:** `font-variant-numeric: lining-nums tabular-nums` (`"lnum" 1, "tnum" 1`) on Flight Log, preloader, and HUD display numerals; `"tnum" 1, "zero" 1` on `B612 Mono` telemetry.
- **Wrapping & measure:** `text-wrap: balance` on display titles, `text-wrap: pretty` on prose/ledes, `white-space: nowrap` on nav links, buttons, and wordmarks. Body prose measure capped at `60ch`.

## Key UI Components & Alignment
- **Preloader (`#pre`):** Minimalist optical darkroom opening matching the main canvas (`#111519` -> `#0B0D0F`, `.pre-optic-grid` at `0.055`). Layers a precision top-down orthographic **DJI Air 2S blueprint SVG** (swept tapered arms, folding joints, dorsal battery seamlines, charge micro-dots, obstacle sensors, 1" CMOS nose gimbal, counter-rotating CW/CCW rotors, pinpoint nav LEDs) over a concentric optical radar dial (`90s` drift, `5°`/`30°` ticks, staggered `3.8s` expanding ping rings). Borderless live telemetry flanks the stage; bottom shows `Erode Light` altitude counter (`000` -> `299 m AGL`), coordinates, plain `Switzer 500` status text, and a `1px` solid `#F2F1ED` hairline progress bar.
- **Hero Lens Switcher (`TacticalOpticsConsole.tsx`):** Clean borderless-item segmented pill labeled **`Color`** · **`Thermal`** · **`Mono IR`** (`Switzer 500`, `11.5px`, `aria-pressed`, no permanent dots). Active state uses a solid inverted pill (`#F2F1ED` fill / `#0B0D0F` ink for `Color` and `Mono IR`; `#C99A6B` fill / `#0B0D0F` ink for `Thermal`).
- **Altimeter Rail Card (`.alt-read`):** Fluid width (`width: 100%; max-width: 74px; min-width: 54px;`) inside `--rail` (`78px`, `66px` at `≤1280px`). Matte obsidian glass with subtle inner top highlight, `1.5px` top accent bar (`#C8CDD3` airborne, `#C99A6B` landed), `B612 Mono` readout (`299 M`), hairline divider, and compact `Switzer 500` status (`HOVER`, `DESCENT`, `LANDED`).
- **Viewfinder & Card Safe-Zone Insets:**
  - Hero `.h-corner` brackets sit at `top: clamp(82px, 10vh, 96px)` / `bottom: 28px`, left `calc(var(--rail) + var(--gutter))`, right `var(--gutter)`. `.hud`, `.hero-in`, and `.hero-beats` inset `+22px` inside the brackets (`+20px` at `≤900px`); `.cue` sits at `right: calc(var(--gutter) + 22px); bottom: 40px;` (`bottom: 34px` at `≤900px`) with `clamp(108px, 13.5vh, 148px)` bottom clearance on hero copy.
  - About `.p-frame` and Contact `.contact-pilot-frame` use a single `.reticle` (`inset: 13px`) with `.p-badge` (`top: 22px; left: 22px`) and `.ch-telemetry` (`top: 22px; right: 22px`) inset cleanly inside.
  - Work `.bento-card` uses `.bento-reticle` (`inset: 10px`), `.bento-top-meta` (`top: 20px; left: 20px; right: 20px`), and `.bento-bottom-info` (`bottom: 0; left: 0; right: 0; padding: 22px 20px 20px`). Standard `left`/`right` used everywhere (no Tailwind `inset-x`).
- **Hero Seam Prevention:** `.hero` uses `clip-path: inset(0)`, `isolation: isolate`, and `background: var(--ink)`; `.hero-tint` extends to `bottom: -2px` ending in solid `var(--ink)` (`97%–100%`) with a `4px` `.hero::after` seal; `.about` overlaps `margin-top: -2px` with a vertical `.about::before` feather (`var(--ink)` -> transparent) to prevent WebGL subpixel bleed across DPR scales.

## Tokens (`app/globals.css`)
```css
:root {
  /* colour: Monochrome Darkroom Obsidian, Silver Bone & quiet Warm Sand accent */
  --ink: #0B0D0F;
  --ink-2: #121518;
  --ink-3: #191C20;
  --earth: #15120E;
  --white: #F2F1ED;
  --fog: #A8ACB2;
  --dim: #7E848C;
  --haze: #C8CDD3;
  --brass: #C99A6B;
  --brass-hi: #D8B185;
  --brass-dim: #9A7853;
  --amber: #C99A6B;
  --rec: #C45C50;
  --line: rgba(242, 241, 237, .13);
  --line-soft: rgba(242, 241, 237, .06);
  --line-brass: rgba(201, 154, 107, .32);

  /* families: Aerial Monograph (Erode) x Swiss UI (Switzer) x Airbus Avionics (B612 Mono) */
  --display: var(--font-erode), Georgia, serif;
  --body: var(--font-switzer), system-ui, -apple-system, sans-serif;
  --mono: var(--font-b612-mono), ui-monospace, monospace;

  /* Fluid Type Scale */
  --t-mono: clamp(10.5px, .74vw, 11.5px);
  --t-cap: clamp(13px, .88vw, 14.5px);
  --t-body: clamp(15px, 1vw, 16.5px);
  --t-lead: clamp(16.5px, 1.18vw, 19.5px);
  --d4: clamp(20px, 1.55vw, 26px);
  --d3: clamp(28px, 3vw, 46px);
  --d2: clamp(32px, 3.5vw, 54px);
  --d1: clamp(36px, 4vw, 62px);

  /* Rhythm & Motion */
  --gutter: clamp(18px, 3.6vw, 64px);
  --gap: clamp(18px, 2.4vw, 40px);
  --rail: 78px;
  --max: 1560px;
  --sec: clamp(88px, 13vh, 180px);
  --ease: cubic-bezier(.19, 1, .22, 1);
}
```

## Distinct Hex Palette (`app/globals.css`)
- **Surfaces:** `#090B0D`, `#0B0D0F`, `#0D1014`, `#0F0E0C`, `#111519`, `#121518`, `#15120E`, `#191C20`
- **Neutrals & Text:** `#F2F1ED`, `#C8CDD3`, `#A8ACB2`, `#7E848C`
- **Warm Sand Accent:** `#9A7853`, `#C99A6B`, `#D8B185`
- **Camera Tally Dot Only:** `#C45C50`

## Motion & Accessibility
- All atmospheric layers (`.atm-field`, `.sky-optic-grid`, `.sky-optic-bg`, `.earthshift`, `.film-grain`) are `position: fixed; pointer-events: none;`, animating exclusively via GPU `transform` and `opacity`.
- `prefers-reduced-motion: reduce` halts `.sky-optic-dial`, `.sky-ping`, `.pre-dial`, `.pre-ping`, `.pre-rotor`, and `.pre-led` animations and hides expanding ping rings.
- `components/SkyscapeEngine.tsx` preserves semantic `.em-part` spans during character splitting without inline styles.
