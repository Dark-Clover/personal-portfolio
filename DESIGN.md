---
name: dev.usman
description: The portfolio of Usman Arshad, set as a live airport departures board of shipped work.
colors:
  board-ink: "#0B0D0C"
  flap: "#1A1D1B"
  bone: "#E8E6DF"
  live-emerald: "#10B981"
  on-emerald: "#04120C"
  ash: "#9EA09A"
  rule: "#2A2E2B"
  signal-red: "#E15147"
typography:
  display:
    fontFamily: "Sora, system-ui, sans-serif"
    fontSize: "clamp(3rem, 8.5vw, 6rem)"
    fontWeight: 600
    lineHeight: 0.92
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "clamp(1.5rem, 4.2vw, 3.5rem)"
    fontWeight: 600
    lineHeight: 1
  lead:
    fontFamily: "Sora, system-ui, sans-serif"
    fontSize: "clamp(1.35rem, 2.4vw, 2rem)"
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Sora, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title-sm:
    fontFamily: "Sora, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  body-lg:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    letterSpacing: "0.14em"
  flap:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontWeight: 600
    lineHeight: 1
rounded:
  none: "0px"
  signage: "2px"
  flap: "2px"
spacing:
  flap-gap: "2px"
  row: "12px"
  row-lg: "24px"
  gutter: "clamp(1.25rem, 4.5vw, 4rem)"
  section-top: "clamp(4.5rem, 10vw, 8rem)"
  section-bottom: "clamp(3rem, 6vw, 5rem)"
  heading-gap: "clamp(2rem, 4vw, 3.5rem)"
  header: "72px"
  page-max: "1440px"
  measure: "65ch"
components:
  button-primary:
    backgroundColor: "{colors.live-emerald}"
    textColor: "{colors.on-emerald}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "44px"
  button-primary-lg:
    backgroundColor: "{colors.live-emerald}"
    textColor: "{colors.on-emerald}"
    rounded: "{rounded.none}"
    padding: "0 28px"
    height: "56px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "44px"
  button-outline-hover:
    backgroundColor: "{colors.flap}"
    textColor: "{colors.bone}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "44px"
  button-ghost-hover:
    backgroundColor: "{colors.flap}"
    textColor: "{colors.bone}"
  flap-tile:
    backgroundColor: "{colors.flap}"
    textColor: "{colors.bone}"
    typography: "{typography.flap}"
    rounded: "{rounded.flap}"
    width: "1.15em"
    height: "1.6em"
  flap-tile-live:
    backgroundColor: "{colors.flap}"
    textColor: "{colors.live-emerald}"
    typography: "{typography.flap}"
    rounded: "{rounded.flap}"
  input-field:
    backgroundColor: "{colors.board-ink}"
    textColor: "{colors.bone}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "12px 14px"
  board-row:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    padding: "12px 8px"
  board-row-hover:
    backgroundColor: "{colors.flap}"
  board-label:
    textColor: "{colors.ash}"
    typography: "{typography.label}"
---

# Design System: dev.usman

## Overview

**Creative North Star: "The Terminal Board"**

The site is an airport departures board of shipped work, run as a live instrument. The page ground is board-black, raised surfaces are split-flap tiles, and the only colour that ever lights up is emerald, the way a departures board lights the one flight that is boarding now. The first viewport is a real WebGL wall of flaps that cascades into the name, ripples under the pointer and tips back into depth as you scroll. Beneath it, client projects are rows on a board, not cards in a grid.

Density is that of a timetable: content is grouped by hairline rows and column alignment, with generous section air above headings and tighter air below. Type does the hierarchy work. Sora carries display and titles, Inter carries reading text, and JetBrains Mono is reserved for the board itself (flaps, column labels, periods, counts and the terminal). Depth comes from the 3D wall and scroll parallax, never from glows, glass or blurred blobs.

Motion is a single grammar: one strong ease-out curve, short UI durations, longer reveals, flaps that snap into place once and never loop. Every moving layer, including both WebGL scenes, switches off under reduced motion. The board then stands still and stays fully readable.

**Key Characteristics:**
- Four tones (board ink, flap, bone, emerald) plus ash and rule for secondary text and hairlines.
- Emerald is a live signal, never decoration.
- Split-flap tiles with a hairline seam are the signature surface, in CSS and in WebGL.
- Rows and hairlines group content; there are no cards with rounded corners.
- Square controls; only flap tiles carry a 2px signage corner.
- One ease-out curve; flaps settle once; everything still under reduced motion.

## Colors

A near-black board with warm bone print and one emerald signal lamp.

### Primary
- **Live Emerald** (#10B981): the brand colour and the only live signal. It is used for the one primary action in a view (View My Work), focus rings and text selection, the input caret, the active nav underline and active mobile nav item, ONGOING status on the board, the terminal prompt and terminal command keys, the SENT confirmation flap, scroll progress (gallery progress bar, resume draw-line), toggles that are on, the active filter count, and the hover state of link underlines and the View Live control. The `dev` in the dev.usman logotype is the one brand-mark use (full strength in the header, 40% in the footer).
- **On Emerald** (#04120C): text and icons on an emerald fill.

### Neutral
- **Board Ink** (#0B0D0C): page ground, header ground once scrolled (95%), form field ground, the flap seam, mobile menu sheet.
- **Flap** (#1A1D1B): split-flap tiles, raised frames (gallery browser frame, about portrait), hover fill for rows and ghost/outline controls.
- **Bone** (#E8E6DF): primary text and the print on flaps. Reading copy steps down to 75-85% bone; the services list and marquee wordmarks use 80-90%.
- **Ash** (#9EA09A): secondary text, board labels, metadata, inactive nav, icon rest state (5.9:1 on ink).
- **Rule** (#2A2E2B): every hairline, control border, scrollbar thumb, the marquee separators and browser-frame dots.
- **Signal Red** (#E15147): form validation errors and the destructive variant only.

### Named Rules
**The Live Wire Rule.** Emerald means something is live, selected, in progress or the one thing to press. If an element would still be correct in bone, it must be in bone. Done status prints in bone; only Ongoing prints in emerald.

**The Four Tones Rule.** Every surface is built from ink, flap, bone and emerald, with ash and rule as their quieter steps. No new hues. The one exception is borrowed: technology marks are bone at rest (70%) and take their own brand colour only on hover of their row.

**The Dim Margins Rule.** The scroll-linked tiles in the desktop margins never use emerald and never enter the content column.

## Typography

**Display Font:** Sora (with system-ui, sans-serif), weights 400/600/700
**Body Font:** Inter (with system-ui, sans-serif), weights 400/500/600
**Label/Mono Font:** JetBrains Mono (with ui-monospace, monospace), weights 500/600

**Character:** Sora's geometric, slightly wide forms give names and titles a signage presence; Inter stays out of the way for reading; JetBrains Mono is the board's own printing, so mono text always reads as data or machine output.

### Hierarchy
- **Display** (Sora 600, clamp(3rem, 8.5vw, 6rem), line-height 0.92, -0.04em): the name in the hero when it is set as live text, and the contact statement (clamp(2rem, 5vw, 4.5rem), 1.02). The velocity marquee uses the same face and tracking at clamp(2.5rem, 7vw, 6rem).
- **Headline** (JetBrains Mono 600 uppercase on flap tiles, clamp(1.5rem, 4.2vw, 3.5rem)): every section heading is set on split-flap tiles, one tile row per word so it wraps between words.
- **Lead** (Sora 500, clamp(1.35rem, 2.4vw, 2rem), line-height 1.35, -0.02em): the about statement that lights word by word on scroll.
- **Title** (Sora 600, 1.5rem rising to 1.875rem, -0.03em): gallery project titles, about subheads, footer name.
- **Title Small** (Sora 600, 1.125rem, -0.02em): row titles in resume and skills, board head, category heads.
- **Body** (Inter 400, 1rem, line-height 1.6): default text. Intros and bios step to 1.125rem with relaxed leading. Cap reading text at 65ch.
- **Label** (JetBrains Mono 500, 0.75rem, 0.14em tracking, uppercase, ash): board column heads, row numbers, project metadata, service list. Labels describe data; they never sit above a heading as a decorative tag.
- **Mono Meta** (JetBrains Mono, 0.75-0.875rem, tabular figures, ash): periods, counters (01/10), proficiency figures, terminal output.

### Named Rules
**The Board Type Rule.** Mono is for the board: flaps, labels, figures and the terminal. Headings and titles are Sora; anything a person reads as prose is Inter.

**The Tabular Rule.** Every column of numbers (row numbers, years, periods, counts, percentages) uses tabular figures.

## Layout

A single page inside a 1440px frame with a fluid gutter (clamp(1.25rem, 4.5vw, 4rem)). Sections open with more space above the heading than below it (top clamp(4.5rem, 10vw, 8rem), bottom clamp(3rem, 6vw, 5rem)), and headings sit clamp(2rem, 4vw, 3.5rem) above their content. The fixed header is 72px and gains an ink ground and hairline once the page scrolls past 8px; anchor scrolling offsets by the same height.

Desktop content uses a 12-column split, typically 5/7 or 6/6 (portrait and bio, terminal and skills) and 7/5 (experience and education). The departures board is a true table grid on large screens (No, Project, Type, Region, Year, Status, arrow) and collapses on phones to number plus client on small flaps with a single meta line beneath. The projects section becomes a pinned horizontal gallery on desktop (one pixel of scroll moves one pixel sideways) and a vertical list on smaller screens. Full-bleed is reserved for the hero wall and the velocity marquee.

Rows carry the rhythm: 12px vertical padding on board and skill rows, 20-24px on resume, contact and certification rows, each opened by a 1px rule. Breakpoints are Tailwind's defaults (640, 768, 1024, 1280); 1024px with a fine pointer is where the desktop-only layers (table board, horizontal gallery, margin tiles, cursor ring) turn on. On touch layouts every control is at least 44px.

## Elevation & Depth

The page is flat and tonal: ink ground, flap for anything raised, rule hairlines for edges. Real depth lives in 3D instead of shadow. The hero wall is a perspective scene that leans toward the pointer and tips back as the hero scrolls away; on desktop, loose flap tiles hang in the side margins at different depths and parallax with scroll; gallery frames rotate in perspective (up to 14deg) and scale down as they leave centre; the about portrait and gallery screenshots move inside their frames.

### Shadow Vocabulary
- **Floating Frame** (`box-shadow: 0 40px 80px -40px rgb(0 0 0 / 0.8)`): under the gallery browser frames, so they read as lifted off the board while they travel. The accessibility panel uses the smaller sibling (`0 16px 40px -12px rgb(0 0 0 / 0.6)`). Both are dark, soft and offset downward; neither is coloured.

### Named Rules
**The No Glow Rule.** No coloured shadows, halos, blur, glass or backdrop filters. The only light effect is inside the WebGL wall, where tiles near the pointer brighten their own surface.

**The One Fade Rule.** The only gradient on the site is the hero's radial edge fade (transparent at 45% to board ink at 88%), which lets the wall run into the page instead of stopping at a box.

## Shapes

One 2px signage corner (`--radius`, mapped to Tailwind `rounded-sm/md/lg`) on buttons, fields, the terminal, frames, nav targets, icon buttons, flap tiles and the skip link; nothing rounder. Round forms appear only where the object is round: the cursor ring, the browser-frame dots and the loading spinner. Edges are 1px rule hairlines; the file-drop zone is the one dashed border.

The flap tile is the system's silhouette: a narrow upright tile (1.15em by 1.6em, sized from its font) with a 1px board-ink seam across its middle, set in rows with a 2px gap.

## Components

### Buttons
Signage plates: square, flat, firm.
- **Shape:** square corners (0px); Inter 600 at 0.875rem (1rem on large), slight negative tracking.
- **Primary:** emerald fill with on-emerald text; 44px tall with 20px sides, 56px with 28px sides on large. One per view.
- **Outline:** transparent with a rule border and bone text; hover fills flap and lifts the border to 70% bone. Used for Download CV.
- **Ghost:** transparent, 80% bone text; hover fills flap. Used for Contact Me.
- **Link:** bone text with a rule-coloured underline that turns emerald on hover.
- **Press / Focus:** every control shares the pressable behaviour: scale(0.97) on press over 160ms, colour and border changes over 240ms. Hover never moves the control itself; only a trailing arrow icon nudges 2px. Focus is a 2px emerald ring offset from the board. Hero buttons are magnetic on desktop mice. Loading shows a spinner and sets aria-busy.

### Chips
No chip component exists. Tag lists are plain text separated by slashes or spaced labels, and tech names pair with their monochrome mark.

### Cards / Containers
There are no content cards. Groups are rows opened by hairlines. Framed objects (portrait, gallery browser frame, terminal) use square corners, a rule border and a flap or ink ground; the browser frame has a rule-bordered title bar with three rule dots and the host name in mono.

### Inputs / Fields
- **Style:** board-ink ground, 1px rule border, square corners, 12px by 14px padding, 1rem bone text, ash placeholder; labels sit above in Inter 500 0.875rem bone.
- **Hover / Focus:** hover lifts the border to 50% ash; focus turns the border emerald with a 2px emerald outline at zero offset. The caret is emerald.
- **Error:** border turns signal red, with the message tied by aria-describedby.

### Navigation
The header carries the dev.usman logotype in mono (emerald `dev`), section links in Inter 500 0.875rem (ash, bone on hover and when current) and GitHub/LinkedIn icon buttons. The current section is marked by a 1px emerald underline that scales in from the left. Below 1024px a menu button opens a right-hand ink sheet with section names in Sora 600 1.5rem on hairline rows (current in emerald), the CV download and social buttons.

### Split-Flap Row (signature)
A row of flap tiles spelling uppercase text in JetBrains Mono 600. Screen readers get the plain text once; the tiles are decorative. On first view each glyph drops into place (380ms, 45ms stagger per tile, cascading across a row or board) and then holds. Live text prints in emerald. Missing data is shown as blank tiles, never filled in. Sizes run from 0.75rem (phone board) to 1.5rem (figures), or inherit from the heading.

### Departures Board (signature)
The professional projects as a timetable: a board head (Sora title, client count label), mono column labels, then one hairline row per client with number, client on flaps, type, region and year on small flaps, and status (Ongoing in emerald, Done in bone). Rows hover to a 60% flap fill and the arrow nudges down-right. A row jumps to that project's case study.

### Flap Wall (signature, WebGL)
One instanced mesh of flap tiles (26 by 7 on desktop, 12 by 8 on phones) sharing the CSS palette: flap tiles, bone glyphs from the page's own mono face, emerald for the role line, and a darkened seam across every tile. Flaps turn about their horizontal axis at 90ms per flap. Blank tiles flicker through random glyphs, tiles near the pointer ripple and brighten, and the wall tilts back with scroll. It renders only when on screen, caps pixel ratio at 2 (1.5 on phones), and fades in over 700ms once ready. The HTML h1 under it is the accessible name and the fallback.

### Terminal
An interactive shell framed like the board: square, rule border, a slightly deeper ink ground, title bar in mono ash. Output is mono 0.8125-0.875rem ash; typed commands are bone after an emerald prompt; command keys in help output are emerald. The input row takes a flap tint and an emerald inset outline on focus. It runs an auto-demo and answers real commands.

### Velocity Marquee
Two full-bleed rows of technology names in Sora 600 at up to 6rem (90% bone) with their marks at 50% bone and small rule squares between. Speed and direction follow scroll velocity; it is static under reduced motion.

### Motion Grammar
- **Curve:** ease-out cubic-bezier(0.23, 1, 0.32, 1) for nearly everything; its strong in-out sibling cubic-bezier(0.77, 0, 0.175, 1) only for clip reveals.
- **Durations:** press 160ms, UI 240ms, reveal 600ms token; scroll reveals rise 28px with 700ms fade and 900ms travel; clip reveals 1100ms; skill meters 1200ms; flap settle 380ms with 45ms steps; WebGL flips 90ms.
- **Springs:** magnetic buttons (stiffness 220, damping 18), draw-line progress (120, 30), marquee velocity (400, 50). Lenis smooth scroll at lerp 0.1 with a 72px anchor offset.
- **Reduced motion** (OS setting or the site's own toggle): all animation and transition durations drop to 0.01ms, reveals show immediately, Lenis is off, the hero shows the name on static flaps instead of the WebGL wall, the margin tiles, cursor ring, magnetic pull, parallax and marquee drift are off.
- **Fallbacks:** without WebGL the hero falls back to static flaps; the margin layer loads only at 1024px or wider with a fine pointer; content is server-rendered and reveals only hide content once JS has marked the page.

## Do's and Don'ts

### Do:
- **Do** keep every surface to board ink (#0B0D0C), flap (#1A1D1B), bone (#E8E6DF) and emerald (#10B981), with ash (#9EA09A) and rule (#2A2E2B) for the quieter steps.
- **Do** reserve emerald for live states: the one primary action, focus, ongoing status, active navigation, progress, the terminal prompt and the SENT confirmation.
- **Do** group content with 1px rule hairlines and column alignment instead of containers.
- **Do** set section headings on split-flap tiles and keep the plain text available to screen readers.
- **Do** show missing data as blank flaps and leave it blank.
- **Do** use the shared ease-out curve (cubic-bezier(0.23, 1, 0.32, 1)), 160ms press and 240ms UI timings, and let flaps settle once.
- **Do** give every moving or WebGL layer a still, readable reduced-motion and no-WebGL state.
- **Do** use tabular figures for every number column.

### Don't:
- **Don't** use gradients anywhere except the hero's edge fade.
- **Don't** use glows, coloured shadows, glass, blur or decorative blobs.
- **Don't** use rounded cards or pill buttons; controls are square and only flap tiles take the 2px corner.
- **Don't** use emerald decoratively: not for headings, icons at rest, borders at rest, backgrounds or the margin tiles.
- **Don't** loop flap animations or move controls on hover; hover changes colour and border, and only a trailing arrow icon may nudge 2px toward its destination.
- **Don't** put uppercase mono tags above headings; mono labels describe data in rows and columns.
- **Don't** invent metrics, testimonials, client logos, dates or claims; unconfirmed values stay out or stay blank.
