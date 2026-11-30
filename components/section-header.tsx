"use client"

import { useRef, type ReactNode } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { cn } from "@/lib/utils"
import Reveal from "./motion/reveal"

/**
 * Section opener: index + rule + label, a large headline, optional side copy,
 * and a giant outlined ghost word drifting behind (scroll parallax).
 * The label is the section's real name and is what the heading is labelled by.
 */
export default function SectionHeader({
  id,
  index,
  label,
  title,
  aside,
  ghost,
  className,
}: {
  id: string
  index: string
  label: string
  title: ReactNode
  aside?: ReactNode
  ghost?: string
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const ghostX = useTransform(scrollYProgress, [0, 1], ["6%", "-10%"])

  return (
    <div ref={ref} className={cn("relative", className)}>
      {ghost && (
        <motion.span
          aria-hidden="true"
          style={reduce ? undefined : { x: ghostX }}
          className="ghost-word pointer-events-none absolute -top-[0.35em] left-[-0.04em] -z-10 select-none whitespace-nowrap font-display text-[clamp(6rem,19vw,17rem)] font-bold leading-none tracking-[-0.05em]"
        >
          {ghost}
        </motion.span>
      )}

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <Reveal>
          <p className="flex items-center gap-4 font-mono text-xs font-medium uppercase tracking-[0.2em] text-ash">
            <span className="tabular text-emerald">{index}</span>
            <span aria-hidden="true" className="h-px w-10 bg-rule" />
            <span id={`${id}-label`}>{label}</span>
          </p>
          <h2
            id={id}
            aria-describedby={`${id}-label`}
            className="mt-5 max-w-[16ch] font-display text-[clamp(2.5rem,6vw,5.25rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-bone"
          >
            {title}
          </h2>
        </Reveal>
        {aside && (
          <Reveal delay={120} className="max-w-sm text-ash lg:pb-2">
            {aside}
          </Reveal>
        )}
      </div>
    </div>
  )
}
