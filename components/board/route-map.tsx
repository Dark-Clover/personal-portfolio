"use client"

import { memo, type CSSProperties } from "react"
import { useInView } from "react-intersection-observer"
import Flag from "../flag"
import { WORLD_DOTS, WORLD_H, WORLD_PINS, WORLD_W } from "@/data/world-dots"
import { cn } from "@/lib/utils"

/** Home base: every route departs from Islamabad. */
const HOME = WORLD_PINS.Islamabad
const HOME_REGION = "Pakistan"
/** Where a label sits relative to its pin, so close neighbours (UK/Ireland, UAE/ISB) never overlap. Default: above. */
const LABEL_PLACE: Record<string, string> = {
  [HOME_REGION]: "translate-x-[12%] translate-y-[45%]",
  UK: "-translate-x-1/2 translate-y-[45%]",
  UAE: "-translate-x-1/2 translate-y-[45%]",
  Bahrain: "-translate-x-[108%] -translate-y-1/2",
}
const ABOVE = "-translate-x-1/2 -translate-y-[135%]"

// viewBox padding so pins at the map edge (New Zealand) and their labels fit.
const PAD = 3
const VB = { x: -PAD, y: -PAD, w: WORLD_W + PAD * 2 + 2, h: WORLD_H + PAD * 2 }
const pct = (v: number, start: number, size: number) => `${((v - start) / size) * 100}%`

/** A flight arc: quadratic curve bowed "upward" (north), more for longer hauls. */
function arc(to: { x: number; y: number }) {
  const mx = (HOME.x + to.x) / 2
  const my = (HOME.y + to.y) / 2
  const dist = Math.hypot(to.x - HOME.x, to.y - HOME.y)
  return `M${HOME.x} ${HOME.y} Q${mx} ${my - dist * 0.42} ${to.x} ${to.y}`
}

type Props = {
  /** [region, count] sorted by count. */
  countries: [string, number][]
  /** Region lit up by a hovered board row or legend item. */
  active?: string | null
  onActive?: (region: string | null) => void
  className?: string
}

/**
 * Route map: a dotted world with flight paths from Islamabad to every country
 * with client work. Comets travel the routes only while the map is on screen;
 * reduced motion keeps the static routes.
 */
function RouteMap({ countries, active, onActive, className }: Props) {
  const { ref, inView } = useInView({ rootMargin: "120px 0px" })
  const routes = countries.filter(([r]) => r !== HOME_REGION && WORLD_PINS[r])
  const home = countries.find(([r]) => r === HOME_REGION)

  return (
    <div
      ref={ref}
      data-run={inView || undefined}
      className={cn("route-map relative w-full", className)}
      style={{ aspectRatio: `${VB.w} / ${VB.h}` }}
    >
      <svg viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`} className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
        <defs>
          <radialGradient id="rm-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="hsl(var(--c-emerald))" stopOpacity="0.35" />
            <stop offset="100%" stopColor="hsl(var(--c-emerald))" stopOpacity="0" />
          </radialGradient>
        </defs>

        <path d={WORLD_DOTS} className="route-dots" strokeWidth={0.62} strokeLinecap="round" fill="none" />

        <circle cx={HOME.x} cy={HOME.y} r={9} fill="url(#rm-glow)" />

        {routes.map(([region], i) => {
          const d = arc(WORLD_PINS[region])
          const on = active === region
          return (
            <g key={region} className="route" data-on={on || undefined} data-dim={(active && !on) || undefined}>
              <path d={d} pathLength={1} className="route-base" fill="none" />
              <path
                d={d}
                pathLength={1}
                className="route-comet"
                fill="none"
                style={{ "--delay": `${i * -0.85}s` } as CSSProperties}
              />
              <circle cx={WORLD_PINS[region].x} cy={WORLD_PINS[region].y} r={0.6} className="route-pin" />
              <circle cx={WORLD_PINS[region].x} cy={WORLD_PINS[region].y} r={0.6} className="route-ping" style={{ "--delay": `${i * 0.4}s` } as CSSProperties} />
            </g>
          )
        })}

        {/* Home: Islamabad */}
        <circle cx={HOME.x} cy={HOME.y} r={0.8} className="route-home" />
        <circle cx={HOME.x} cy={HOME.y} r={0.8} className="route-ping route-ping-home" />
        <circle cx={HOME.x} cy={HOME.y} r={0.8} className="route-ping route-ping-home" style={{ "--delay": "1.2s" } as CSSProperties} />
      </svg>

      {/* Labels as HTML so flags stay crisp and are reachable by pointer */}
      {[...routes, ...(home ? [home] : [])].map(([region, n]) => {
        const p = region === HOME_REGION ? HOME : WORLD_PINS[region]
        const isHome = region === HOME_REGION
        return (
          <button
            key={region}
            type="button"
            onPointerEnter={() => onActive?.(region)}
            onPointerLeave={() => onActive?.(null)}
            onFocus={() => onActive?.(region)}
            onBlur={() => onActive?.(null)}
            aria-label={`${region}: ${n} project${n === 1 ? "" : "s"}${isHome ? ", home base Islamabad" : ""}`}
            className={cn(
              "route-label absolute hidden items-center gap-1.5 whitespace-nowrap rounded-full sm:flex border bg-ink/85 py-1 pl-1 pr-2 backdrop-blur-sm",
              "transition-[border-color,transform,opacity] duration-ui ease-out",
              active === region ? "border-emerald/70" : "border-rule",
              active && active !== region && "opacity-50",
              LABEL_PLACE[region] ?? ABOVE,
            )}
            style={{ left: pct(p.x, VB.x, VB.w), top: pct(p.y, VB.y, VB.h) }}
          >
            <Flag region={region} className="text-[0.95rem]" />
            <span className="font-mono text-[0.7rem] tabular text-bone">
              {isHome && <span className="text-emerald">ISB · </span>}×{n}
            </span>
          </button>
        )
      })}
    </div>
  )
}

export default memo(RouteMap)
