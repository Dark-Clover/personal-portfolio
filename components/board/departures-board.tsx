"use client"

import { memo, useEffect, useMemo, useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion"
import { ArrowDownRight, ChevronDown } from "lucide-react"
import SplitFlap from "./split-flap"
import GroupIcon from "../group-icon"
import { projectGroups, projects, type Project, type ProjectGroup } from "@/data/projects"
import { cn } from "@/lib/utils"

type Status = "Ongoing" | "Live" | "Done"

type Row = {
  id: string
  no: string
  client: string
  kind: string
  group: ProjectGroup
  groupLabel: string
  region?: string
  ongoing: boolean
  status: Status
  title: string
  image: string
}

const groupShort = Object.fromEntries(projectGroups.map((g) => [g.id, g.short])) as Record<ProjectGroup, string>

export const boardRows: Row[] = projects
  .filter((p): p is Project & { board: NonNullable<Project["board"]> } => p.category === "professional" && !!p.board)
  .map((p, i) => {
    const ongoing = /present/i.test(p.date ?? "")
    const live = !!p.demo && p.demo !== "#"
    const status: Status = ongoing ? "Ongoing" : live ? "Live" : "Done"
    return {
      id: p.id,
      no: String(i + 1).padStart(2, "0"),
      client: p.board.client,
      kind: p.board.kind,
      group: p.group,
      groupLabel: groupShort[p.group],
      region: p.board.region,
      ongoing,
      status,
      title: p.title,
      image: p.image,
    }
  })

/** Rows shown before "View all". The project stack below always has everything. */
const PREVIEW_ROWS = 12

const regionCode: Record<string, string> = {
  Ireland: "IE",
  UK: "UK",
  US: "US",
  UAE: "UAE",
  Pakistan: "PK",
  "New Zealand": "NZ",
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
                {[row.kind, row.region].filter(Boolean).join(" · ")}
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
  const rows = all ? boardRows : boardRows.slice(0, PREVIEW_ROWS)

  useEffect(() => {
    setPreview(window.matchMedia("(hover: hover) and (pointer: fine)").matches && !reduce)
  }, [reduce])

  // Summary strip: computed from the data, so it updates when projects are added.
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
        <h2 className="font-display text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold leading-none tracking-[-0.04em] text-bone">
          Professional Projects
        </h2>
        <span className="board-label tabular">Live client work</span>
      </div>

      {/* Summary strip */}
      <div className="grid gap-px overflow-hidden rounded-[1.75rem] border border-rule bg-rule md:grid-cols-[auto_auto_minmax(0,1fr)]">
        <div className="bg-[hsl(140_5%_7%)] p-5 sm:p-6">
          <p className="board-label">Clients</p>
          <div className="mt-3">
            <SplitFlap text={String(boardRows.length).padStart(2, "0")} size="lg" />
          </div>
        </div>
        <div className="bg-[hsl(140_5%_7%)] p-5 sm:p-6">
          <p className="board-label">Countries</p>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-3">
            {countries.map(([name, n], i) => (
              <li key={name} className="flex items-center gap-2" title={name}>
                <SplitFlap text={regionCode[name] ?? name} size="md" live offset={i * 3} />
                <span className="font-mono text-xs tabular text-ash">
                  <span className="sr-only">{name}: </span>×{n}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-[hsl(140_5%_7%)] p-5 sm:p-6">
          <p className="board-label">What I build</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {groups.map((g) => (
              <li key={g.id} className="flex items-center gap-2 rounded-full border border-rule bg-ink/60 py-1.5 pl-3 pr-3.5 text-sm text-bone/90">
                <GroupIcon group={g.id} className="size-4 text-emerald" />
                {g.label}
                <span className="font-mono text-xs tabular text-ash">{g.n}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Board */}
      <div className="mt-4 rounded-[1.75rem] border border-rule bg-[hsl(140_5%_7%)] px-3 pb-3 sm:px-5" onPointerLeave={() => setHover(null)}>
        <div
          aria-hidden="true"
          className="hidden grid-cols-[3rem_minmax(0,1fr)_14.5rem_6rem_8rem_1.5rem] items-center gap-x-4 px-2 py-4 lg:grid"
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
                  window.dispatchEvent(new CustomEvent("goto-project", { detail: r.id, cancelable: true }))
                }}
                onPointerEnter={() => preview && setHover(r)}
                onFocus={() => preview && setHover(r)}
                onBlur={() => setHover(null)}
                aria-label={`${r.title}. ${r.groupLabel}, ${r.kind}${r.region ? `, ${r.region}` : ""}. ${r.status}. Jump to case study.`}
                className={cn(
                  "group grid grid-cols-[2rem_minmax(0,1fr)] items-center gap-x-3 gap-y-2 rounded-2xl border-t border-rule px-2 py-3.5",
                  "lg:grid-cols-[3rem_minmax(0,1fr)_14.5rem_6rem_8rem_1.5rem] lg:gap-x-4",
                  "transition-colors duration-ui hover:border-transparent hover:bg-flap/70 focus-visible:bg-flap/70",
                )}
              >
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
                    <span className="truncate">{[r.kind, r.region].filter(Boolean).join(" · ")}</span>
                    <span aria-hidden="true" className="px-1 text-rule">/</span>
                    <span className={cn("shrink-0", r.status === "Done" ? "text-bone/80" : "text-emerald")}>{r.status}</span>
                  </span>
                </span>

                <span className="hidden items-center gap-2 overflow-hidden lg:flex">
                  <GroupIcon group={r.group} className="size-4 shrink-0 text-ash transition-colors duration-ui group-hover:text-emerald" />
                  <Cell value={r.groupLabel} width={6} offset={i + 4} size="sm" />
                </span>
                <span className="hidden overflow-hidden lg:block">
                  <Cell value={r.region ? regionCode[r.region] ?? r.region : undefined} width={3} offset={i + 6} size="sm" />
                </span>
                <span className="hidden lg:block">
                  <SplitFlap text={r.status} live={r.ongoing} size="sm" offset={i + 10} />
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
