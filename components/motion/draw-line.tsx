"use client"

import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion"

/**
 * A 1px emerald rule that draws down the left edge of its (relative) parent
 * as the parent scrolls through the viewport. Decorative.
 */
export default function DrawLine({ className = "absolute -left-4 top-0 hidden h-full w-px bg-rule md:-left-6 md:block" }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.6"] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })

  return (
    <span ref={ref} aria-hidden="true" className={`pointer-events-none ${className}`}>
      <motion.span style={reduce ? undefined : { scaleY }} className="absolute inset-0 origin-top bg-emerald" />
    </span>
  )
}
