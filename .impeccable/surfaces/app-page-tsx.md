---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["components/hero.tsx"]
---

# Home (single-page portfolio)

Scope: `app/page.tsx` and every section component it renders. Mode: Experience (the work leads from the first viewport).

Audience: freelance clients and employers, weighted equally. Actions: View My Work, Download CV, Contact. Proof: the ten professional client projects in `data/projects.ts`; academic and personal work second. Constraints: all copy, data, links and functions preserved; emerald, dev.usman and terminal motif are binding brand commitments.

User steer (2026-11-28): "use the best animation and 3d scrolling parallax ... unique sections that actually show my skill ... make something even better than [Fawad portfolio]". The world stays; ambition moves to overdrive (WebGL, pinned scroll, interactive terminal).

Unresolved: region and year for clients without one stated (leave blank, never invent). Upwork data pending (Cloudflare blocks automated reads).

## Direction contract

THESIS: The portfolio is an airport departures board of shipped work, built as a live instrument: the board is real 3D, the terminal really runs, the client sites travel past like departures. It refuses the chrome-blob/orbit hero and the centred name-over-card-grid.

OWN-WORLD: Four tones: board black #0B0D0C, flap #1A1D1B, bone #E8E6DF, emerald #10B981 reserved for live states (primary action, focus, ongoing status, active terminal prompt, progress). Split-flap tiles with a hairline seam, mono flap type, Sora display, Inter body. No glows, glass, blobs or rounded cards; grouping by rows and hairlines; the only gradient is the hero's edge fade.

STORY: The visitor watches a 3D flap wall spell the name, scans the board of ten client departures, plays with a terminal that answers, rides a pinned sideways gallery of real client sites, reads the bio as it lights up, then contacts or downloads the CV.

FIRST VIEWPORT: Nav strip. Full-width WebGL split-flap wall (26x7 desktop, 12x8 phone) flipping into USMAN ARSHAD and FULL-STACK DEVELOPER (emerald); pointer ripple and glow; HTML h1 under it for SR and fallback. Below a hairline: role, intro, services left; magnetic View My Work (emerald), Download CV, Contact Me right.

FORM: Airport split-flap departures board, position 3 of 7 on the ordered list; seed:79974e1cc1d5604e. Signature interactions: (1) the WebGL wall cascade + pointer ripple + scroll tilt-back; (2) pinned horizontal gallery with perspective-tilted browser frames and inner parallax; (3) interactive terminal with auto-demo. Motion grammar: ease-out cubic-bezier(0.23,1,0.32,1), 160–300ms UI, 600–1100ms reveals, flap 90ms, Lenis smooth scroll; all of it off under reduced motion.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
