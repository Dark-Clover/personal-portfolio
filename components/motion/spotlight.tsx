"use client"

import { useEffect } from "react"

/**
 * Cursor spotlight for every `.spotlight` surface (React Bits' Spotlight Card idea).
 * One delegated listener for the whole page: the card under the pointer gets its
 * local --spot-x/--spot-y, and CSS draws a soft emerald light there (see globals.css).
 * Fine pointers only; touch never sees it.
 */
export default function Spotlight() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return
    let raf = 0
    let last: PointerEvent | null = null
    const paint = () => {
      raf = 0
      const e = last
      if (!e) return
      const el = (e.target as Element | null)?.closest?.<HTMLElement>(".spotlight")
      if (!el) return
      const r = el.getBoundingClientRect()
      el.style.setProperty("--spot-x", `${e.clientX - r.left}px`)
      el.style.setProperty("--spot-y", `${e.clientY - r.top}px`)
    }
    const onMove = (e: PointerEvent) => {
      last = e
      if (!raf) raf = requestAnimationFrame(paint)
    }
    document.addEventListener("pointermove", onMove, { passive: true })
    return () => {
      document.removeEventListener("pointermove", onMove)
      cancelAnimationFrame(raf)
    }
  }, [])
  return null
}
