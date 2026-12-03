"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion"
import { Plane } from "lucide-react"

/**
 * The resume's timeline rail as a flight path: an emerald line draws down the
 * rail as you scroll, with a small plane flying at its tip. Transform only
 * (scaleY for the line, y for the plane). Reduced motion: the full line, no plane.
 */
export default function FlightLine() {
  const ref = useRef<HTMLSpanElement>(null)
  const reduce = useReducedMotion()
  const [h, setH] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.6"] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })
  const y = useTransform(progress, (p) => p * h)
  const planeOpacity = useTransform(progress, [0, 0.02, 0.97, 1], [0, 1, 1, 0])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(() => setH(el.offsetHeight))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <span ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 block">
      <span className="absolute inset-0 block bg-rule" />
      <motion.span style={reduce ? undefined : { scaleY: progress }} className="absolute inset-0 block origin-top bg-emerald" />
      {!reduce && (
        <motion.span
          style={{ y, opacity: planeOpacity }}
          className="absolute left-1/2 top-0 -ml-[9px] -mt-[9px] grid size-[18px] place-items-center rounded-full bg-ink"
        >
          <Plane className="size-3.5 rotate-[135deg] fill-emerald text-emerald" strokeWidth={1.5} />
        </motion.span>
      )}
    </span>
  )
}
