"use client"

import { useEffect, useRef, useState } from "react"

/**
 * A small ring that trails the pointer and grows over interactive elements.
 * Desktop mouse only; never shown on touch or with reduced motion. The native
 * cursor stays visible, so nothing about pointing gets harder.
 */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    setEnabled(fine && !reduce)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const el = ring.current!
    let x = -100,
      y = -100,
      tx = -100,
      ty = -100,
      raf = 0
    const onMove = (e: PointerEvent) => {
      tx = e.clientX
      ty = e.clientY
      const target = e.target as Element | null
      const hot = !!target?.closest("a, button, [role='button'], input, select, textarea, label")
      el.dataset.hot = hot ? "true" : "false"
      el.dataset.visible = "true"
    }
    const onLeave = () => (el.dataset.visible = "false")
    const tick = () => {
      x += (tx - x) * 0.2
      y += (ty - y) * 0.2
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      raf = requestAnimationFrame(tick)
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    document.addEventListener("pointerleave", onLeave)
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("pointermove", onMove)
      document.removeEventListener("pointerleave", onLeave)
    }
  }, [enabled])

  if (!enabled) return null
  return <div ref={ring} aria-hidden="true" className="cursor-ring" data-visible="false" data-hot="false" />
}
