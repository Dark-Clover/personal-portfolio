"use client"

import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { projectGroups, type Project } from "@/data/projects"
import GroupIcon from "./group-icon"
import Flag from "./flag"
import HoverVideo, { hasVideo } from "./hover-video"
import Reveal from "./motion/reveal"

const nameOf = (title: string) => title.split(" - ")[0]
const groupLabel = (g: Project["group"]) => projectGroups.find((x) => x.id === g)?.label

/**
 * Every project at a glance, strongest first. A card plays its site recording on
 * hover; clicking it opens the full case study in its group's stack.
 */
export default function ProjectGrid({ items, onOpen }: { items: Project[]; onOpen: (p: Project) => void }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
      {items.map((p, i) => {
        const live = p.category === "professional" && p.demo && p.demo !== "#"
        const kind = p.category === "professional" ? p.board?.kind : p.institution ?? "University project"
        return (
          <Reveal as="li" key={p.id} delay={Math.min(i, 5) * 50}>
            <article className="spotlight hover-host group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-rule bg-[hsl(140_5%_7%)] transition-colors duration-ui hover:border-ash/40">
              <div className="scroll-frame hover-frame relative aspect-[16/10] overflow-hidden border-b border-rule bg-flap">
                <Image
                  src={p.image}
                  alt={`Screenshot of ${p.title}`}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-top transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
                />
                {hasVideo(p.image) && <HoverVideo image={p.image} />}
                <span className="absolute left-3 top-3 z-[2] font-mono text-[0.7rem] tabular text-bone/80">
                  <span className="rounded-full bg-ink/80 px-2 py-1 backdrop-blur-sm">{String(i + 1).padStart(2, "0")}</span>
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald/40 bg-emerald/10 py-0.5 pl-2 pr-2.5 text-[0.7rem] font-medium text-emerald">
                    <GroupIcon group={p.group} className="size-3" />
                    {groupLabel(p.group)}
                  </span>
                  {p.board?.region && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-rule bg-ink/60 py-0.5 pl-1 pr-2.5 text-[0.7rem] font-medium text-bone/85">
                      <Flag region={p.board.region} className="text-[0.95rem]" />
                      {p.board.region}
                    </span>
                  )}
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold leading-tight tracking-[-0.03em] text-bone">
                  {/* The whole card opens the case study; the live link sits above it. */}
                  <button type="button" onClick={() => onOpen(p)} className="text-left after:absolute after:inset-0 after:z-[3] focus-visible:outline-none after:focus-visible:rounded-[1.5rem] after:focus-visible:ring-2 after:focus-visible:ring-emerald">
                    {nameOf(p.title)}
                  </button>
                </h3>
                {kind && <p className="mt-1 text-sm text-ash">{kind}</p>}
                <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                  <span className="board-label text-bone/70 transition-colors duration-ui group-hover:text-emerald">Case study ↓</span>
                  {live && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pressable relative z-[4] inline-flex h-9 items-center gap-1.5 rounded-full border border-rule px-3.5 text-xs font-semibold text-bone hover:border-emerald hover:text-emerald"
                    >
                      Live site
                      <ArrowUpRight aria-hidden="true" className="size-3.5" />
                      <span className="sr-only">: {p.title} (opens in a new tab)</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        )
      })}
    </ul>
  )
}
