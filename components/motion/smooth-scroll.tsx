"use client"

import { useEffect, useState, type ReactNode } from "react"
import { ReactLenis } from "lenis/react"
import "lenis/dist/lenis.css"

/**
 * Lenis smooth scrolling for the whole page. Switched off when the visitor
 * prefers reduced motion. Anchor links glide to their section, offset for the
 * fixed header.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  const [reduce, setReduce] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduce(mq.matches || document.documentElement.classList.contains("reduced-motion"))
    update()
    mq.addEventListener("change", update)
    const obs = new MutationObserver(update)
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    return () => {
      mq.removeEventListener("change", update)
      obs.disconnect()
    }
  }, [])

  if (reduce) return <>{children}</>

  return (
    <ReactLenis root options={{ lerp: 0.1, smoothWheel: true, anchors: { offset: -72 } }}>
      {children}
    </ReactLenis>
  )
}
