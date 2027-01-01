---
name: 6digits.dev — Charles Nathaniel Togle
description: Deslopped iOS-standard editorial portfolio — alternating crisp white and Apple light-gray bands, tabular production metrics, and sharp monochrome-plus-cobalt architectural relief.
colors:
  surface-white: "#ffffff"
  band-gray: "#f5f5f7"
  band-step: "#eceef2"
  apple-ink: "#1d1d1f"
  slate-body: "#424245"
  muted-caption: "#6e6e73"
  ios-blue: "#0066cc"
  ios-blue-deep: "#004fa3"
  hairline-border: "rgba(29, 29, 31, 0.1)"
  hairline-strong: "rgba(29, 29, 31, 0.18)"
  dark-ground: "#0d0e11"
  dark-band: "#16181d"
  dark-band-hover: "#1f2229"
  dark-ink: "#f5f5f7"
  dark-ink-secondary: "#c7c7cc"
  dark-ink-tertiary: "#98989d"
  dark-ios-blue: "#2997ff"
  dark-ios-blue-hover: "#4da3ff"
  dark-ios-blue-fill: "#0071e3"
  dark-ios-blue-fill-hover: "#0062c4"
  dark-hairline-border: "rgba(245, 245, 247, 0.11)"
  dark-hairline-strong: "rgba(245, 245, 247, 0.22)"
typography:
  display-footer:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.65rem, 7vw, 5.25rem)"
    fontWeight: 700
    lineHeight: 0.99
    letterSpacing: "-0.034em"
  display-hero:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.45rem, 4.8vw, 3.6rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.032em"
  display-section:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3vw, 2.35rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.026em"
  metric-figure:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.036em"
    fontFeature: "tnum"
  body:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  button:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.01em"
  label:
    fontFamily: "Figtree, -apple-system, BlinkMacSystemFont, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  frame: "12px"
  pill: "9999px"
spacing:
  shell-max: "1140px"
  band-y: "64px"
  band-y-desktop: "96px"
components:
  button-primary:
    backgroundColor: "{colors.ios-blue}"
    textColor: "{colors.surface-white}"
    rounded: "{rounded.pill}"
    padding: "11px 23px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.ios-blue-deep}"
---

# Design System: 6digits.dev — Charles Nathaniel Togle

## Overview

**Creative North Star: "Apple Hardware Monograph"**

6digits.dev applies Apple Human Interface restraint directly to the web: pure white (`#ffffff`) and Apple light-gray (`#f5f5f7`) full-width bands alternate to pace the page without wrapping every section in soft-shadowed rounded boxes. Every visual element earns its place — one crisp solid button for the primary action, quiet underlined links for secondary actions, tabular Figtree numerals for maximum metric visibility, and a sharp monochrome-plus-blue architectural contour relief in the hero with zero pastel blobs or decorative blur.

**Key Characteristics:**
- Alternating full-width `#ffffff` and `#f5f5f7` structural bands separated by 1px hairlines — zero nested cards, zero drop-shadow card walls.
- Monochrome ink scale (`#1d1d1f` / `#424245` / `#6e6e73`) paired with a single interactive accent (`#0066cc` iOS Blue).
- Single-family Figtree typography in sentence case across all headings, prose, and tabular numbers.
- Unboxed 4-column Keynote-style metric band directly below the hero linking straight to role proof in Experience.
- Deliberate layout variety across sections: asymmetric hero, 4-column metric strip, 2-column Experience ledger, 2-column Projects grid, 3-column Recognition index, asymmetric Stack/Education spread, and a full-scale closing footer.

## Colors

Monochrome neutrals with a single Apple Blue interactive accent.

### Primary
- **iOS Blue** (`#0066cc`): Primary email CTA button, clickable links, current-role text marker, and the single focal line inside the hero contour relief. Deepens to **iOS Blue Deep** (`#004fa3`) on hover.

### Neutral
- **Surface White** (`#ffffff`): Primary canvas for Hero, Experience, Recognition, Blog, and Closing Footer.
- **Band Gray** (`#f5f5f7`): Full-width alternating band surface for the Metrics ledger, Selected projects, and Technical stack / Education.
- **Band Step** (`#eceef2`): Stepped hardware-relief tonal plane inside the hero abstract SVG.
- **Apple Ink** (`#1d1d1f`): Headings, primary metric figures, and bolded impact phrases.
- **Slate Body** (`#424245`): Body copy and role bullets (exceeds 9:1 contrast on white and 8:1 on `#f5f5f7`).
- **Muted Caption** (`#6e6e73`): Dates, locations, and secondary counts (exceeds 4.5:1 on white and `#f5f5f7`).
- **Hairline Border** (`rgba(29, 29, 31, 0.1)`): Crisp 1px section breaks and metric-column dividers.

### Dark Mode Surfaces & Contrast
- **Dark Ground** (`#0d0e11`): Off-black graphite primary canvas (never pure `#000000` void, zero ambient glow).
- **Dark Band** (`#16181d`): Alternating full-width band surface for Metrics, Selected projects, and Technical stack / Education.
- **Dark Ink Scale**: `#f5f5f7` primary (17.7:1 on ground), `#c7c7cc` secondary (11.5:1), `#98989d` tertiary (6.2:1+ on band) — every text level clears WCAG AA without squinting.
- **Dark Accent Split**: `#2997ff` (`#4da3ff` hover) for links on dark surfaces (5.9:1+ contrast), and `#0071e3` (`#0062c4` hover) for filled primary CTA pills so white button text maintains 4.7:1+ contrast.

### Named Rules
**The One Accent Rule.** Only Apple Blue (`#0066cc` light / `#2997ff`–`#0071e3` dark) carries hue on the page, reserved for interactive controls, links, and active markers.
**The No-Gradient Rule.** No background glows, pastel blobs, neon halos, or gradient buttons. Depth comes from alternating flat tonal bands and crisp 1px hairlines.

## Typography

**Display Font:** Figtree (fallback: `-apple-system, BlinkMacSystemFont, ui-sans-serif, system-ui, sans-serif`)
**Body Font:** Figtree (fallback: `-apple-system, BlinkMacSystemFont, ui-sans-serif, system-ui, sans-serif`)

**Character:** Clean geometric-humanist sans using bold tight-tracked headlines over airy regular body copy, with `font-variant-numeric: tabular-nums` on every numeral and strict sentence case on every heading and button.

### Hierarchy
- **Footer Display** (700, `clamp(2.65rem, 7vw, 5.25rem)`, line-height `0.99`, tracking `-0.034em`): Full-scale closing CTA headline.
- **Hero Display** (700, `clamp(2.45rem, 4.8vw, 3.6rem)`, line-height `1.05`, tracking `-0.032em`): Primary `<h1>`.
- **Section Display** (700, `clamp(1.75rem, 3vw, 2.35rem)`, line-height `1.12`, tracking `-0.026em`): Standalone section headings without sub-sentence filler.
- **Metric Figure** (700, `2.45rem`–`2.75rem`, line-height `1`, tracking `-0.036em`, `tabular-nums`): Unboxed headline metrics.
- **Body** (400, `1rem`, line-height `1.6`, max measure `66ch`): Role bullets and project summaries.

### Named Rules
**The Sentence Case Rule.** Use sentence case across headings, labels, and buttons; capitalize only first words and proper nouns.
**The Standalone Heading Rule.** Never add eyebrow labels above headings or explanatory filler sentences underneath clear headings.

## Layout

Centered `1140px` shell (`1.125rem` mobile / `1.75rem` tablet+ horizontal padding) inside full-bleed alternating `#ffffff` and `#f5f5f7` bands (`64px`–`96px` vertical section rhythm). Each section adopts the grid that best fits its content rather than repeating one card scaffold.

## Elevation & Depth

Flat by default. Surfaces are separated by tonal alternation (`#ffffff` vs `#f5f5f7`) and 1px hairlines (`rgba(29, 29, 31, 0.1)`). Drop shadows are omitted across all sections, tiles, and buttons to avoid hairline-plus-shadow clutter.

## Shapes

Restrained two-step radius scale: `12px` (`rounded-xl`) on framed screenshots and the hero contour relief; `9999px` (capsule) exclusively on the primary action button. Everything else stays square and flush to the typographic grid.

## Components

Minimal, high-clarity controls with 44px minimum tap height and crisp focus outlines (`2px solid #0066cc`, `3px` offset).

### Navigation
- Fixed 56px header that starts completely transparent (`bg-transparent`) with crisp white links over the blue sky at top scroll on `/`, transitioning smoothly to a frosted white iOS bar (`rgba(255, 255, 255, 0.82)` with `backdrop-filter: blur(24px) saturate(150%)`) once scrolled past 24px (or on white-ground routes like `/blog`).
- Plain text brand (`Charles Togle`), centered text links, and a single right-aligned `Email me` text link. Mobile adds a 44px horizontal nav strip.

### Primary Button & Quiet Link
- **Primary (`.btn-primary`):** Solid `#0066cc` capsule, white text, 44px height, darkens to `#004fa3` on hover. Used once in the hero and once in the footer.
- **Secondary (`.quiet-link`):** Underlined `#0066cc` text link (`Download resume (PDF)`) with 44px tap area — never styled as a competing bordered pill.

### Metric Ledger Band (`.metric-cell`)
- Full-width `#f5f5f7` strip split into 4 hairline-divided columns on desktop (`~90%`, `44%`, `460K+`, `~5s`). Zero boxes, zero pill badges, zero arrows; clicking jumps cleanly to the corresponding `#role-*` entry in Experience.

### iOS Lock Screen Depth Hero (`Hero`)
- Full-bleed `100vw × 100svh` viewport stacking: (1) clean Nano Banana 16:9 and 9:16 open-ocean background plates (`public/hero-bg.webp` / `public/hero-bg-mobile.webp` for daylight and `public/hero-bg-night.webp` / `public/hero-bg-night-mobile.webp` for moonlit dark mode, derived by inpainting the foreground subject strictly inside a wide feathered contour of `public/hero-portrait*.jpg` so the untouched sky, horizon, and waves remain pixel-identical; day layers stay solid underneath while only the night layers dissolve `0 ↔ 1` so combined foreground opacity stays `1.0` with zero headline bleed), (2) colossal white Figtree `<h1>` (`Software Engineer`, `clamp(4.6rem, 12.6vw, 13.5rem)` on `sm+`) revealed first across the unobstructed sky, (3) pixel-exact foreground alpha cutout WebPs (`public/hero-portrait-fg.webp` and `public/hero-portrait-night-fg.webp`, `2688×1512`, plus mobile 9:16 mattes) that emerge upward from the sea (`hero-subject-emerge`) to cover the headline and lock in the depth effect while a moderate eruption rumble (`hero-stage-rumble`) shakes the stage and a one-shot canvas (`HeroEmergenceFx.tsx`) sheds sea spray, rivulets, and glistening droplets along precomputed portrait silhouette anchors (skipped cleanly under `prefers-reduced-motion`, with viewport scroll locked until settled), alongside theme-aware ambient ocean wildlife (`FlyingFish.tsx`), and (4) a minimal single-row bottom bar (`Charles Nathaniel Togle · Parallel Distribution` + email pill + `Resume (PDF)` link) over an ocean scrim leading directly into the full-width Keynote metrics band below.

## Do's and Don'ts

### Do:
- **Do** separate sections with alternating flat `#ffffff` and `#f5f5f7` bands and generous whitespace.
- **Do** keep one primary filled button per CTA zone and render secondary options as quiet text links.
- **Do** use sentence case and tabular Figtree numerals everywhere.
- **Do** keep 44px minimum touch height on all links and buttons on mobile.

### Don't:
- **Don't** wrap entire sections in rounded-24px cards with soft drop shadows.
- **Don't** add pastel gradient blobs, radial hero glows, pulsing status dots, or decorative little arrows on every tile.
- **Don't** add explanatory filler sentences under self-evident headings (`Experience`, `Recognition`, `Selected projects`).
- **Don't** repeat the same button three times on one viewport.
