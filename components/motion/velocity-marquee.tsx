"use client"

import { useRef } from "react"
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from "framer-motion"
import TechIcon from "../tech-icon"

/**
 * A row that drifts on its own and speeds up (or reverses) with scroll
 * velocity. Same idea as React Bits' ScrollVelocity, written for this
 * project's Motion version. Static under reduced motion.
 */
function Row({ items, baseVelocity }: { items: string[]; baseVelocity: number }) {
  const reduce = useReducedMotion()
  const box = useRef<HTMLDivElement>(null)
  // Only drift while on screen; off screen the loop does no work.
  const inView = useInView(box, { margin: "100px 0px" })
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useVelocity(scrollY)
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 })
  const factor = useTransform(smooth, [0, 1000], [0, 4], { clamp: false })
  const direction = useRef(1)
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`)

  useAnimationFrame((_, delta) => {
    if (reduce || !inView) return
    let move = direction.current * baseVelocity * (delta / 1000)
    const f = factor.get()
    if (f < 0) direction.current = -1
    else if (f > 0) direction.current = 1
    move += direction.current * move * f
    baseX.set(baseX.get() + move)
  })

  const content = (
    <span className="flex shrink-0 items-center">
      {items.map((t, i) => (
        <span key={t} className="group flex items-center">
          <TechIcon name={t} className="ml-6 size-[clamp(1.75rem,4.5vw,4rem)] text-bone/50 md:ml-10" />
          <span className={`px-5 font-display text-[clamp(2.5rem,7vw,6rem)] font-semibold tracking-[-0.04em] md:px-10 ${i % 2 ? "text-outline" : "text-bone/90"}`}>
            {t}
          </span>
          <span aria-hidden="true" className="size-3 shrink-0 rounded-[1px] bg-rule md:size-4" />
        </span>
      ))}
    </span>
  )

  return (
    <div ref={box} className="overflow-hidden">
      <motion.div className="marquee-track" style={{ x }}>
        {content}
        {content}
      </motion.div>
    </div>
  )
}

export default function VelocityMarquee({ rows }: { rows: string[][] }) {
  return (
    <div aria-hidden="true" className="space-y-2 py-6 md:py-10">
      {rows.map((items, i) => (
        <Row key={i} items={items} baseVelocity={i % 2 === 0 ? -2.2 : 2.2} />
      ))}
    </div>
  )
}
