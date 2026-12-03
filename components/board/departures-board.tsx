"use client"

import { memo, useEffect, useMemo, useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion"
import { ArrowDownRight, ChevronDown, PlaneTakeoff } from "lucide-react"
import SplitFlap from "./split-flap"
import GroupIcon from "../group-icon"
import Flag, { countryFlags } from "../flag"
import RouteMap from "./route-map"
import { projectGroups, projects, type Project, type ProjectGroup } from "@/data/projects"
import { cn } from "@/lib/utils"
import { takeoff } from "@/lib/takeoff"


type Row = {
  id: string
  no: string
  client: string
  kind: string
  group: ProjectGroup
  groupLabel: string
  region?: string
  title: string
  image: string
}

const groupShort = Object.fromEntries(projectGroups.map((g) => [g.id, g.short])) as Record<ProjectGroup, string>

export const boardRows: Row[] = projects
  .filter((p): p is Project & { board: NonNullable<Project["board"]> } => p.category === "professional" && !!p.board)
  .map((p, i) => {
    return {
      id: p.id,
      no: String(i + 1).padStart(2, "0"),
      client: p.board.client,
      kind: p.board.kind,
      group: p.group,
      groupLabel: groupShort[p.group],
      region: p.board.region,
      title: p.title,
      image: p.image,
    }
  })

/** Rows shown before "View all". The project stack below always has everything. */
const PREVIEW_ROWS = 12

/** Every client project is live; the board says so once, in one word. */
const STATUS = "Live"

/** Local time in Islamabad (home base), ticking each minute. Empty until mounted so SSR and client agree. */
function useIslamabadTime() {
  const [t, setT] = useState("")
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Karachi" })
    const tick = () => setT(fmt.format(new Date()))
    tick()
    const id = window.setInterval(tick, 15_000)
    return () => window.clearInterval(id)
  }, [])
  return t
}

/** Blank tiles stand in for a value that is not listed (never invented). */
function Cell({ value, width, offset, live, size }: { value?: string; width: number; offset: number; live?: boolean; size: "sm" | "md" }) {
  if (!value) {
    return (
      <span className="flap-row" aria-label="not listed">
        {Array.from({ length: width }).map((_, i) => (
          <span key={i} aria-hidden="true" className={cn("flap", size === "sm" ? "text-[0.8125rem]" : "text-base md:text-lg")} />
        ))}
      </span>
    )
  }
  return <SplitFlap text={value} live={live} offset={offset} size={size} />
}

/** Screenshot card that trails the cursor while a row is hovered (desktop mouse only). */
function HoverPreview({ row }: { row: Row | null }) {
  const x = useMotionValue(-400)
  const y = useMotionValue(-400)
  const sx = useSpring(x, { stiffness: 260, damping: 26, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 260, damping: 26, mass: 0.5 })

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX + 28)
      y.set(e.clientY - 120)
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => window.removeEventListener("pointermove", onMove)
  }, [x, y])

  return (
    <motion.div aria-hidden="true" style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-40 w-[22rem]">
      <AnimatePresence mode="popLayout">
        {row && (
          <motion.div
            key={row.id}
            initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.12 } }}
            transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
            className="overflow-hidden rounded-2xl border border-rule bg-flap shadow-[0_30px_70px_-20px_rgb(0_0_0/0.85)]"
          >
            <div className="relative aspect-[16/10]">
              <Image src={row.image} alt="" fill sizes="22rem" className="object-cover object-top" />
            </div>
            <div className="flex items-center justify-between gap-3 px-4 py-3">
              <span className="truncate font-display text-sm font-semibold text-bone">{row.client}</span>
              <span className="flex shrink-0 items-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ash">
                <GroupIcon group={row.group} className="size-3.5" />
                {row.kind}
                {row.region && <Flag region={row.region} className="text-[0.85rem]" />}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function DeparturesBoard({ className }: { className?: string }) {
  const reduce = useReducedMotion()
  const [hover, setHover] = useState<Row | null>(null)
  const [preview, setPreview] = useState(false)
  const [all, setAll] = useState(false)
  const [mapActive, setMapActive] = useState<string | null>(null)
  const rows = all ? boardRows : boardRows.slice(0, PREVIEW_ROWS)
  const time = useIslamabadTime()
  // A hovered board row lights its route on the map; the map's own labels do too.
  const activeRegion = mapActive ?? hover?.region ?? null

  useEffect(() => {
    setPreview(window.matchMedia("(hover: hover) and (pointer: fine)").matches && !reduce)
  }, [reduce])

  // Summary: computed from the data, so it updates when projects are added.
  const { countries, groups } = useMemo(() => {
    const c = new Map<string, number>()
    boardRows.forEach((r) => {
      if (r.region) c.set(r.region, (c.get(r.region) ?? 0) + 1)
    })
    return {
      countries: [...c.entries()].sort((a, b) => b[1] - a[1]),
      groups: projectGroups
        .map((g) => ({ ...g, n: boardRows.filter((r) => r.group === g.id).length }))
        .filter((g) => g.n > 0),
    }
  }, [])

  return (
    <div className={cn("w-full", className)}>
      {/* Board head */}
      <div className="flex flex-wrap items-end justify-between gap-4 pb-5">
        <div>
          <p className="board-label flex items-center gap-2 text-emerald">
            <PlaneTakeoff aria-hidden="true" className="size-4" />
            Departures · From Islamabad
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold leading-none tracking-[-0.04em] text-bone">
            Professional Projects
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <span className="flex items-center gap-2.5">
            <span className="board-label">ISB local</span>
            {time ? <SplitFlap text={time} size="sm" animate={false} /> : <Cell width={5} offset={0} size="sm" />}
          </span>
          <span className="flex items-center gap-2 rounded-full border border-emerald/30 bg-emerald/[0.06] px-3 py-1.5">
            <span aria-hidden="true" className="live-lamp" />
            <span className="board-label text-emerald">All {boardRows.length} live</span>
          </span>
        </div>
      </div>

      {/* Route map + summary */}
      <div className="grid gap-px overflow-hidden rounded-[1.75rem] border border-rule bg-rule lg:grid-cols-[minmax(0,1fr)_19rem]">
        <div className="relative min-w-0 overflow-hidden bg-[hsl(140_5%_7%)] p-5 sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="board-label">Route map · {countries.length} countries</p>
            <p className="hidden text-sm text-ash lg:block">Hover a project to light its route.</p>
          </div>
          <RouteMap countries={countries} active={activeRegion} onActive={setMapActive} className="mx-auto mt-4 max-w-[60rem]" />
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Projects per country">
            {countries.map(([name, n]) => (
              <li
                key={name}
                onPointerEnter={() => setMapActive(name)}
                onPointerLeave={() => setMapActive(null)}
                className={cn(
                  "flex items-center gap-2 rounded-full border bg-ink/60 py-1.5 pl-2 pr-3 text-sm text-bone/90 transition-colors duration-ui",
                  activeRegion === name ? "border-emerald/70" : "border-rule",
                )}
              >
                <Flag region={name} className="text-base" />
                {name}
                <span className="font-mono text-xs tabular text-ash">{n}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-px bg-rule sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-[auto_1fr]">
          <div className="bg-[hsl(140_5%_7%)] p-5 sm:p-6">
            <p className="board-label">Clients</p>
            <div className="mt-3 flex items-end justify-between gap-4">
              <SplitFlap text={String(boardRows.length).padStart(2, "0")} size="lg" live />
              <span className="board-label pb-1 text-emerald">100% live</span>
            </div>
            {/* Mix of work: one segment per group, sized by count */}
            <div aria-hidden="true" className="mt-5 flex h-2 gap-[3px] overflow-hidden rounded-full">
              {groups.map((g, gi) => (
                <span
                  key={g.id}
                  title={`${g.label}: ${g.n}`}
                  className="h-full rounded-full bg-emerald"
                  style={{ flexGrow: g.n, opacity: 1 - gi * 0.2 }}
                />
              ))}
            </div>
          </div>
          <div className="bg-[hsl(140_5%_7%)] p-5 sm:p-6">
            <p className="board-label">What I build</p>
            <ul className="mt-3 grid gap-2.5">
              {groups.map((g, gi) => (
                <li key={g.id} className="flex items-center gap-2.5 text-sm text-bone/90">
                  <span aria-hidden="true" className="size-2 rounded-full bg-emerald" style={{ opacity: 1 - gi * 0.2 }} />
                  <GroupIcon group={g.id} className="size-4 text-emerald" />
                  <span className="flex-1">{g.label}</span>
                  <span className="font-mono text-xs tabular text-ash">{String(g.n).padStart(2, "0")}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Board */}
      <div className="mt-4 rounded-[1.75rem] border border-rule bg-[hsl(140_5%_7%)] px-3 pb-3 sm:px-5" onPointerLeave={() => setHover(null)}>
        <div
          aria-hidden="true"
          className="hidden grid-cols-[3rem_minmax(0,1fr)_14.5rem_6rem_7rem_1.5rem] items-center gap-x-4 px-2 py-4 lg:grid"
        >
          {["No", "Client", "Type", "Country", "Status"].map((h) => (
            <span key={h} className="board-label">
              {h}
            </span>
          ))}
          <span />
        </div>

        <ul id="board-rows" aria-label="Professional client projects">
          {rows.map((r, i) => (
            <li key={r.id}>
              <a
                href={`#project-${r.id}`}
                onClick={(e) => {
                  // The Projects section decides where this lands.
                  e.preventDefault()
                  e.stopPropagation()
                  // Pointer clicks take off from the cursor; keyboard (detail 0) from the row's arrow.
                  const box = e.currentTarget.getBoundingClientRect()
                  takeoff(e.detail ? e.clientX : box.right - 24, e.detail ? e.clientY : box.top + box.height / 2)
                  window.dispatchEvent(new CustomEvent("goto-project", { detail: r.id, cancelable: true }))
                }}
                onPointerEnter={() => setHover(r)}
                onFocus={() => setHover(r)}
                onBlur={() => setHover(null)}
                aria-label={`${r.title}. ${r.groupLabel}, ${r.kind}${r.region ? `, ${r.region}` : ""}. ${STATUS}. Jump to case study.`}
                className={cn(
                  "group relative grid grid-cols-[2rem_minmax(0,1fr)] items-center gap-x-3 gap-y-2 rounded-2xl border-t border-rule px-2 py-3.5",
                  "lg:grid-cols-[3rem_minmax(0,1fr)_14.5rem_6rem_7rem_1.5rem] lg:gap-x-4",
                  "transition-colors duration-ui hover:border-transparent hover:bg-flap/70 focus-visible:bg-flap/70",
                )}
              >
                {/* Emerald edge marker on the active row */}
                <span
                  aria-hidden="true"
                  className="absolute inset-y-3 left-0 w-[2px] scale-y-0 rounded-full bg-emerald transition-transform duration-ui ease-out group-hover:scale-y-100 group-focus-visible:scale-y-100"
                />
                <span className="board-label tabular text-ash">{r.no}</span>

                {/* Phone: client on tiles + meta line beneath */}
                <span className="min-w-0">
                  <span className="block overflow-hidden lg:hidden">
                    <SplitFlap text={r.client} size="xs" offset={i} />
                  </span>
                  <span className="hidden overflow-hidden lg:block">
                    <SplitFlap text={r.client} size="md" offset={i} />
                  </span>
                  <span className="mt-2 flex min-w-0 items-center gap-1.5 text-sm text-ash lg:hidden">
                    <GroupIcon group={r.group} className="size-3.5 shrink-0 text-bone/70" />
                    <span className="truncate">{r.kind}</span>
                    {r.region && <Flag region={r.region} className="text-[0.8rem]" />}
                    <span aria-hidden="true" className="px-1 text-rule">/</span>
                    <span className="flex shrink-0 items-center gap-1.5 text-emerald">
                      <span aria-hidden="true" className="live-lamp is-static !size-1.5" />
                      {STATUS}
                    </span>
                  </span>
                </span>

                <span className="hidden items-center gap-2 overflow-hidden lg:flex">
                  <GroupIcon group={r.group} className="size-4 shrink-0 text-ash transition-colors duration-ui group-hover:text-emerald" />
                  <Cell value={r.groupLabel} width={6} offset={i + 4} size="sm" />
                </span>
                <span className="hidden items-center gap-2 lg:flex">
                  {r.region ? (
                    <>
                      <Flag region={r.region} className="text-[1.35rem]" />
                      <span className="font-mono text-[0.7rem] tracking-[0.14em] text-ash">{countryFlags[r.region]?.code}</span>
                    </>
                  ) : (
                    <Cell width={3} offset={i + 6} size="sm" />
                  )}
                </span>
                <span className="hidden items-center gap-2.5 lg:flex">
                  <span aria-hidden="true" className="live-lamp is-static" />
                  <SplitFlap text={STATUS} live size="sm" offset={i + 10} />
                </span>
                <ArrowDownRight
                  aria-hidden="true"
                  className="hidden size-4 text-ash transition-[color,transform] duration-ui ease-out group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-bone lg:block"
                />
              </a>
            </li>
          ))}
        </ul>

        {boardRows.length > PREVIEW_ROWS && (
          <div className="border-t border-rule px-2 pt-3">
            <button
              type="button"
              onClick={() => setAll((v) => !v)}
              aria-expanded={all}
              aria-controls="board-rows"
              className="pressable inline-flex h-11 items-center gap-2.5 rounded-full border border-rule px-5 text-sm font-semibold text-bone transition-colors duration-ui hover:border-emerald hover:text-emerald"
            >
              {all ? "Show fewer" : `View all ${boardRows.length}`}
              <ChevronDown aria-hidden="true" className={cn("size-4 transition-transform duration-300 ease-out", all && "rotate-180")} />
            </button>
          </div>
        )}
      </div>

      {preview && <HoverPreview row={hover} />}
    </div>
  )
}

export default memo(DeparturesBoard)
