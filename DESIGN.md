# Design: Skyscape Photography

Locked design system for Skyscape Photography (*299 m AGL down to touchdown*). Future design changes read this file first and defer to it. Amend intentionally when the system evolves.

## System
- **Genre:** Editorial · Atmospheric (fine-art aerial monograph × precision aviation deck)
- **Palette:** **Monochrome Darkroom Obsidian, Silver Bone & one quiet Warm Sand accent.** Photographs own 100% of the chroma; all airborne UI, telemetry, radar lines, and headings use pure neutral silver/white (`#F2F1ED` / `#C8CDD3` / `#A8ACB2` / `#7E848C`), with muted **Warm Sand (`#C99A6B`)** reserved strictly for focal/touchdown moments (landed altimeter state, quote rule, Thermal active pill, Featured Plate & Contact accents, Instagram links). Zero blue text, zero neon.
- **Backdrop Texture:** Clean darkroom depth wash (`.atm-field`) + calibrated viewfinder crosshair dot-grid (`.sky-optic-grid`) + slow-rotating aeronautical nadir compass with staggered radio-altimeter ping rings (`.sky-optic-svg`, GPU-only `transform`/`opacity`) + velvety analog film grain (`.film-grain`, `0.036`) + gentle earth warmth at touchdown (`.earthshift`). No busy synthetic contour blobs.
- **Source of truth:** [app/layout.tsx](app/layout.tsx), [app/page.tsx](app/page.tsx), and [app/globals.css](app/globals.css)

## Typography: Aerial Monograph × Avionics Deck

Three distinct registers with strict separation of roles. All fonts are self-hosted at build time (zero external CDN requests, metric-adjusted fallbacks, `font-synthesis-weight: none`). **Strictly upright: zero italics anywhere in the system.**

| Role | CSS Token | Typeface | Weights & Styles | Source | Used For |
| --- | --- | --- | --- | --- | --- |
| **Display** | `--display` | **Erode** (Indian Type Foundry · Nikhil Ranganathan) | `300`, `400`, `500`, `600` (normal only) | Self-hosted `next/font/local` (`app/fonts/Erode-*.woff2`) | Balanced upright headlines (`h1`–`h3`, `.beat-l`), masthead wordmarks (header, preloader, footer, pilot caption), mobile menu links, Flight Philosophy pull quote, Flight Log lining numerals, descent HUD figure, gallery/lightbox titles, Contact email CTA. |
| **Body & UI** | `--body` | **Switzer** (Indian Type Foundry) | `400`, `500`, `600` | Self-hosted `next/font/local` (`app/fonts/Switzer-*.woff2`) | Body prose, lede paragraphs, top navigation links, hero/contact meta labels & values, filter pills, pagination buttons, gallery locations, quote attribution, footer copyright & return link. No eyebrow headings. |
| **Avionics / Telemetry** | `--mono` | **B612 Mono** (Airbus × ENAC × Intactile Design) | `400`, `700` | Build-time self-hosted `next/font/google` (`B612_Mono`) | **Instrument data only:** preloader flight metrics (`PITCH`, `ROLL`, `V/S`, `WIND`, `LATENCY`, `GPS`, status), left altimeter rail & readout chip, hero HUD coordinates/AGL, altitude bands, optics console (`RGB`/`FLIR`/`NEG IR`), audio toggle, gallery specs/altitude badges/counts/page numbers, Flight Log units (`+`, `h`, `km`, `m`, `min`), pilot coords badge/REC, lightbox telemetry. |

### Typography & Color Rules
- **Zero italics anywhere.** Both `Erode-Italic.woff2` and `Erode-LightItalic.woff2` are removed. Every headline and the Flight Philosophy quote render upright (`font-style: normal`).
- **One quiet accent on monochrome darkroom walls:**
  - Neutral gallery chrome and all airborne labels (`.beat-k`, `.sc-band`, `.lb-tele`, altimeter, radar dial, crosshair grid) use crisp neutral silver/white (`#F2F1ED` / `#C8CDD3` / `#A8ACB2` / `#7E848C`).
  - **Warm Sand (`#C99A6B` / `#D8B185`)** is reserved strictly for focal/touchdown moments (`quote` hairline, `plate`, `contact`, landed altimeter state, active `Thermal` pill, Instagram links).
  - All headings render in crisp **Silver Bone (`#F2F1ED`)**. Hero scroll beats (`.beat-l`) sit closely in scale (`clamp(30px, 3.3vw, 50px)`) with the opening `h1` (`clamp(36px, 4vw, 62px)`).
- **No weight synthesis:** Only reference `Erode` (`300`, `400`, `500`, `600`), `Switzer` (`400`, `500`, `600`), and `B612 Mono` (`400`, `700`). Never use `500`/`600` on `--mono`.
- **Poised heading scale:** `--d1` uses `clamp(38px, 4.4vw, 70px)` (capped cleanly on ultrawide to `78px` / `86px`) with tight `-0.034em` tracking and `0.98` leading for strong hero presence without overwhelming the photography.
- **Hero scroll cue (`.cue`):** Anchored cleanly at bottom-right (`right: var(--gutter); bottom: 28px;`) with generous hero bottom clearance (`clamp(108px, 13.5vh, 148px)`) to prevent overlap on any viewport.

## Tokens (`app/globals.css`)
```css
:root {
  /* Colour: Darkroom Obsidian, Silver Bone, Glacier Slate & Muted Sand */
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

  /* Families */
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

## Notes
- `.hero` uses `clip-path: inset(0)` + `isolation: isolate` + solid `var(--ink)` bottom seal, and `.about::before` feathers cleanly downward to prevent WebGL subpixel seams across DPR scales.
- `app/page.tsx` mounts `.atm-field`, `.sky-optic-grid`, `.sky-optic-bg` (`.sky-optic-svg`), `.earthshift`, and `.film-grain` as fixed, `pointer-events: none` atmospheric layers. Animations respect `prefers-reduced-motion: reduce`.
