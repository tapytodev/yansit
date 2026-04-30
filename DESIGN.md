---
version: alpha
name: "Reference: Retrofly"
description: Amazing retros
colors:
  primary: "#9FD4BA"
  secondary: "#7F7E71"
  tertiary: "#A46468"
  neutral: "#FFFFFF"
  surface: "#FFFFFF"
  surface-muted: "#F1F1F1"
  on-surface: "#1B1B1B"
  on-surface-muted: "#6B6B6B"
  outline: "#BBBBBB"
  error: "#B3261E"
typography:
  display-lg:
    fontFamily: Camera Plain Variable
    fontSize: 64px
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Camera Plain Variable
    fontSize: 40px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Camera Plain Variable
    fontSize: 26px
    fontWeight: 500
    lineHeight: 1.2
  body-lg:
    fontFamily: CameraPlainVariable
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: CameraPlainVariable
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  label-md:
    fontFamily: CameraPlainVariable
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.04em
rounded:
  none: 0px
  sm: 4px
  md: 8px
  lg: 12px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  2xl: 64px
  gutter: 24px
  margin: 32px
---
# Reference: Retrofly

## Overview

This token set was derived from **https://retrofly.lovable.app/** ("Retrofly") as a visual reference. Treat it as ground truth for colors, typography, and spacing on this project — it's how the referenced site actually ships, not an interpretation.

The site uses no dominant hero and a top navigation bar. Sections observed: navbar → cta. Components observed: badge, button, form, navbar, sidebar.

## Colors

Palette anchored on the scraped background + text so copy always has WCAG-reasonable contrast. Use accents sparingly — one dominant accent per screen, not multiple competing fills.

- **Primary (#9FD4BA):** Dominant brand accent — CTAs, active states, emphasis.
- **Secondary (#7F7E71):** Supporting accent — secondary buttons, section dividers.
- **Tertiary (#A46468):** Tertiary accent — small highlights, badges.
- **Surface (#FFFFFF):** Page background, card surfaces.
- **On-surface (#1B1B1B):** Long-form copy and headlines.

## Typography

Two families: a display face for headlines, a body face for running text. Keep long-form copy at 16–18px with generous line-height.

- **Headlines:** Camera Plain Variable at 40–64px with tight tracking.
- **Body:** CameraPlainVariable at 16–18px, line-height 1.6.
- **Labels:** CameraPlainVariable small + wide tracking for eyebrow labels.

## Layout

Match the scraped site's rhythm without copying it verbatim: lead with a hero band that carries the brand voice, then stack supporting sections. Generous vertical spacing between sections (xl / 2xl); horizontal gutters at `gutter` (24px).

## Elevation & Depth

Default flat. When separation is required, prefer a 1px `outline` token over shadows. Shadows only for true overlays (modals, dropdowns) — never on resting cards.

## Shapes

Corner radius defaults to `rounded.md` (8px). Pills and avatars use `rounded.full`. Images can sit with `rounded.lg` (12px) for softness or edge-to-edge when the composition calls for it.

## Do's and Don'ts

- Do keep the referenced site's **color restraint** — one strong accent wins over three competing ones.
- Do pair Camera Plain Variable with CameraPlainVariable; do not swap in a third "on-brand" font mid-build.
- Don't invent new hex values — every color should map to a token above.
- Don't add shadows or gradients that weren't implied by the scraped reference.
- Don't default to dark mode unless the scraped site itself is dark.
