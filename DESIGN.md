# Design: Skyscape Photography (Brand Kit Rev 3.0)

Locked design system for Skyscape Photography (*299 m AGL down to touchdown*), synced to `Skyscape_Brand_Assets - Antigravity` (Rev 3.0, `www.skyscapephoto.com`). Future design changes read this file first and defer to it. Amend intentionally when the system evolves.

## System
- **Genre:** Editorial · Atmospheric (fine-art aerial monograph × precision aviation deck)
- **Palette:** **Monochrome Darkroom Obsidian, Silver Bone & one quiet Warm Sand accent.** Photographs own 100% of the chroma; all UI chrome, airborne telemetry, and headings stay neutral silver/white (`#F2F1ED` / `#C8CDD3` / `#A8ACB2` / `#7E848C`). Muted **Warm Sand (`#C99A6B` / `#D8B185`)** is reserved strictly for focal and touchdown moments (landed altimeter state, quote top rule, active `Thermal` pill, Featured Plate & Contact accents, Instagram links, high-crest LiDAR glints). Muted crimson (`#C45C50`) is used solely for the `REC` tally dot. Zero blue text, zero neon.
- **Backdrop Texture:** Matte obsidian skylight (`.atm-field`), two subtly pulsating GPU-composited **procedural aerial LiDAR stipple relief** canvases (`#lidarRelief` silver slopes + `#lidarCrests` warm sand ridge glints, zero straight lines, zero radial circles), velvety analog fiber grain (`.film-grain`, `0.044`), and scroll-coupled earth warmth at touchdown (`.earthshift`).
- **Brand Graphics (Rev 3.0):**
  - **Marks:** Boolean-unioned zero-seam vector contours (`#F2F1ED`, `0` C2PA metadata, `viewBox="0 0 236 236"`). Regular cut in header (`public/brand/marks/skyscape-mark-regular-white.svg`); small optical cut in preloader & footer (`public/brand/marks/skyscape-mark-small-white.svg`); solid obsidian 512px PNG for JSON-LD `logo` (`public/brand/marks/skyscape-logo-512.png`).
  - **Wordmark:** Option A locked (`Erode 500` upright `#F2F1ED` `SKYSCAPE` + `Switzer 500` `#A8ACB2` `PHOTOGRAPHY`, `360.18 × 26.14` / `13.78:1`, outlined paths, `0` C2PA) at `public/brand/wordmarks/skyscape-wordmark-single-white.svg`.
  - **Favicons & PWA:** Circular dark/light adaptive SVGs + `48px` & `320px` PNGs in `public/icons/favicons/`, multi-resolution circular `app/favicon.ico` (`16/32/48`), circular `app/icon.png` (`192`), opaque `app/apple-icon.png` (`180`), and PWA icons in `public/icons/pwa/`.
  - **OG / Link Previews:** Horological compass lockup (`public/og/skyscape-og-1200x630.jpg`) + `1024` brand square (`public/og/skyscape-brand-square-1024.png`).
- **Canonical Website String:** `www.skyscapephoto.com` (contact email retained as `skyscapeshoot@gmail.com` per Rev 3.0 sign-off).
- **Copy & Ornament Rules:** Zero italics, zero eyebrow headings, zero em-dashes (`—`) in UI copy/metadata/comments, and no glowing decorative badges or dots on inactive controls.
- **Source of truth:** [app/layout.tsx](app/layout.tsx), [app/manifest.ts](app/manifest.ts), [app/page.tsx](app/page.tsx), [app/globals.css](app/globals.css), [components/TacticalOpticsConsole.tsx](components/TacticalOpticsConsole.tsx), [components/HeaderNav.tsx](components/HeaderNav.tsx), [components/WorkGallery.tsx](components/WorkGallery.tsx), and [components/SkyscapeEngine.tsx](components/SkyscapeEngine.tsx).

## Typography: Aerial Monograph × Avionics Deck

Three distinct registers with strict separation of roles. All fonts are self-hosted at build time (zero external CDN requests, metric-adjusted fallbacks, `font-synthesis-weight: none`). **Strictly upright: zero italics anywhere in the system.**

| Role | CSS Token | Typeface | Weights & Styles | Source / Licence | Used For |
| --- | --- | --- | --- | --- | --- |
| **Display** | `--display` | **Erode** (Indian Type Foundry · Nikhil Ranganathan) | `300`, `400`, `500`, `600` (normal only) | Self-hosted `next/font/local` (`app/fonts/Erode-*.woff2`, 4 files). **ITF FFL:** self-host OK, do not redistribute raw font files. | Balanced upright headlines (`h1`–`h3`, `.beat-l`), masthead wordmark, mobile menu links, Flight Philosophy pull quote, preloader & Flight Log lining numerals, descent HUD figure, gallery/lightbox titles, Contact email CTA. |
| **Body & UI** | `--body` | **Switzer** (Indian Type Foundry) | `400`, `500`, `600` | Self-hosted `next/font/local` (`app/fonts/Switzer-*.woff2`, 3 files). **ITF FFL:** self-host OK, do not redistribute raw font files. | Body prose, lede paragraphs, top navigation links, hero/contact meta labels & values, lens mode switcher (`Color`, `Thermal`, `Mono IR`), preloader status text & metric labels, altimeter status label (`HOVER`, `DESCENT`, `LANDED`), filter pills, pagination buttons, gallery locations, quote attribution, footer copyright & return link. |
| **Avionics / Telemetry** | `--mono` | **B612 Mono** (Airbus × ENAC × Intactile Design) | `400`, `700` | Build-time self-hosted `next/font/google` (`B612_Mono`). **SIL OFL 1.1:** safe to bundle & share. | **Instrument values only:** preloader live metric values, GPS/coordinates, altimeter rail ticks, altitude readout numeral & unit, hero HUD coordinates/AGL, altitude bands (`.beat-k` at `400`), audio toggle (`400`), gallery specs/altitude badges/counts/page numbers, Flight Log indices (`01`–`08`) & units (`+`, `h`, `km`, `m`, `min`), pilot coords badge/`REC`, lightbox telemetry values, sensor legend. |

### Typography & Color Rules
- **Zero italics anywhere:** Both `Erode-Italic.woff2` and `Erode-LightItalic.woff2` are deleted. Every headline and the Flight Philosophy quote render upright (`font-style: normal`).
- **No weight synthesis:** Only reference `Erode` (`300`, `400`, `500`, `600`), `Switzer` (`400`, `500`, `600`), and `B612 Mono` (`400`, `700`). Never use `500`/`600` on `--mono`.
- **Poised scale & hero parity:**
  - Opening hero `h1` (`.d1`): `clamp(36px, 4vw, 62px)`, `font-weight: 300`, `letter-spacing: -0.034em`, `line-height: 0.98`. Mobile (`≤420px`): `clamp(32px, 9vw, 44px)`. Ultrawide: `clamp(64px, 4.2vw, 78px)` (`≥1800px`), `clamp(72px, 4.2vw, 86px)` (`≥2560px`).
  - Hero scroll beats (`.beat-l`): `clamp(30px, 3.3vw, 50px)`, `font-weight: 300`, `letter-spacing: -0.028em`, `line-height: 1.03`. Tucked bottom-left (`max-width: none; margin-inline: 0;` on `.hero-beats .wrap`, `padding-bottom: clamp(54px, 7vh, 72px)`).
  - Both `.hero-main-group .d1` and `.beat-l` render in full-brightness `#F2F1ED`, with `.em-part` stepping cleanly from `300` to `400` upright (zero blue tint, zero washed-out gray).
  - Non-hero section headings (`.d2`) use subtle tonal recession (`rgba(242, 241, 237, .66)`) on `.em-part`, with `var(--brass-hi)` on Featured Plate and Contact.
- **Numeric discipline:** `font-variant-numeric: lining-nums tabular-nums` (`"lnum" 1, "tnum" 1`) on Flight Log, preloader (`#preNum` locked `min-width: 2.05ch`), and HUD display numerals; `"tnum" 1, "zero" 1` on `B612 Mono` telemetry.

## Key UI Components & Alignment
- **Preloader (`#pre`):** Paints immediately at `opacity: 1` with frame-0 scrollbar-width compensation, monotonic `easeOutCubic` progression, deferred WebGL initialization (`+1 rAF`), and staggered `im.decode()` texture uploads. Layers a top-down orthographic **DJI Air 2S blueprint SVG** (`0.42s` anti-strobe counter-rotating rotors, no `drop-shadow` re-rasterization) over a concentric optical azimuth dial with a subtle breathing focus ring (`.pre-focus-ring`). Exits directly onto the pre-rendered hero (`opacity: 0, scale: 1.016`).
- **Hero Lens Switcher (`TacticalOpticsConsole.tsx`):** `32px` height-locked (`30px` at `≤768px`) mechanical capsule matching `.audio-btn`, featuring a rotating 6-blade aperture iris glyph and a `ResizeObserver`-measured sliding `.optics-thumb` (`Color`: `#F2F1ED`, `Thermal`: Ironbow copper-amber gradient, `Mono IR`: selenium silver gradient). Drives a direct circular camera-shutter iris wipe in WebGL across authentic **FLIR Ironbow LWIR** (with MSX structural edge crispness) and **720nm Near-Infrared Wood Effect** shaders, plus a contextual `#opticsReadout` scale legend (hidden in `Color` mode and at `≤900px`).
- **Header (`HeaderNav.tsx`):** Single scroll source of truth for `.scrolled` with `border-bottom: 1px solid transparent` transitioning smoothly to `var(--line-soft)` (zero white border flash). Desktop nav collapses to hamburger at `≤1180px`; audio pill becomes icon-only at `≤768px`; header wordmark hides at `≤640px`.
- **Flight Log (`#logGrid`):** 4×2 grid (`2×4` on `≤640px`) featuring 8 bespoke `20×20` (`1.25px` stroke) monoline aviation SVGs paired with `01`–`08` indices, top hairline hover sweep (`silver → Warm Sand`), and GPU-safe per-icon microinteractions. All 8 cells (including `Air 2S`) animate on scroll.
- **Altimeter Rail Card (`.alt-read`):** Fluid width (`width: 100%; max-width: 74px; min-width: 54px;`) inside `--rail` (`78px`, `66px` at `≤1280px`).
- **Viewfinder & Card Safe-Zone Insets:**
  - Hero `.h-corner` brackets sit at `top: clamp(82px, 10vh, 96px)` / `bottom: 28px`, left `calc(var(--rail) + var(--gutter))`, right `var(--gutter)`. `.hud`, `.hero-in`, and `.hero-beats` inset cleanly inside. Legacy `.cue` scroll indicator was removed.
  - About `.p-frame` and Contact `.contact-pilot-frame` use a single `.reticle` (`inset: 13px`) with inset corner badges.
- **Hero Seam Prevention:** `.hero` uses `clip-path: inset(0)`, `isolation: isolate`, and `background: var(--ink)`; `.hero-tint` extends to `bottom: -2px` ending in solid `var(--ink)` with a `4px` `.hero::after` seal; `.about` overlaps `margin-top: -2px` with `.about::before` feather.

## Tokens (`app/globals.css`)
```css
:root {
  /* colour: Monochrome Darkroom Obsidian, Silver Bone & quiet Warm Sand accent (Rev 3.0) */
  --void: #07080A;         /* OLED social graphics, covers & motion exports */
  --ink: #0B0D0F;          /* core darkroom canvas & ink on light */
  --ink-2: #121518;
  --ink-3: #191C20;
  --earth: #15120E;
  --white: #F2F1ED;
  --fog: #A8ACB2;
  --dim: #7E848C;          /* dark backgrounds only (5.16:1 on #0B0D0F) */
  --slate-paper: #535860;  /* light/paper secondary text (6.34:1 AA on #F2F1ED) */
  --body-paper: #343940;   /* light/paper body prose (10.97:1 AAA on #F2F1ED) */
  --haze: #C8CDD3;
  --brass: #C99A6B;
  --brass-hi: #D8B185;
  --brass-dim: #9A7853;
  --bronze: #7F5F3D;       /* light/paper brand accent (5.15:1 AA on #F2F1ED) */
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

## Motion & Accessibility
- All atmospheric layers (`.atm-field`, `.lidar-wrap`, `.earthshift`, `.film-grain`) are `position: fixed; pointer-events: none;`, animating exclusively via GPU `transform` and `opacity`.
- `prefers-reduced-motion: reduce` halts `.lidar-base`, `.lidar-crests`, `.pre-dial`, `.pre-focus-ring`, `.pre-rotor`, `.pre-led`, `.shutter-ring`, and `.optics-iris.snap` animations.
