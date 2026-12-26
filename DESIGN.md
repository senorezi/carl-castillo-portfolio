---
name: Carl Castillo's portfolio
description: A map of one server and the three systems on it.
colors:
  page: "#f9f9f9"
  surface: "#ffffff"
  ink: "#191919"
  ink-muted: "#666666"
  line: "#808080"
  gridline: "#e7e7e7"
  tint: "#ececec"
  focus-blue: "#257de0"
  page-dark: "#0b0b0b"
  surface-dark: "#191919"
  ink-dark: "#efefef"
  ink-muted-dark: "#9c9c9c"
  line-dark: "#7a7a7a"
  gridline-dark: "#303030"
  tint-dark: "#2a2a2a"
  focus-blue-dark: "#338ced"
typography:
  fontFamily: "system-ui, -apple-system, \"Segoe UI\", sans-serif"
---

# Design System: Carl Castillo's portfolio

The same quiet system as Past Discounts ("The Price Ledger"): gray paper, thin rules, the device's own font. There, color belongs to the data. Here there is no data, so there is no color: **the drawing is the only ornament.**

## Rules

- **Lines carry meaning.** A line is a flow or a boundary, so `line` is darker than Past Discounts' hairline (at least 3:1). Decorative rules between rows use `gridline`.
- **Dashed means not running yet,** always with the words "being built" or a caption. Nothing else is dashed.
- **Blue is only the focus ring.** Links are Ink with a gray underline that darkens on hover.
- **Pointing lights up a path.** A map row darkens the wire that feeds it; a step fills its number and part in the diagram and its note. CSS only, no script.
- **Flat.** No shadows, no motion beyond scrolling to a step, which stops under reduced motion.

## Type

28px/600 for the page's name, 17px/600 for section headings, 15–16px for text, 12–14px for labels. Hierarchy comes from weight and gray before size. Text columns stop at 68 characters.

## Components

- **Server map** (`ServerMap`): sources, wires and the server in three columns that share one grid; one column under 760px. It's page text with lines around it, not an image. Holds up to five projects before it needs another look.
- **Project diagram** (`components/diagrams/`): drawn on a 360-wide canvas and shown at most 420px wide, so its text stays readable on a phone. Built from `Node`, `Store` (a cylinder), `Zone`, `Flow` and `Mark`. A `Mark` is a link to its step's note; the notes are the diagram's text version.
- **Ledger rows** (decisions, stack): a bold label on the left, the text on the right, hairlines between; stacked under 760px.
- **Status**: a small pill with the word "live" or "being built".
