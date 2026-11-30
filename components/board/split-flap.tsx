"use client"

import { memo, useEffect, type CSSProperties, type ElementType } from "react"
import { useInView } from "react-intersection-observer"
import { useReducedMotion } from "framer-motion"
import { cn } from "@/lib/utils"
import { clatter } from "@/lib/flap-sound"

type SplitFlapProps = {
  /** Text shown on the tiles. Rendered uppercase. */
  text: string
  /** Live state (e.g. DONE): tiles print in emerald. */
  live?: boolean
  /** Settle animation runs once when the row first scrolls into view. */
  animate?: boolean
  /** Extra delay (in tile steps) so rows on one board cascade. */
  offset?: number
  /** Tile size; font-size drives width and height via em units. */
  size?: "xs" | "sm" | "md" | "lg" | "inherit"
  as?: ElementType
  className?: string
}

const sizeClass = {
  inherit: "",
  xs: "text-[0.75rem]",
  sm: "text-[0.8125rem]",
  md: "text-base md:text-lg",
  lg: "text-xl md:text-2xl",
} as const

/**
 * A row of split-flap tiles. Screen readers get the plain text once; the
 * tiles are decorative. Motion: each glyph settles once (snap, never loop),
 * and is static when the user prefers reduced motion.
 */
function SplitFlap({
  text,
  live = false,
  animate = true,
  offset = 0,
  size = "md",
  as: Tag = "span",
  className,
}: SplitFlapProps) {
  const reduce = useReducedMotion()
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: "0px 0px -10% 0px" })
  const settle = animate && !reduce && inView
  const chars = Array.from(text.toUpperCase())

  // Optional sound: one burst when the tiles settle, or when the text changes after that (e.g. the clock).
  useEffect(() => {
    if (!inView || reduce) return
    const t = window.setTimeout(() => clatter(chars.filter((c) => c !== " ").length), offset * 45)
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, text])

  return (
    <Tag ref={ref} className={cn("flap-row", sizeClass[size], className)}>
      <span className="sr-only">{text}</span>
      {chars.map((ch, i) => (
        <span
          key={`${i}-${ch}`}
          aria-hidden="true"
          className="flap"
          data-live={live || undefined}
          data-settle={settle || undefined}
          style={{ "--i": i + offset } as CSSProperties}
        >
          {/* Visible by default (no-JS, crawlers); the settle plays over it on first view. */}
          <span className="flap-glyph">{ch === " " ? " " : ch}</span>
        </span>
      ))}
    </Tag>
  )
}

export default memo(SplitFlap)
