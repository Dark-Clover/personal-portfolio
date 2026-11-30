"use client"

import { useEffect, useRef, type ElementType, type ReactNode } from "react"
import { cn } from "@/lib/utils"

/**
 * Scroll-in reveal. Content is visible by default (no JS, crawlers); the
 * hidden start state only applies under html.js, and the element gets
 * data-in once it enters the viewport. Variants: "up" (fade + rise),
 * "clip" (wipe up from the bottom edge, for images).
 */
export default function Reveal({
  children,
  as: Tag = "div",
  variant = "up",
  delay = 0,
  className,
}: {
  children: ReactNode
  as?: ElementType
  variant?: "up" | "clip"
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.dataset.in = "true"
          io.disconnect()
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag ref={ref} data-reveal={variant} style={delay ? { transitionDelay: `${delay}ms` } : undefined} className={cn(className)}>
      {children}
    </Tag>
  )
}
