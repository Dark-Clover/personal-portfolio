"use client"

import { useEffect, useState } from "react"
import dynamic from "next/dynamic"

const ScrollStage = dynamic(() => import("./scroll-stage"), { ssr: false })

/** Loads the scroll-linked 3D layer only on desktop pointers with WebGL and motion allowed. */
export default function ScrollStageGate() {
  const [on, setOn] = useState(false)

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px) and (pointer: fine)")
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)")
    const webgl = (() => {
      try {
        const c = document.createElement("canvas")
        return !!(c.getContext("webgl2") || c.getContext("webgl"))
      } catch {
        return false
      }
    })()
    const update = () =>
      setOn(wide.matches && !reduce.matches && webgl && !document.documentElement.classList.contains("reduced-motion"))
    update()
    wide.addEventListener("change", update)
    reduce.addEventListener("change", update)
    const obs = new MutationObserver(update)
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    return () => {
      wide.removeEventListener("change", update)
      reduce.removeEventListener("change", update)
      obs.disconnect()
    }
  }, [])

  return on ? <ScrollStage /> : null
}
