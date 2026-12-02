# HANDOFF: read this first (updated 2026-11-30, paused for a power cut)

When the user says "read", read this file and continue from **Remaining**. Don't redo anything under **Done**.

## Who / what
Usman Arshad (23, IT graduate of Bahria University Islamabad, 2022–2026), full-stack dev. This repo is his portfolio site (Next.js 14 App Router, Tailwind 3, framer-motion 12, @react-three/fiber 8, three, lenis, simple-icons). Dev server: `npx next dev -p 3000` → http://localhost:3000.

## Everything he has asked for (from the start)
1. A premium, distinctive, "breathtaking" redesign with lots of animation, 3D, scroll parallax and interactive sections that prove his skill. Keep all content and functions.
2. Use the skills in `~/.claude/skills`: impeccable, ui-ux-pro-max, Emil Kowalski skills (emil-design-eng, animate…), oil-ui, awesome-design-md.
3. Use the Fawad portfolio as the visual guideline: `C:\Users\Developer Head\Downloads\Fawad Portfolio\fawad-portfolio` (runs on :3001). Its look: eyebrow "01 —— LABEL" + big headline + giant outlined ghost word, rounded glowing cards, stacking sticky project cards, tilt cards, skills marquee, timeline cards.
4. Brand: emerald #10B981, the "dev.usman" mark, terminal motif. Direction: "The Terminal Board" (airport split-flap board). Keep the full-screen 3D hero.
5. No Professional/Academic split in Projects. Rebuild About (he disliked the old one).
6. Contact form opens the visitor's email app (mailto). No form service.
7. Never invent facts (countries, years, clients, numbers). Leave blank and ask.
8. **Add all his Vercel projects** (both teams) to the portfolio.
9. **Latest (2026-11-30) request, his words:** "triadic team projects too, and if they are already in don't repeat; add latest home page images for all old and new; for domains that are down use the vercel.app domain; know what each is for, what each does and what tech stack was used; then differentiate between them, easy to determine which are for personal branding, which are for business, which are systems/CRMs, which are ecommerce."

## Done (verified earlier in real Chrome, console clean, no phone overflow)
- Design system (`app/globals.css`, `tailwind.config.ts`, fonts Sora/Inter/JetBrains Mono), `PRODUCT.md`, `DESIGN.md`.
- Hero with the 3D WebGL split-flap wall (`components/hero.tsx`, `components/three/flap-wall.tsx`), scroll 3D tiles (`components/three/scroll-stage.tsx`).
- Departures board (`components/board/departures-board.tsx`), About (`components/about.tsx`, photo `public/usman-portrait.jpg`), Skills + terminal, Projects sticky stack (`components/project-stack.tsx`, `components/project-showcase.tsx`), Resume timeline, Contact mailto, footer.
- Body overflow fix: `overflow-x: clip` on html AND body (never `hidden`, which breaks sticky).
- **2026-11-30:**
  - All 32 Vercel sites captured once (`public/projects/vercel/*.png`, meta in `.impeccable/tools/vercel-meta.jsonl`).
  - Tech stacks read from his GitHub repos (account Dark-Clover, see table below).
  - New logos added in `components/tech-icon.tsx`: GSAP, Three.js, Prisma, PostgreSQL, Resend, PayPal, Shopify, Motion.
- **Fresh capture of every project (old + new):**
  - Screenshots go to `public/projects/live/<slug>.png`, page text/meta to `.impeccable/tools/all-meta.jsonl`. The list is `.impeccable/tools/all-projects.txt`.
  - The script is `.impeccable/tools/capture-all.sh`. It was 30 of 42 done when paused.
  - **Re-run only the missing slugs** (compare all-meta.jsonl to all-projects.txt). The script truncates all-meta.jsonl at the start, so edit it to append and skip finished slugs.
  - Never kill chrome.exe globally: the user's own Chrome is open.

## Decisions made
- **Include the Triadic team projects** (user said yes), but don't repeat ones already in the site (Triadic Marketing, Reflections with Rubina are already there).
- Duplicates folded, not repeated:
  - Triadic NZ goes in the Triadic Marketing entry.
  - The healing-mindz-app (Triadic) is the same clinic as healingmindzbydrsingh.com, so it's one entry.
  - Old ocia.store is replaced by the new 3D storefront `ocia-web.vercel.app` (repo Ocia-watches).
  - Du (`v0-simple-landing-page`) and Etisalat (`uaehomeinternet` → `v0-etisalat-landing-page.vercel.app`) are different brands, so both stay.
- Down domains use their vercel.app URL:
  - babafareedsuitings → `v0-baba-fareed-e-commerce.vercel.app`
  - celestialhub-co → `v0-celestial-hub-landing-page.vercel.app`
  - syedalihaideracademy → `v0-syed-ali-haider-masterclass.vercel.app`
  - uaehomeinternet → `v0-etisalat-landing-page.vercel.app`
  - thebighustler → only a hashed deployment URL works: `v0-luxurious-one-page-website-328sif0v5.vercel.app`. Suggest to the user adding a clean alias in Vercel (ask first, it's an external change).
- Triadic OS: live at `os.triadicmarketing.com` (sign-in screen with staff names). The user said include Triadic projects, so include it, but describe only what's public.

## Grouping to build (his request #9)
Add a field to `Project` in `data/projects.ts`, e.g. `group: "brand" | "business" | "system" | "store"`. Academic/personal uni work stays as its own "University" group.

| Group | Projects |
|---|---|
| Personal brand | Anees Kingsmen, Saleha Khan, Naheed Mushhdi, Reflections with Rubina, Syed Ali Haider Academy, Social Work Exam Ready (Rubina) |
| Business | CladCreative, Triadic Marketing (+NZ), Juve website, Spaholics, Teskha, Cerebrix, Du internet, Etisalat internet, House of Saloon, MyDoctor Online, Savvy Petrochem, Celestial Hub, Shahana Weddings, Healing Mindz (Dr. Singh), DentalAI, The Airports Transfer, The Big Hustler |
| System / CRM | Healing Mindz clinic system, Rental Management, PharmaSys, Juve management app, Meadows Recovery CRM, Triadic OS, Prexella, Counselor Booking (Dominican Univ.), H2H Courses, Quiet the Storm (Courses RWR) |
| E-commerce | Baba Fareed, Savvy Perfumes, Safa Foods, OCIA, Zaibayi |

Check after the fresh screenshots: is H2H Courses the same as Syed Ali Haider Academy? If yes, merge.

UI plan:
1. **Projects section:** filter chips (All · Personal brands · Businesses · Systems & CRMs · E-commerce · University) above the sticky stack.
2. **Board "Type" column:** show the group, with an icon per group (UserRound / Building2 / LayoutDashboard / ShoppingBag). "What I build" summary counts per group.
3. **Board length:** show the top ~12 with a "View all N" toggle. The stack keeps everything.

## Tech stacks (from GitHub `Dark-Clover/*` package.json + READMEs)
v0 scaffolds ship recharts/radix/embla by default, so don't list those as real tech unless it's a dashboard.

| Project | Repo | Stack / what it does |
|---|---|---|
| Healing Mindz clinic system | System-Healing-Mindz | Next 16, React 19, TS, Tailwind 4, Supabase (Postgres/Auth/Realtime/Storage), Stripe. Staff-only clinic ops: intake → booking → insurance → co-pay → SOAP notes + ICD-10/CPT coding → claims → payroll. Role dashboards (front desk, reception, clinician, billing, admin, supplies), team chat, audit log. |
| Rental Management | rental-management-system | Next 15, React 19, Supabase, Recharts. Properties, owners, tenants, rent collection, agreements, tax deductions (PKR). |
| Juve app | Juve | Next 16, Supabase, Tailwind 4. Salon/spa + aesthetic clinic management: front desk walk-in to payment, manager staff/stock, owner overview, PIN portals. |
| Juve website | Juve-Website | Next 16, Motion, Lenis. Clinic + salon site, DHA Phase II Islamabad, WhatsApp booking. |
| Social Work Exam Ready | Socialworkexam | Next 16, Supabase, Stripe Checkout, Resend. ASWB LMSW/LCSW prep: live Zoom classes, workbook, booking → Stripe, free readiness test, admin dashboard. |
| Quiet the Storm (courses RWR) | Courses_RWR | Next 16, Prisma, PostgreSQL (Supabase), Better Auth, Stripe, Resend, Nodemailer, react-pdf. Paid course ($57): 6 modules, 18 video lessons, 62-page workbook. |
| Shahana Weddings | Shahana-Weddings | Next 15, Supabase, Tailwind. Wedding photo/film studio (Lahore, Islamabad, Rawalpindi). Enquiry form → Supabase + protected /lead page, WhatsApp. |
| Spaholics | Spaholics | Next 15, Supabase, Stripe, Resend, GSAP, Three.js, Framer Motion. At-home spa booking, Dubai. |
| OCIA | Ocia-watches | Next 16, Three.js / R3F (procedural 3D watch), Motion, Lenis. Storefront on mock data, ready for Shopify Storefront API; cart drawer. |
| Reflections with Rubina | Reflections-with-Robina-5a | Next 16, Supabase, Stripe, Resend, Outlook calendar sync. Booking wizard + Stripe, intake forms, e-book sales, therapist dashboard. **The existing entry says Authorize.net: check with the user, the repo shows Stripe.** |
| Healing Mindz (Dr. Singh) | v0-healing-mindz | Next 16, Supabase, Motion. Psychiatry + TMS clinic, Rockland & Orange County, NY. |
| MyDoctor Online | v0-medical-consultation-website | Next 16, Supabase, Framer Motion, Lenis. Online gynecology, Dubai/UAE. |
| Naheed Mushhdi | v0-naheed-mushhdi | Next 16, Framer Motion. Humanistic psychologist site. |
| Syed Ali Haider Academy | syed-ali-haider | Next 15, Supabase, Stripe, Resend, GSAP. Masterclass site. |
| Teskha | v0-teskha-marketing-website | Next 14, GSAP, Three.js, Framer Motion. VR/AR + digital marketing agency. |
| Savvy Petrochem | v0-savvy-petrochem-website | Next 16, GSAP, Framer Motion, Lenis. Dubai petrochemical supplier. |
| DentalAI | v0-ai-dental-diagnostic-website | Next 14, Supabase, GSAP, jsPDF/react-pdf. AI dental diagnostics site. |
| Etisalat home internet | v0-etisalat-landing-page | Next 15, Supabase, Three.js. Internet plans landing page, UAE. |
| Du home internet | v0-simple-landing-page | Next 15, Supabase, Three.js. Du authorized-partner internet landing page. |
| Triadic Marketing | Triadic-Website | Next 14, GSAP, Three.js, Framer Motion, Resend. NZ version: v0-triadic-marketing-website-newzealand (Supabase, GSAP). |
| Meadows Recovery CRM | v0-meadows-crm-system | Next 14, Recharts, localStorage (frontend-only demo). Billing, expenses, inventory, low-stock alerts. |
| Cerebrix | cerebrix-website-design | Next 16, GSAP, Three.js, Framer Motion. AI tech services agency. |
| House of Saloon | v0-house-of-saloon-ui | Next 16. Salon site UI (Gentleman / Lady). |
| Counselor Booking | v0-professor-booking-form | Next 16, Supabase, Zod. 4-step student booking for Prof. Rubina Vij, Dominican University NY + password-protected dashboard + calendar. |
| Zaibayi | (Shopify, no repo) | Shopify store for a Pakistani women's clothing brand, zaibayi.com. Replaced Paun Shoes 2026-12-02. |
| Safa Foods | safafoods | Next 15, Framer Motion. Organic food store. |
| Celestial Hub | celestial | Next 15, Framer Motion. Landing page (check the screenshot for what it is). |
| Airports Transfer | TATL-BookingSystem | Next 14, Supabase, Stripe, Resend. |
| Baba Fareed | Baba-Fareed-Ecommerce | Next 15, Supabase, Resend. |
| Savvy Perfumes | Savvy-Frangnances | Next 15, Supabase. |
| Big Hustler | The-Big-Hustler | Next 15, GSAP, Framer Motion. |
| CladCreative | clad-creative | Next 15, Three.js/R3F, GSAP, Framer Motion. |
| Saleha Khan | Saleha-Khan | Next 15, Supabase, PayPal, Resend, GSAP. |
| VeriCheck | VeriCheck | Next 15. |

No repo found: Prexella (prexella.com, practice-management SaaS for clinics: booking, e-signed intake, payments, superbills, patient portal), PharmaSys (pharmacy dashboard), Triadic OS. Use only what the site shows; stack = Next.js (detected).

Countries known from the sites: Juve/Shahana/Paun? = Pakistan; Healing Mindz, Counselor Booking, Social Work Exam Ready = US; Spaholics, MyDoctor, Savvy Petrochem, Du, Etisalat = UAE; Triadic NZ = New Zealand. Everything else is blank: ask the user.

Years: Vercel `project inspect` shows "Created At" per project. That's usable as a year only if the user OKs it.

## Progress 2026-11-30 (second session)
Steps 1–5 below are DONE:
- All 42 captured. Popups removed via probe `.impeccable/tools/kill-popups.js` (baba-fareed, paun, rubina re-shot). Big Hustler shot taken from a local build of the repo (no public URL works), demo set to "#".
- `data/projects.ts` rewritten: 37 client + 6 uni, `group` field + `projectGroups` labels. H2H + Syed Ali Haider merged as "Heart2Heart" (h2hcourses.com).
- UI: `components/group-icon.tsx`; board Type = group, "What I build" = group counts, status Ongoing/Live/Done, top 12 + "View all"; Projects filter chips in `project-showcase.tsx`; group pill on cards. Phone grid overflow fixed (`grid-cols-[minmax(0,1fr)]` in project-stack).
- `countries.md` updated. tsc: only 4 old errors in untouched legacy files (image-optimizer.tsx, performance-init.ts).
**Only step 6 (questions) remains.**

## Status (2026-11-30, late)
All committed and pushed. Latest round ("final touches"):
- DEPLOY: Vercel project `v0-usman-arshad-portfolio` (team usman11arshad22-gmailcoms-projects) auto-deploys main. Live at https://v0-usman-arshad-portfolio.vercel.app. Removed stale pnpm-lock.yaml (it broke the Vercel install); npm only now.
- Domain: usmanarshad.tech expired; user chose to use https://v0-usman-arshad-portfolio.vercel.app (metadataBase, canonical, sitemap, robots, JSON-LD all point there). Resume files still mention the old domain.
- OPEN: PageSpeed score not run (public API daily quota hit). Run at pagespeed.web.dev.
- Hover-scroll full-page screenshots in project frames: `components/scroll-shot.tsx`, images in `public/projects/full/*.webp`, heights in `data/project-shots.ts`. Re-capture: `node .impeccable/tools/full-shots.mjs [slug ...]`.
- Boarding-pass after the contact form: `components/boarding-pass.tsx` (decorative flight no./seat/barcode are hashed from the visitor's name).
- Ctrl/Cmd K command menu: `components/command-menu.tsx` (cmdk + radix dialog). Events: `open-command-menu`, `filter-projects`, `goto-project`.
- Terminal extras: projects --country/--type, open <client>, ls, cat readme.md, menu, sound, whereis, ping, stats, sudo hire usman (opens WhatsApp).
- Flap sound (off by default, Web Audio, no files): `lib/flap-sound.ts`, toggle in navbar / menu / terminal.
- Contact details in one place: `lib/contact.ts`.
- OG image: `node .impeccable/tools/make-og.mjs` renders `.impeccable/tools/og.html` -> `public/og-image.png` with live counts. Layout has full metadata + Person JSON-LD (description hardcodes 38 projects / 6 countries: update when that changes).
- Removed ~40 unused npm packages. `.env.example` explains mailto is the default.
- Resume keeps +92 333 8239991 (user said leave it).
- Perf check: `node .impeccable/tools/gpu-shot.mjs http://localhost:3000/ out.png 1600 1000 10000 "$(cat .impeccable/tools/scroll-perf.js)"` (headless = SwiftShader, so WebGL looks worse than on a real GPU).
- New country: flag in components/flag.tsx, pin in .impeccable/tools/gen-world-dots.mjs (re-run), label spot in route-map.tsx LABEL_PLACE if it crowds a neighbour.

## Tools
- Vercel CLI logged in as `usman11arshad22-9210`. Teams: `usman11arshad22-gmailcoms-projects` (30), `triadic1` (8). `vercel projects ls --scope <team>`. **Never read env vars.**
- GitHub CLI logged in as `Dark-Clover`. `gh api repos/Dark-Clover/<repo>/contents/package.json`.
- Screenshot tool: `DPR=1 AFTER=ms node .impeccable/tools/gpu-shot.mjs <url> <out.png> 1600 1000 <waitMs> "<js probe>"`. `RM=1` emulates reduced motion.

## Working rules he set
- Don't commit or push without asking. Don't invent facts. Ask before deleting his files.
- Short, plain-English replies. He writes casually ("bro").

## What to tell Claude when you're back
Just say: **read**. (Optionally add any countries/years or answers to the questions in Remaining step 6.)
