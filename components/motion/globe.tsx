"use client"

import { useEffect, useRef } from "react"
import createGlobe, { type Arc, type Globe as CobeGlobe } from "cobe"
import { useReducedMotion } from "framer-motion"

type LatLng = [number, number]

/** Islamabad: every flight departs from here. */
export const HOME: LatLng = [33.69, 73.06]

/** One city per client country (same places as the flat route map). */
export const CITIES: Record<string, LatLng> = {
  Pakistan: [31.52, 74.36],
  UAE: [25.2, 55.27],
  Bahrain: [26.23, 50.59],
  US: [40.71, -74.0],
  UK: [51.5, -0.12],
  Ireland: [53.35, -6.26],
  "New Zealand": [-36.85, 174.76],
}

// Theme colours as 0..1 RGB (cobe takes linear floats, not CSS).
const EMERALD: [number, number, number] = [0.063, 0.725, 0.506]
const BONE: [number, number, number] = [0.91, 0.9, 0.87]
const FLAP: [number, number, number] = [0.22, 0.25, 0.23]

/** Start just west of Islamabad so it turns into view (cobe's own location-to-angle formula). */
const START_PHI = Math.PI - ((HOME[1] * Math.PI) / 180 - Math.PI / 2) - 0.5
const THETA = 0.28

/**
 * A dotted WebGL globe with flights from Islamabad to every client country.
 * Each route draws a short comet that travels along its arc; the globe turns
 * slowly and can be dragged. It only renders while on screen. Under reduced
 * motion it holds still, routes fully drawn, and stays draggable.
 */
export default function Globe({ regions, className }: { regions: [string, number][]; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion()
  const drag = useRef<{ x: number; phi: number } | null>(null)
  const phi = useRef(START_PHI)
  const spin = useRef(0) // momentum after a drag

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const routes = regions.filter(([r]) => r !== "Pakistan" && CITIES[r])
    const max = Math.max(...regions.map(([, n]) => n))
    const markers = [
      { location: HOME, size: 0.07, color: EMERALD },
      ...regions.filter(([r]) => CITIES[r]).map(([r, n]) => ({ location: CITIES[r], size: 0.03 + (n / max) * 0.04 })),
    ]
    // Static routes under the moving comets.
    const base: Arc[] = routes.map(([r]) => ({ from: HOME, to: CITIES[r], color: [0.2, 0.36, 0.3] }))

    let width = 0
    let globe: CobeGlobe | null = null
    let raf = 0
    let visible = false
    let t = 0
    let last = performance.now()

    const build = () => {
      width = canvas.offsetWidth
      if (!width) return
      globe?.destroy()
      // Phones and low-power machines: fewer dots and a lower render scale (not visible at that size).
      const nav = navigator as Navigator & { deviceMemory?: number }
      const low = width < 480 || (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4
      const dpr = Math.min(window.devicePixelRatio || 1, low ? 1.5 : 2)
      globe = createGlobe(canvas, {
        devicePixelRatio: dpr,
        width: width * dpr,
        height: width * dpr,
        phi: phi.current,
        theta: THETA,
        dark: 1,
        diffuse: 1.6,
        mapSamples: low ? 8000 : 14000,
        mapBrightness: 9,
        mapBaseBrightness: 0.02,
        baseColor: FLAP,
        markerColor: BONE,
        glowColor: [0.06, 0.2, 0.15],
        markers,
        arcs: base,
        arcColor: EMERALD,
        arcWidth: 0.6,
        arcHeight: 0.3,
        markerElevation: 0.01,
      })
      frame(performance.now())
    }

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (!globe) return
      if (!drag.current) {
        if (!reduce) phi.current += dt * 0.12
        phi.current += spin.current
        spin.current *= 0.92
      }
      t += dt
      // Each route gets a comet: a short lit segment sliding from Islamabad to the client, staggered.
      const comets: Arc[] = reduce
        ? routes.map(([r]) => ({ from: HOME, to: CITIES[r], color: EMERALD }))
        : routes.map(([r], i) => {
            const p = ((t * 0.32 + i * 0.37) % 1.3) - 0.15
            return { from: HOME, to: CITIES[r], color: EMERALD, progress: [Math.max(0, p), Math.min(1, p + 0.18)] as [number, number] }
          })
      globe.update({ phi: phi.current, arcs: [...base, ...comets] })
      if (visible && !reduce) raf = requestAnimationFrame(frame)
    }

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible) {
        last = performance.now()
        raf = requestAnimationFrame(frame)
      }
    })
    const ro = new ResizeObserver(() => {
      if (canvas.offsetWidth !== width) build()
    })

    build()
    io.observe(canvas)
    ro.observe(canvas)
    canvas.style.opacity = "1"

    // Drag to spin (pointer events: mouse, pen and touch alike).
    let prevX = 0
    const down = (e: PointerEvent) => {
      drag.current = { x: e.clientX, phi: phi.current }
      prevX = e.clientX
      spin.current = 0
      canvas.setPointerCapture(e.pointerId)
      canvas.style.cursor = "grabbing"
    }
    const move = (e: PointerEvent) => {
      if (!drag.current) return
      const dx = e.clientX - drag.current.x
      phi.current = drag.current.phi + dx / 180
      spin.current = (e.clientX - prevX) / 900
      prevX = e.clientX
      if (!visible || reduce) frame(performance.now())
    }
    const up = () => {
      drag.current = null
      canvas.style.cursor = ""
    }
    canvas.addEventListener("pointerdown", down)
    canvas.addEventListener("pointermove", move)
    canvas.addEventListener("pointerup", up)
    canvas.addEventListener("pointercancel", up)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      canvas.removeEventListener("pointerdown", down)
      canvas.removeEventListener("pointermove", move)
      canvas.removeEventListener("pointerup", up)
      canvas.removeEventListener("pointercancel", up)
      globe?.destroy()
    }
  }, [regions, reduce])

  return (
    <div className={className}>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="aspect-square size-full cursor-grab touch-pan-y opacity-0 transition-opacity duration-1000 ease-out [contain:layout_paint_size]"
      />
    </div>
  )
}
