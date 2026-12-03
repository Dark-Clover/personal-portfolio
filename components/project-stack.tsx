"use client"

import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion"
import { ArrowUpRight, Check } from "lucide-react"
import { projectGroups, type Project } from "@/data/projects"
import GroupIcon from "./group-icon"
import Flag from "./flag"
import { useMediaQuery } from "@/hooks/use-media-query"
import { cn } from "@/lib/utils"
import SplitFlap from "./board/split-flap"
import TechIcon, { isTech } from "./tech-icon"
import TiltCard from "./motion/tilt-card"
import ScrollShot from "./scroll-shot"
import Magnetic from "./motion/magnetic"
import Reveal from "./motion/reveal"

const host = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "")
  } catch {
    return ""
  }
}

/** "CladCreative - Media & Marketing Agency" -> ["CladCreative", "Media & Marketing Agency"] */
function splitTitle(title: string): [string, string | undefined] {
  const i = title.indexOf(" - ")
  return i > 0 ? [title.slice(0, i), title.slice(i + 3)] : [title, undefined]
}

/** Cards deeper than this under the pile are hidden (fully covered anyway). */
const BURIED = 3

function Card({
  project,
  index,
  total,
  progress,
  stack,
}: {
  project: Project
  index: number
  total: number
  progress: MotionValue<number>
  stack: boolean
}) {
  // How many cards have slid over this one (0..BURIED), from the stack's scroll progress.
  const covered = (p: number) => Math.min(BURIED, Math.max(0, p * total - index - 1))
  // Earlier cards sink back slightly as later ones slide over them (capped, so it never collapses).
  const scale = useTransform(progress, (p) => 1 - covered(p) * 0.025)
  const dim = useTransform(progress, (p) => Math.min(0.55, covered(p) * 0.55))
  // A card buried under several others can't be seen: take it out of rendering so the
  // pile doesn't get heavier to draw the further down you scroll.
  const visibility = useTransform(progress, (p) => (covered(p) >= BURIED ? "hidden" : "visible"))

  const flip = index % 2 === 1
  const [name, tagline] = splitTitle(project.title)
  const tech = project.tags.filter(isTech)
  const features = project.tags.filter((t) => !isTech(t))
  const live = project.demo && project.demo !== "#" && !project.hideButtons
  const groupLabel = projectGroups.find((g) => g.id === project.group)?.label
  const kindLabel = project.category === "professional" ? project.board?.kind : project.category === "academic" ? "Academic" : "Personal"
  const context = [kindLabel, project.institution, project.category === "academic" ? project.date : undefined].filter(Boolean).join("  ·  ")

  return (
    <motion.article
      id={`project-${project.id}`}
      aria-labelledby={`card-${project.id}-title`}
      style={stack ? { scale, visibility, top: `calc(var(--header-h) + 1rem + ${Math.min(index, 8) * 0.9}rem)` } : undefined}
      className={cn("group origin-top scroll-mt-[calc(var(--header-h)+1.5rem)]", stack && "sticky")}
    >
      <Reveal>
        <div className="spotlight relative overflow-hidden rounded-[1.75rem] border border-rule bg-[hsl(140_5%_7%)] shadow-[0_-30px_60px_-30px_rgb(0_0_0/0.9)]">
          <span aria-hidden="true" className={cn("card-glow -top-48", flip ? "-left-40" : "-right-40")} />
          {/* Cards underneath darken as the stack grows */}
          {stack && <motion.div aria-hidden="true" style={{ opacity: dim }} className="pointer-events-none absolute inset-0 z-20 bg-ink" />}

          <div className="relative grid grid-cols-[minmax(0,1fr)] gap-8 p-5 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-10">
            {/* Visual: tilting browser frame */}
            <div className={cn("lg:col-span-7", flip && "lg:order-2")}>
              <TiltCard max={6} className="rounded-2xl">
                <div className="overflow-hidden rounded-2xl border border-rule bg-flap shadow-[0_40px_80px_-40px_rgb(0_0_0/0.8)] [transform:translateZ(30px)]">
                  <div className="flex items-center gap-3 border-b border-rule px-4 py-2.5">
                    <span aria-hidden="true" className="flex gap-1.5">
                      <span className="size-2 rounded-full bg-rule" />
                      <span className="size-2 rounded-full bg-rule" />
                      <span className="size-2 rounded-full bg-rule" />
                    </span>
                    <span className="flex-1 truncate text-center font-mono text-xs text-ash">{host(project.demo) || name}</span>
                    <span className="w-10" aria-hidden="true" />
                  </div>
                  <div className="scroll-frame hover-frame relative aspect-[16/10] overflow-hidden">
                    <ScrollShot image={project.image} alt={`Screenshot of ${project.title}`} priority={index < 1} />
                  </div>
                </div>
              </TiltCard>
            </div>

            {/* Details */}
            <div className={cn("lg:col-span-5", flip && "lg:order-1")}>
              <div className="flex items-center gap-3">
                <SplitFlap text={String(index + 1).padStart(2, "0")} size="sm" />
                <span className="font-mono text-xs tabular text-ash">/ {String(total).padStart(2, "0")}</span>
                <span className="ml-auto">
                  <SplitFlap text={project.category === "professional" || live ? "Live" : "Done"} live={project.category === "professional"} size="xs" />
                </span>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                {groupLabel && (
                  <p className="inline-flex items-center gap-1.5 rounded-full border border-emerald/40 bg-emerald/10 py-1 pl-2.5 pr-3 text-xs font-medium text-emerald">
                    <GroupIcon group={project.group} className="size-3.5" />
                    {groupLabel}
                  </p>
                )}
                {project.board?.region && (
                  <p className="inline-flex items-center gap-2 rounded-full border border-rule bg-ink/60 py-1 pl-1.5 pr-3 text-xs font-medium text-bone/90">
                    <Flag region={project.board.region} className="text-[1.15rem]" />
                    {project.board.region}
                  </p>
                )}
              </div>
              {context && <p className="board-label mt-3">{context}</p>}

              <h3
                id={`card-${project.id}-title`}
                className="mt-3 font-display text-[clamp(2rem,3.6vw,3.5rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-bone"
              >
                {name}
              </h3>
              {tagline && <p className="mt-2 font-display text-lg font-medium tracking-[-0.02em] text-bone/70">{tagline}</p>}

              <p className="mt-5 leading-relaxed text-bone/80">{project.description}</p>

              {features.length > 0 && (
                <ul aria-label="Highlights" className="mt-6 grid gap-x-5 gap-y-2 text-sm text-bone/85 sm:grid-cols-2">
                  {features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-ash" strokeWidth={2.25} />
                      {f}
                    </li>
                  ))}
                </ul>
              )}

              {tech.length > 0 && (
                <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-2">
                  {tech.map((t) => (
                    <li
                      key={t}
                      className="group flex items-center gap-1.5 rounded-full border border-rule bg-ink/60 py-1.5 pl-2.5 pr-3 text-xs font-medium text-bone/85 transition-colors duration-ui hover:border-ash/50"
                    >
                      <TechIcon name={t} className="size-3.5" />
                      {t}
                    </li>
                  ))}
                </ul>
              )}

              {live && (
                <div className="mt-8">
                  <Magnetic>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pressable group inline-flex h-12 items-center gap-3 rounded-full border border-rule pl-5 pr-2 text-sm font-semibold text-bone hover:border-emerald hover:bg-emerald hover:text-primary-foreground"
                    >
                      View Live
                      <span className="grid size-8 place-items-center rounded-full bg-flap text-bone transition-transform duration-500 ease-out group-hover:rotate-45 group-hover:bg-ink">
                        <ArrowUpRight aria-hidden="true" className="size-4" />
                      </span>
                      <span className="sr-only">: {project.title} (opens in a new tab)</span>
                    </a>
                  </Magnetic>
                </div>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </motion.article>
  )
}

/**
 * Client work as a stack of cards. On large screens the cards are sticky and
 * pile up as you scroll, earlier ones sinking back and darkening. Elsewhere
 * (and under reduced motion) they are a plain list.
 */
export default function ProjectStack({ items }: { items: Project[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const stack = useMediaQuery("(min-width: 1024px) and (min-height: 600px)") && !reduce
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] })

  return (
    <div ref={ref} className="space-y-8 lg:space-y-14">
      {items.map((p, i) => (
        <Card key={p.id} project={p} index={i} total={items.length} progress={scrollYProgress} stack={stack} />
      ))}
    </div>
  )
}
