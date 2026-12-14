---
name: 旁征博引 · Case in Point
description: Bilingual evidence cards for H1 Chinese essays, drawn as a sharp classmate's study notes.
colors:
  paper: "#ffffff"
  ink: "#1c1b1a"
  pencil: "#57534e"
  rule: "#d6d3cf"
  highlighter-fact: "#ffe45c"
  highlighter-claim: "#ff9cc2"
  highlighter-theme: "#8fe3d6"
  focus-azurite: "#1f4e8c"
typography:
  display:
    fontFamily: "Shantell Sans, ZCOOL KuaiLe, PingFang SC, Microsoft YaHei, sans-serif"
    fontSize: "clamp(3rem, 15vw, 5.2rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Shantell Sans, ZCOOL KuaiLe, PingFang SC, Microsoft YaHei, sans-serif"
    fontSize: "clamp(2rem, 8.4vw, 3.2rem)"
    fontWeight: 700
    lineHeight: 1.18
    letterSpacing: "0.01em"
  subtitle:
    fontFamily: "Shantell Sans, ZCOOL KuaiLe, PingFang SC, Microsoft YaHei, sans-serif"
    fontSize: "clamp(1.05rem, 4vw, 1.3rem)"
    fontWeight: 500
    lineHeight: 1.45
  title:
    fontFamily: "Shantell Sans, ZCOOL KuaiLe, PingFang SC, Microsoft YaHei, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0.01em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, Noto Sans SC, Segoe UI, Roboto, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.8
    fontFeature: "tnum"
  body-en:
    fontFamily: "-apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, Noto Sans SC, Segoe UI, Roboto, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.6
  list-title:
    fontFamily: "-apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, Noto Sans SC, Segoe UI, Roboto, sans-serif"
    fontSize: "1.08rem"
    fontWeight: 600
    lineHeight: 1.5
  label:
    fontFamily: "Shantell Sans, ZCOOL KuaiLe, PingFang SC, Microsoft YaHei, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 700
    lineHeight: 1.3
  meta:
    fontFamily: "-apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, Noto Sans SC, Segoe UI, Roboto, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  drawn-control: "12px 8px 13px 9px"
  drawn-field: "14px 9px 16px 10px"
  focus: "4px"
spacing:
  space-1: "0.5rem"
  space-2: "1rem"
  space-3: "1.5rem"
  space-4: "2.5rem"
  space-5: "4rem"
  gutter: "1.25rem"
  measure: "36rem"
components:
  search-field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.drawn-field}"
    padding: "0.35rem 0.8rem"
  button-copy:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.drawn-control}"
    padding: "0.2rem 0.75rem"
    height: "2.5rem"
  filter-toggle:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.meta}"
    rounded: "{rounded.drawn-control}"
    padding: "0.2rem 0.8rem"
    height: "2.5rem"
  filter-toggle-pressed:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.drawn-control}"
    padding: "calc(0.2rem - 1.5px) calc(0.8rem - 1.5px)"
    height: "2.5rem"
  link-note:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    padding: "0.8rem 1rem 0.7rem"
  card-row:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.list-title}"
    padding: "0.85rem 0"
  highlight-fact:
    backgroundColor: "{colors.highlighter-fact}"
    textColor: "{colors.ink}"
    padding: "0 0.16em"
  highlight-claim:
    backgroundColor: "{colors.highlighter-claim}"
    textColor: "{colors.ink}"
    padding: "0 0.16em"
  highlight-theme:
    backgroundColor: "{colors.highlighter-theme}"
    textColor: "{colors.ink}"
    padding: "0 0.16em"
  theme-doodle:
    textColor: "{colors.ink}"
    size: "2rem"
  theme-doodle-head:
    textColor: "{colors.ink}"
    size: "4.5rem"
---

# Design System: 旁征博引 · Case in Point

## Overview

**Creative North Star: "The Classmate's Study Notes"**

Every page reads like the notes of the sharpest student in the class: white paper, black marker, and three highlighters that each do one job. The figure that matters is swiped yellow, the claim it supports is underlined pink, and a hand-drawn arrow carries the evidence to the one outlined note where it is linked to an argument. Nothing is decorated for its own sake; ink and highlight exist to show a student where to look and what to do with it.

Hierarchy comes from type and ink, not from containers. Headings are lettered in a marker hand (Shantell Sans for Latin, ZCOOL KuaiLe for Chinese); reading text sits in the calm system sans so long CJK passages stay legible on a phone, a projector at the back of a classroom, and a black-and-white printout. Lists are ruled lines on the page, and the eight themes are told apart by small hand-drawn doodles rather than by colour. The world refuses the news-feed grid of identical rounded cards that content sites ship by default, and it refuses cream "paper" tints: the paper is white.

Chinese leads and English sits beside it, a step quieter in pencil grey, on every heading, label and sentence.

**Key Characteristics:**
- White paper, near-black marker ink, pencil-grey English.
- Three highlighter inks coded by job: yellow for figures and dates, pink for the claim, teal for theme names.
- Colour only ever sits behind or under words as a swipe; it never fills a box.
- Marker-hand headings, system-sans reading text, tabular numerals throughout.
- Hand-drawn SVG strokes for arrows, underlines, the link-note outline and theme doodles.
- One outlined box per card: the link-it-to-your-point note.
- Reads the same on phone, projector and paper.

## Colors

A monochrome page of ink on white, lit only by three fluorescent highlighters and one azurite focus ring.

### Primary
- **Marker Ink** (#1c1b1a): headings, body text, drawn strokes (arrows, underlines, outlines, doodles), control borders. Near-black with a warm cast, 17.2:1 on paper.

### Highlighters (coded by job)
- **Fact Yellow** (#ffe45c): a drawn swipe behind the figures and dates in a fact (`.hl-fact`), and the text-selection colour. Ink on it reads at 13.5:1.
- **Claim Pink** (#ff9cc2): a marker band under the part of a model sentence that states the claim (`.hl-claim`), and the drawn underline under a card's title. Ink on it reads at 8.8:1.
- **Theme Teal** (#8fe3d6): a drawn swipe behind theme names where they appear as tags on a card (`.hl-theme`). Ink on it reads at 11.6:1.

### Neutral
- **White Paper** (#ffffff): the only background. Never tinted.
- **Pencil** (#57534e): English companion lines, metadata, hints, placeholders, source dates, footer text. 7.6:1 on paper.
- **Ruled Line** (#d6d3cf): the 1.5px rules that separate rows in card lists and log entries. Decorative only; never carries text.

### Interaction
- **Azurite Focus** (#1f4e8c): the 3px keyboard focus ring, offset 3px. The same azurite as the 元鼎 · arkdein mark's systems leg; it appears nowhere else on the page.

The arkdein mark in the footer carries its own cinnabar, azurite and malachite dots. Those belong to the mark and are not part of the page palette.

### Named Rules
**The One Ink Per Job Rule.** Yellow means "this is the number or date", pink means "this is the claim", teal means "this is a theme". A highlighter never changes job, never encodes a theme, and never appears without a word on top of it.

**The Swipe, Never Box Rule.** Colour sits behind or under words as a highlighter stroke. No filled panels, tinted cards, coloured buttons or colour-coded backgrounds anywhere.

## Typography

**Marker Font:** Shantell Sans (500, 700; Latin) with ZCOOL KuaiLe (400; Chinese), falling back to PingFang SC and Microsoft YaHei. Self-hosted under `assets/fonts/`. Synthetic bold is switched off (`font-synthesis: none`) so the Chinese marker face is never smeared into fake bold.

**Text Font:** the system sans stack (-apple-system, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, Segoe UI, Roboto). Chosen for CJK legibility at length and zero download weight. Numerals are tabular everywhere so figures line up.

### Hierarchy
- **Display** (marker, 700, clamp(3rem, 15vw, 5.2rem), line-height 1.05): the home masthead 旁征博引 only.
- **Headline** (marker, 700, clamp(2rem, 8.4vw, 3.2rem), line-height 1.18, balanced wrap): card titles and theme titles.
- **Subtitle** (marker, 500, clamp(1.05rem, 4vw, 1.3rem), line-height 1.45): the English title line under a card or theme headline; the masthead's "Case in Point" takes the same hand at 700, clamp(1.25rem, 5vw, 1.7rem).
- **Title** (marker, 500, 1.35rem, line-height 1.3): section headings (h2), each followed by its English in the marker hand at 0.95rem, pencil. Sub-headings (h3) step down to 1.1rem.
- **Body** (sans, 400, 1.0625rem, line-height 1.8): all reading text. Model sentences step up to 1.08rem. On screens 70rem and wider the base rises to 1.15rem for projection; print sets 11.5pt at 1.65.
- **Body English** (sans, 400, 0.95rem, line-height 1.6, pencil): the English companion line, set as its own block under the Chinese.
- **List Title** (sans, 600, 1.08rem, line-height 1.5): card titles in result and theme lists, and theme names in the home grid (0.98rem).
- **Label** (marker, 700, 0.9rem): the copy button, fact numerals (1.15rem), sentence labels (500, 0.95rem).
- **Meta** (sans, 400, 0.9rem, line-height 1.6): metadata grids, hints, footer; list metadata steps to 0.85rem.

### Named Rules
**The Two Hands Rule.** The marker hand is for headings, labels, numerals and controls; the sans is for anything a student reads as a sentence. A paragraph is never set in the marker face.

**The Chinese First Rule.** Chinese leads every heading, label and sentence; English follows in pencil, a size smaller, never in a separate column or behind a toggle.

## Layout

A single reading column, centred: 46rem maximum with 1.25rem gutters, widening to 52rem at 70rem and above. Running prose below the key evidence holds a 36rem measure (`.col`).

- **Spacing rhythm:** a five-step scale (0.5rem, 1rem, 1.5rem, 2.5rem, 4rem). Section headings sit 2.5rem below the previous block and 0.5rem above their content; paragraphs are spaced 1rem.
- **Home:** masthead, search directly under it, the eight themes in a two-column doodle grid (four columns from 40rem), then this month's cards as a ruled list.
- **Card:** title block with a two-column metadata grid (label in pencil, value in ink), then the key evidence pair, then the remaining sections in reading order. On phones the first fact, a downward arrow and the link note stack; from 70rem they sit side by side (fact, 6rem arrow lane, note).
- **Points for and against** split into two columns from 44rem.
- **Breakpoints:** 40rem, 44rem, 70rem, plus print.
- **Print:** navigation, search, copy buttons, filters and report links are removed; the key evidence always prints stacked with the downward arrow; source links print their URLs; highlighters print in colour (`print-color-adjust: exact`) and stay legible in greyscale because ink carries the text.

## Elevation & Depth

Flat. There are no shadows anywhere, and no tonal layering: one white sheet. Depth is implied only by ink weight and by the hand-drawn outline of the link note. Hover states thicken a stroke or add an underline; nothing lifts.

### Named Rules
**The Flat Sheet Rule.** No `box-shadow`, no raised cards, no overlays with backdrops. If something needs emphasis it gets ink, a highlighter, or a drawn stroke.

**The One Box Rule.** Content is never boxed except the link-it-to-your-point note, once per card. Interactive controls may carry a drawn outline because they are things to press, not panels to read.

## Shapes

The form language is the hand-drawn stroke.

- **Drawn strokes:** inline SVG paths in `currentColor`, round caps and joins, 2.4px (doodles) to 3px (arrows) on their own viewBoxes. The masthead and card-title underlines are single tapered marker strokes (ink on home, Claim Pink on cards).
- **The link-note outline:** one irregular hand-drawn rectangle (2.6px, non-scaling stroke) stretched over the note. It is the only outlined content block on a card.
- **Controls:** the search field and buttons take a 2 to 2.5px ink border with deliberately uneven corner radii (12px 8px 13px 9px for buttons, 14px 9px 16px 10px for the search field), so they read as drawn rather than machined.
- **Lists:** separated by 1.5px ruled lines, top and bottom; never boxed.
- **Theme doodles:** eight 48-unit line drawings in `assets/doodles.svg` (sprout, two figures, briefcase, house with heart, phone, columns, leaf, globe), plus a search glass. Shown at 2rem in grids and 4.5rem on a theme page.
- **Focus:** a 3px Azurite Focus outline at 3px offset with a 4px radius.

## Components

### Search Field
A drawn box you write in. 2.5px ink border, uneven radius (14px 9px 16px 10px), 0.35rem 0.8rem padding, search doodle on the left, 1.05rem input text, pencil placeholder. Focus moves the azurite ring to the whole field (`:focus-within`). A marker-hand label sits above it; a pencil status line below announces result counts politely.

### Copy Button
A small marker-lettered button that lives in the label row of each model sentence. Transparent on paper, 2px ink border, uneven radius (12px 8px 13px 9px), 0.2rem 0.75rem padding, minimum height 2.5rem. Hover thickens the border to 3px (padding compensates so nothing shifts). After copying, a hand-drawn tick appears and the label reads 已复制 Copied for 1.8 seconds.

### Filter Toggles
The Q1 / Q4 filters on a theme page. Same drawn border and radius as the copy button, 0.92rem sans text. Pressed state (`aria-pressed="true"`) thickens the border to 3.5px, sets the text in bold, and underlines it at 2px; no fill.

### Link Note (Signature)
The one outlined box on a card: the 衔接论点 Link it to your point sentence, framed by the irregular hand-drawn outline. Label row in the marker hand with the copy button at its right, the Chinese sentence with its claim underlined in pink, the English line beneath in pencil. Padding 0.8rem 1rem 0.7rem.

### Evidence Arrow (Signature)
A loose hand-drawn ink arrow (3px, round caps) from the first fact to the link note: curving down on phones and print, sweeping right on wide screens. It draws itself once, 350ms after the card renders, over 0.9s (cubic-bezier(.16, 1, .3, 1)); with reduced motion it is simply present. It is the page's one authored motion.

### Highlighter Swipes
Inline spans with 0 0.16em padding and clone decoration-break so swipes survive line wraps. Yellow and teal are drawn SVG swipes with a ragged edge (filled at 92%); pink is a band from 62% to 94% of the line height so it reads as an underline under the claim.

### Card Rows
Ruled-list entries in search results, theme lists and the home list: Chinese title (list title), English title in pencil, then a metadata line (themes, question types, date) in pencil at 0.85rem. 0.85rem vertical padding, no box. Hover underlines the title.

### Theme Doodle Entries
A 2rem doodle beside the Chinese theme name (600) and its English and card count in pencil (0.78rem). Two columns on phones, four from 40rem. Hover underlines the Chinese name.

### Navigation
A plain top bar: 旁征博引 in the marker hand at left (hidden on home, where the masthead says it), a search doodle and two text links at right. Footer repeats the links bilingually, credits the Languages AI Lab, and carries the small 元鼎 · arkdein mark in pencil.

### Stale-Data Notice
When a card's data is old, a line under the metadata leads with 数据可能已过时 in the marker hand, then a plain instruction to check for newer figures, with English beneath. Plain text, no banner or colour.

## Do's and Don'ts

### Do:
- **Do** keep the page White Paper (#ffffff) with Marker Ink (#1c1b1a) text.
- **Do** use Fact Yellow (#ffe45c) only behind figures and dates, Claim Pink (#ff9cc2) only under the claim and the card title, and Theme Teal (#8fe3d6) only behind theme names on a card.
- **Do** set every English companion line in Pencil (#57534e), a step smaller than the Chinese it follows.
- **Do** draw arrows, underlines, outlines and doodles as inline SVG strokes in `currentColor` with round caps.
- **Do** separate list items with 1.5px Ruled Line (#d6d3cf) rules.
- **Do** give controls the uneven drawn radius (12px 8px 13px 9px) and a 2px ink border, at least 2.5rem tall.
- **Do** tell themes apart by their doodle, never by colour.
- **Do** check every page in print: stacked key evidence, URLs after source links, no interactive chrome.

### Don't:
- **Don't** tint the paper cream or off-white.
- **Don't** fill a box, button or panel with colour; colour is a swipe behind words.
- **Don't** add a second outlined content box to a card; the link note is the only one.
- **Don't** build grids of identical rounded cards, add shadows, or raise anything off the sheet.
- **Don't** assign each theme its own colour.
- **Don't** set paragraphs or long sentences in the marker face.
- **Don't** let the browser synthesise bold on the marker fonts.
- **Don't** add motion beyond the one self-drawing evidence arrow.
- **Don't** place school names, crests or school branding anywhere; the arkdein mark stays small and in pencil.
