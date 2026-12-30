# Design — Skyscape Photography

Locked design system for Skyscape Photography (*299 m AGL down to touchdown*). Future design changes read this file first and defer to it. Amend intentionally when the system evolves.

## System
- **Genre:** Editorial · Atmospheric (fine-art aerial monograph × precision aviation deck)
- **Theme:** Nocturnal slate & glacial haze, shifting to warm earth amber at touchdown
- **Source of truth:** [app/layout.tsx](app/layout.tsx) and [app/globals.css](app/globals.css)

## Typography — Aerial Monograph × Avionics Deck

Three distinct registers with strict separation of roles. All fonts are self-hosted at build time (zero external CDN requests, metric-adjusted fallbacks, `font-synthesis-weight: none`).

| Role | CSS Token | Typeface | Weights & Styles | Source | Used For |
| --- | --- | --- | --- | --- | --- |
| **Display** | `--display` | **Erode** (Indian Type Foundry · Nikhil Ranganathan) | `300`, `300i`, `400`, `400i`, `500`, `600` | Self-hosted `next/font/local` (`app/fonts/Erode-*.woff2`) | Monumental upright headlines (`h1`–`h3`, `.beat-l`), masthead wordmarks (header, preloader, footer, pilot caption), mobile menu links, Flight Log lining numerals, descent HUD figure, gallery/lightbox titles, Contact email CTA. *Italic (`300i`/`400i`) is reserved exclusively for the Flight Philosophy pull quote.* |
| **Body & UI** | `--body` | **Switzer** (Indian Type Foundry) | `400`, `500`, `600` | Self-hosted `next/font/local` (`app/fonts/Switzer-*.woff2`) | Body prose, lede paragraphs, top navigation links, section eyebrows (with hairline rule), hero/contact meta labels & values, filter pills, pagination buttons, gallery locations, quote attribution, footer copyright & return link. |
| **Avionics / Telemetry** | `--mono` | **B612 Mono** (Airbus × ENAC × Intactile Design) | `400`, `700` | Build-time self-hosted `next/font/google` (`B612_Mono`) | **Instrument data only:** preloader flight metrics (`PITCH`, `ROLL`, `V/S`, `WIND`, `LATENCY`, `GPS`, status), left altimeter rail & readout chip, hero HUD coordinates/AGL, altitude bands, optics console (`RGB`/`FLIR`/`NEG IR`), audio toggle, gallery specs/altitude badges/counts/page numbers, Flight Log units (`+`, `h`, `km`, `m`, `min`), pilot coords badge/REC, lightbox telemetry. |

### Typography Rules
- **No italic-word clichés in headlines.** All `.display`, `h1`–`h3`, `.beat-l`, `.plate h3`, and `.contact h2` headings are strictly upright (`font-style: normal`). Emphasis inside headlines (`.em-part` / `em`) uses subtle weight/tone modulation (`300` vs `400`, glacial `--haze` or touchdown `--amber`).
- **One italic moment:** `Erode Italic` is reserved solely for `blockquote.quote p`.
- **No weight synthesis:** Only load and reference `Erode` (`300`, `400`, `500`, `600`), `Switzer` (`400`, `500`, `600`), and `B612 Mono` (`400`, `700`). Never use `500`/`600` on `--mono`.
- **Numeric discipline:** Use `font-variant-numeric: lining-nums tabular-nums` (`"lnum" 1, "tnum" 1`) on Flight Log & HUD display numerals, and `"tnum" 1, "zero" 1` on `B612 Mono` telemetry readouts.
- **Wrapping & measure:** `text-wrap: balance` on display titles, `text-wrap: pretty` on prose/ledes, `white-space: nowrap` on nav links, buttons, and wordmarks. Body prose measure capped at `60ch`.

## Tokens (`app/globals.css`)
```css
:root {
  /* Colour */
  --ink: #05080D;
  --ink-2: #0A1018;
  --earth: #1A1207;
  --white: #EEF3F7;
  --fog: #9EACBA;
  --dim: #8898A8;
  --haze: #7CA7C2;
  --amber: #CE9450;
  --line: rgba(158, 172, 186, .16);
  --line-soft: rgba(158, 172, 186, .075);

  /* Families */
  --display: var(--font-erode), Georgia, serif;
  --body: var(--font-switzer), system-ui, -apple-system, sans-serif;
  --mono: var(--font-b612-mono), ui-monospace, monospace;

  /* Fluid Type Scale */
  --t-mono: clamp(10.5px, .74vw, 11.5px);
  --t-cap: clamp(13px, .88vw, 14.5px);
  --t-body: clamp(15px, 1vw, 16.5px);
  --t-lead: clamp(16.5px, 1.18vw, 19.5px);
  --d4: clamp(20px, 1.65vw, 27px);
  --d3: clamp(28px, 3.1vw, 48px);
  --d2: clamp(34px, 4.1vw, 66px);
  --d1: clamp(38px, 5.2vw, 84px);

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
- Previous fonts (`Newsreader`, `Plus Jakarta Sans`, `IBM Plex Mono`, and unused Fontshare `Zodiak`/`Satoshi` `<link>` tags) have been completely removed from the live application.
- `app/page.tsx` and `components/SkyscapeEngine.tsx` preserve semantic `.em-part` spans during character splitting so per-section CSS colors (`--haze`, `--beat-accent`, `--amber`) apply cleanly without inline overrides.
