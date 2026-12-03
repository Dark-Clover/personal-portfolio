"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import dynamic from "next/dynamic"
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion"
import { ArrowDown, ArrowUpRight, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import Magnetic from "./motion/magnetic"
import ResumeDownloadButton from "./resume-download-button"
import { cn } from "@/lib/utils"
import SplitFlap from "./board/split-flap"
import CountUp from "./motion/count-up"
import { isTech } from "./tech-icon"
import { projects } from "@/data/projects"

const FlapWall = dynamic(() => import("./three/flap-wall"), { ssr: false })

const services = ["Web Development", "Database Management", "Mobile Apps", "UI/UX Design"]

// Real numbers from the project list, so they stay true as work is added.
const client = projects.filter((p) => p.category === "professional" && p.board)
const heroStats = [
  { value: client.length, label: "Live client projects" },
  { value: new Set(client.map((p) => p.board?.region).filter(Boolean)).size, label: "Countries" },
  { value: new Set(projects.flatMap((p) => p.tags.filter(isTech))).size, label: "Technologies" },
]

function canUseWebGL() {
  try {
    const c = document.createElement("canvas")
    return !!(c.getContext("webgl2") || c.getContext("webgl"))
  } catch {
    return false
  }
}

/**
 * First viewport. A live WebGL split-flap wall spells the name, ripples under
 * the pointer and tips back into depth as you scroll. The HTML heading is the
 * source of truth (server-rendered, read by screen readers); it stays visible
 * whenever the wall is unavailable (no WebGL, reduced motion, before load).
 */
export default function Hero() {
  const section = useRef<HTMLElement>(null)
  const progress = useRef(0)
  const reduce = useReducedMotion()
  const [wall, setWall] = useState<{ on: boolean; phone: boolean }>({ on: false, phone: false })
  const [wallReady, setWallReady] = useState(false)
  // Server and first paint assume the wall (most devices); only devices that cannot run it switch to static flaps.
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    if (reduce || document.documentElement.classList.contains("reduced-motion") || !canUseWebGL()) {
      setFallback(true)
      return
    }
    setWall({ on: true, phone: window.innerWidth < 768 })
  }, [reduce])

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] })
  useEffect(() => scrollYProgress.on("change", (v) => (progress.current = v)), [scrollYProgress])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -120])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  const onReady = useCallback(() => setWallReady(true), [])
  const showWall = wall.on && wallReady

  return (
    <section
      id="home"
      ref={section}
      aria-labelledby="hero-name"
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-[var(--header-h)]"
    >
      {/* Stage: the wall on capable devices, the plain name otherwise */}
      <div className={cn("relative flex-1", !fallback ? "min-h-[46svh] md:min-h-[56svh]" : "min-h-0")}>
        {wall.on && (
          <div className={cn("absolute inset-0 transition-opacity duration-700", wallReady ? "opacity-100" : "opacity-0")}>
            <FlapWall phone={wall.phone} progress={progress} onReady={onReady} />
          </div>
        )}
        {/* Edge fade so the wall runs into the page rather than stopping at a box */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,hsl(var(--c-ink))_88%)]"
        />
        <div className={cn("page-frame pb-8", !fallback ? "absolute inset-x-0 bottom-0" : "relative pt-10 md:pt-16")}>
          {/* The h1 is the accessible name. Without the wall it is set on static flaps (still board, not a void). */}
          <h1 id="hero-name" className={cn("transition-opacity duration-500", showWall && "pointer-events-none opacity-0")}>
            {!fallback ? (
              <span className="display-xl block text-bone">Usman Arshad</span>
            ) : (
              <span className="block space-y-2 md:space-y-3">
                <SplitFlap text="Usman Arshad" size="inherit" animate={!reduce} className="text-[clamp(1.25rem,5.4vw,3rem)]" />
                <span className="block">
                  <SplitFlap text="Full-Stack Developer" live size="inherit" animate={!reduce} offset={12} className="text-[clamp(0.75rem,3vw,1.5rem)]" />
                </span>
              </span>
            )}
          </h1>
        </div>
      </div>

      <motion.div style={reduce ? undefined : { y: contentY, opacity: contentOpacity }} className="page-frame relative pb-10 md:pb-14">
        <div className="grid gap-8 border-t border-rule pt-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
          <div className="max-w-[40rem]">
            <p className={cn("font-display text-xl font-semibold tracking-[-0.02em] text-bone md:text-2xl", !fallback ? "sr-only" : "hidden")}>
              Full-Stack Developer
            </p>
            <p className="text-lg leading-relaxed text-ash">
              Hi, I&apos;m Usman - a full-stack developer specializing in web and mobile applications.
            </p>
            <ul aria-label="Services" className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
              {services.map((s) => (
                <li key={s} className="board-label text-bone/80">
                  {s}
                </li>
              ))}
            </ul>
            <dl className="mt-7 flex flex-wrap gap-x-10 gap-y-4">
              {heroStats.map((s, i) => (
                <div key={s.label} className="flex flex-col-reverse gap-1">
                  <dt className="board-label">{s.label}</dt>
                  <dd className="font-mono text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-none tabular tracking-[-0.03em] text-bone">
                    <CountUp to={s.value} duration={1.4 + i * 0.2} />
                    {i === 0 && <span aria-hidden="true" className="live-lamp ml-2 inline-block align-middle" />}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-wrap gap-3">
            <Magnetic>
              <Button asChild size="lg">
                <a href="#projects">
                  View My Work
                  <ArrowDown aria-hidden="true" />
                </a>
              </Button>
            </Magnetic>
            <Magnetic>
              <ResumeDownloadButton variant="outline" size="lg">
                <Download aria-hidden="true" />
                Download CV
              </ResumeDownloadButton>
            </Magnetic>
            <Magnetic>
              <Button asChild size="lg" variant="ghost">
                <a href="#contact">
                  Contact Me
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            </Magnetic>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
