"use client"

import { useEffect, useRef } from "react"
import SplitFlap from "./board/split-flap"
import { projects } from "@/data/projects"

const live = projects.filter((p) => p.category === "professional" && p.board).length

/**
 * "Now boarding": a split-flap board that greets a visitor once per browser session,
 * then wipes up off the page. Shown only when the inline script in app/layout.tsx
 * has put `boarding` on <html> (first visit this session, motion allowed), so it is
 * there from the first paint and never flashes in late. CSS alone runs the exit
 * (globals.css), so it leaves even if JS fails. Any click, key or scroll skips it.
 */
export default function BoardingIntro() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = document.documentElement
    const el = ref.current
    if (!el || !root.classList.contains("boarding")) return
    const finish = () => root.classList.remove("boarding")
    const skip = () => el.classList.add("is-skipping")
    const onEnd = (e: AnimationEvent) => e.target === el && finish()
    el.addEventListener("animationend", onEnd)
    window.addEventListener("keydown", skip, { once: true })
    window.addEventListener("wheel", skip, { once: true, passive: true })
    window.addEventListener("touchstart", skip, { once: true, passive: true })
    return () => {
      el.removeEventListener("animationend", onEnd)
      window.removeEventListener("keydown", skip)
      window.removeEventListener("wheel", skip)
      window.removeEventListener("touchstart", skip)
    }
  }, [])

  return (
    <div ref={ref} aria-hidden="true" className="boarding-intro" onClick={() => ref.current?.classList.add("is-skipping")}>
      <div className="page-frame w-full">
        <p className="board-label flex items-center gap-2.5 text-emerald">
          <span className="live-lamp" />
          Now boarding · Gate 01
        </p>
        <div className="mt-6 space-y-3 md:space-y-4">
          <div className="text-[clamp(1.4rem,6vw,4.25rem)]">
            <SplitFlap text="Usman Arshad" size="inherit" />
          </div>
          <div className="text-[clamp(0.8rem,3vw,1.9rem)]">
            <SplitFlap text="Full-Stack Developer" live size="inherit" offset={3} />
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-rule pt-5">
          <span className="board-label">Destination · Your next project</span>
          <span className="board-label">
            {live} flights departed · <span className="text-emerald">all live</span>
          </span>
          <span className="board-label ml-auto hidden text-ash/70 sm:inline">Click or press any key to skip</span>
        </div>
      </div>
    </div>
  )
}
