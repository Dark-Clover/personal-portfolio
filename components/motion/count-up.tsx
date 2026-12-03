"use client"

import { useEffect, useRef } from "react"
import { animate, useInView, useReducedMotion } from "framer-motion"

/**
 * A number that counts up from zero once, the first time it scrolls into view
 * (React Bits' Count Up, written for this project's Motion version). The final
 * value is in the server HTML, so crawlers and no-JS visitors read the real number;
 * reduced motion leaves it there.
 */
export default function CountUp({ to, suffix = "", duration = 1.6, className }: { to: number; suffix?: string; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" })
  const reduce = useReducedMotion()
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el || reduce || !inView || started.current) return
    started.current = true
    const controls = animate(0, to, {
      duration,
      ease: [0.23, 1, 0.32, 1],
      onUpdate: (v) => (el.textContent = `${Math.round(v)}${suffix}`),
    })
    return () => controls.stop()
  }, [inView, reduce, to, suffix, duration])

  return (
    <span ref={ref} className={className}>
      {to}
      {suffix}
    </span>
  )
}
