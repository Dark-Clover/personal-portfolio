"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

const GAP = 26
const RADIUS = 150 // px of influence around the pointer

/**
 * A field of dots behind the departures board, like the pixel panel of an airport
 * display (React Bits' Dot Grid idea). Dots near the pointer light emerald and lean
 * away from it, then ease back. Canvas, drawn only while the pointer is over it or
 * dots are still settling. Touch devices and reduced motion get nothing.
 */
export default function DotGrid({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  // Only mouse/trackpad devices get the grid at all: on touch it would be a still pattern nobody can play with.
  const [on, setOn] = useState(false)
  useEffect(() => {
    setOn(window.matchMedia("(hover: hover) and (pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  }, [])

  useEffect(() => {
    if (!on) return
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return

    let w = 0
    let h = 0
    let dots: { x: number; y: number; ox: number; oy: number; glow: number }[] = []
    const pointer = { x: -9999, y: -9999, inside: false }
    let raf = 0

    const css = getComputedStyle(document.documentElement)
    const rule = `hsl(${css.getPropertyValue("--c-rule").trim()})`
    const emerald = css.getPropertyValue("--c-emerald").trim()

    const layout = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.offsetWidth
      h = canvas.offsetHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      dots = []
      const offX = (w % GAP) / 2
      const offY = (h % GAP) / 2
      for (let y = offY; y <= h; y += GAP) for (let x = offX; x <= w; x += GAP) dots.push({ x, y, ox: 0, oy: 0, glow: 0 })
      draw()
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      let busy = false
      for (const d of dots) {
        const dx = d.x - pointer.x
        const dy = d.y - pointer.y
        const dist = Math.hypot(dx, dy)
        const f = pointer.inside ? Math.max(0, 1 - dist / RADIUS) : 0
        // Lean away from the pointer, eased; glow follows the same falloff.
        const tx = dist ? (dx / dist) * f * 7 : 0
        const ty = dist ? (dy / dist) * f * 7 : 0
        d.ox += (tx - d.ox) * 0.16
        d.oy += (ty - d.oy) * 0.16
        d.glow += (f - d.glow) * 0.16
        if (Math.abs(tx - d.ox) > 0.05 || Math.abs(f - d.glow) > 0.01) busy = true
        ctx.beginPath()
        ctx.arc(d.x + d.ox, d.y + d.oy, 1.1 + d.glow * 1.1, 0, Math.PI * 2)
        ctx.fillStyle = d.glow > 0.02 ? `hsl(${emerald} / ${0.25 + d.glow * 0.75})` : rule
        ctx.fill()
      }
      raf = busy || pointer.inside ? requestAnimationFrame(draw) : 0
    }

    const ro = new ResizeObserver(layout)
    ro.observe(canvas)

    // The canvas sits under the content, so listen on its section and map into canvas space.
    const host = canvas.parentElement!
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      pointer.x = e.clientX - r.left
      pointer.y = e.clientY - r.top
      pointer.inside = true
      if (!raf) raf = requestAnimationFrame(draw)
    }
    const onLeave = () => {
      pointer.inside = false
      if (!raf) raf = requestAnimationFrame(draw)
    }
    host.addEventListener("pointermove", onMove, { passive: true })
    host.addEventListener("pointerleave", onLeave)
    return () => {
      ro.disconnect()
      cancelAnimationFrame(raf)
      host.removeEventListener("pointermove", onMove)
      host.removeEventListener("pointerleave", onLeave)
    }
  }, [on])

  if (!on) return null
  return <canvas ref={ref} aria-hidden="true" className={cn("pointer-events-none absolute inset-0 size-full", className)} />
}
