# LIMNER — design

**Subject.** A painting and decorating studio in Bristol: period houses, new
interiors, kitchens and workplaces. **Reader.** A homeowner or office manager
deciding whom to ask for a quotation. **The page's job.** Make the quality of
the work visible, then make asking for a quotation easy and unalarming.

## The idea: the specification sheet

A decorator works from a *finish schedule* — which surface gets which colour
in which sheen. LIMNER's signature is that document laid over the work: a
ruled card on the main photograph lists Walls / Chalk · flat matt, Shutters &
panelling / Sage · eggshell…, with numbered markers pointing into the room.
Everything else follows the same drawing-office language: short service
codes (INT, EXT, CAB…), ruled rows instead of cards, mono labels, square
corners, no gradients, no shadows beyond a marker's halo.

Two homepage compositions were explored (in the collection repository:
`concepts/painting-company-architectural-editorial/`):
**A — Specification** (chosen) and **B — Colour card** (the hero as a fan
deck of paint strips). B was striking but cropped the photograph into a
strip, read as a paint brand rather than a contractor, and did not survive
phones; A keeps the room whole, carries real owner-editable information, and
works at 320 px.

## Name

**LIMNER** — an old English word for a painter, set in capitals as the
wordmark. The business is fictional demonstration content.

**Name check (2026-11-30).** *LIMNER* is a fictional demonstration business,
renamed before release after a name check. Preliminary searches (the web and
Companies House) found no business of this name in the same trade. **No legal
or trade-mark clearance is claimed** — an owner using this starter replaces
the name with their own.

## Tokens

| Token | Value | Use |
|---|---|---|
| Chalk | `#f5f2eb` | the ground |
| Paper | `#fbfaf6` | the request form's sheet |
| Linen | `#d4c7b4` | selection, swatches; text on ink (9.1:1) |
| Linen soft | `#ebe5da` | quiet panels |
| Sage | `#777c68` | large numerals only (3.9:1 — large text) |
| Moss | `#4a4f40` | the closing band |
| Clay | `#a45e45` | the paint swatch (decorative) |
| Accent (default Clay) | `#9c5840` | buttons, links, the italic word — 4.84:1 with chalk both ways |
| Ink | `#242722` | text (13.5:1), the footer |
| Ink soft | `#4a4d46` | secondary text (7.7:1) |
| Rule | `#cdc2b0` | ruled lines (decorative) |
| Error | `#9e2a1e` | form errors (6.7:1 on chalk, 7.2:1 on paper) |

The owner picks the accent from five approved colours (`src/site/palette.ts`);
each was checked at 4.5:1 or more against chalk.

## Type

- **Bricolage Grotesque** (variable, width 75–100) — condensed (75%) for
  names, headings and numbers; normal width for text.
- **Newsreader** italic 300 — the one accent word in a headline, the list of
  areas.
- **IBM Plex Mono** — labels: codes, eyebrows, the schedule, specs.

Scale (fluid): 14 · 17 · 18–21 · 22–28 · 26–38 · 34–60 · 44–112 px.

## Layout rules

- Container 1440 px, gutters 16–48 px, sections 56–104 px apart.
- Two-column splits collapse to one column below 768 px; nothing scrolls
  sideways at 320 px.
- Photographs keep fixed ratios (16:9, 4:3, 3:2) so nothing shifts while
  they load; every image carries its width and height.
- Interactive targets are at least 44 px high.

## Motion

Almost none, on purpose: a hover nudge on arrows and project photos, the FAQ
plus sign turning, the schedule row highlighting its marker. All of it stops
under `prefers-reduced-motion`.

## Accessibility decisions

- One `h1` per page; headings in order; landmarks (`header`, `nav`, `main`,
  `footer`); a skip link.
- The finish schedule is a real table with a caption; markers are decorative
  (`aria-hidden`) and repeat the table's numbers.
- The before-and-after comparison is a native range input with a spoken
  value; without JavaScript the two photographs sit side by side, labelled.
- The request form: one question per label or fieldset, errors linked to
  their fields and summarised at the top of a step, focus moved to the first
  problem, a polite live region for the engine's announcements.
- Visible focus everywhere (3 px ink, chalk on dark bands).
