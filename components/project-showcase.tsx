"use client"

import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react"
import { LayoutGroup, motion, useReducedMotion } from "framer-motion"
import { useLenis } from "lenis/react"
import { projectGroups, projects, showcase, type Project, type ProjectGroup } from "@/data/projects"
import ProjectGrid from "./project-grid"
import { cn } from "@/lib/utils"
import GroupIcon from "./group-icon"
import ProjectStack from "./project-stack"
import SectionHeader from "./section-header"

type Filter = "all" | ProjectGroup

const counts = Object.fromEntries(projectGroups.map((g) => [g.id, projects.filter((p) => p.group === g.id).length])) as Record<
  ProjectGroup,
  number
>

function ProjectShowcase() {
  const lenis = useLenis()
  const reduce = useReducedMotion()
  const [filter, setFilter] = useState<Filter>("business")
  const listRef = useRef<HTMLDivElement>(null)
  const pending = useRef<string | null>(null)

  const items = useMemo(() => (filter === "all" ? showcase : projects.filter((p) => p.group === filter)), [filter])

  const scrollToTop = useCallback(
    (top: number) => {
      if (lenis) lenis.scrollTo(top, { duration: 1.4 })
      else window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" })
    },
    [lenis, reduce],
  )

  const scrollToProject = useCallback(
    (id: string) => {
      const el = document.getElementById(`project-${id}`)
      if (el) {
        scrollToTop(el.getBoundingClientRect().top + window.scrollY - 96)
        // Touchdown: the card glows once when the glide arrives.
        el.removeAttribute("data-landed")
        void el.offsetWidth
        el.setAttribute("data-landed", "")
        window.setTimeout(() => el.removeAttribute("data-landed"), 2600)
      }
      return !!el
    },
    [scrollToTop],
  )

  // Board rows ask for a project: glide to its card, clearing a filter that hides it.
  useEffect(() => {
    const onGoto = (e: Event) => {
      const id = (e as CustomEvent<string>).detail
      if (!scrollToProject(id)) {
        // Open the project's own group (the "All" grid has no case-study cards).
        const group = projects.find((p) => p.id === id)?.group
        if (!group) return
        pending.current = id
        setFilter(group)
      }
    }
    window.addEventListener("goto-project", onGoto)
    return () => window.removeEventListener("goto-project", onGoto)
  }, [scrollToProject])

  // The command menu asks for a group: apply the filter and glide to the list.
  useEffect(() => {
    const onFilter = (e: Event) => {
      const next = (e as CustomEvent<Filter>).detail
      setFilter(next)
      requestAnimationFrame(() => {
        const top = listRef.current?.getBoundingClientRect().top ?? 0
        scrollToTop(top + window.scrollY - 160)
      })
    }
    window.addEventListener("filter-projects", onFilter)
    return () => window.removeEventListener("filter-projects", onFilter)
  }, [scrollToTop])

  useEffect(() => {
    if (!pending.current) return
    const id = pending.current
    pending.current = null
    requestAnimationFrame(() => requestAnimationFrame(() => scrollToProject(id)))
  }, [items, scrollToProject])

  const choose = (next: Filter) => {
    if (next === filter) return
    setFilter(next)
    // If the reader is already deep in the stack, bring them back to its start.
    const top = listRef.current?.getBoundingClientRect().top ?? 0
    if (top < 0) scrollToTop(top + window.scrollY - 140)
  }

  const chips: { id: Filter; label: string; n: number }[] = [
    ...projectGroups.map((g) => ({ id: g.id, label: g.label, n: counts[g.id] })).filter((c) => c.n > 0),
    { id: "all", label: "All", n: projects.length },
  ]

  return (
    <section id="projects" aria-labelledby="projects-title" className="section-container">
      <div className="page-frame">
        <SectionHeader
          id="projects-title"
          index="03"
          label="Projects"
          ghost="WORK"
          title="Work that's live."
          aside={
            <p className="leading-relaxed">
              Personal brands, businesses, systems and online stores, plus my university work. Filter by what a project is
              for, or scroll the whole stack.
            </p>
          }
        />

        <div
          role="group"
          aria-label="Filter projects by type"
          className="mt-12 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] md:mt-16 md:flex-wrap md:overflow-visible [&::-webkit-scrollbar]:hidden"
        >
          <LayoutGroup id="project-filter">
            {chips.map((c) => {
              const active = filter === c.id
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => choose(c.id)}
                  className={cn(
                    "pressable relative isolate flex h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors duration-ui",
                    active ? "border-emerald text-primary-foreground" : "border-rule text-bone/85 hover:border-ash/60 hover:text-bone",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 rounded-full bg-emerald"
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 40 }}
                    />
                  )}
                  {c.id !== "all" && <GroupIcon group={c.id} className="size-4 shrink-0" />}
                  {c.label}
                  <span className={cn("font-mono text-xs tabular", active ? "text-primary-foreground/75" : "text-ash")}>{c.n}</span>
                </button>
              )
            })}
          </LayoutGroup>
        </div>
        <p className="sr-only" aria-live="polite">
          Showing {items.length} projects
        </p>

        <div ref={listRef} className="mt-8 md:mt-12">
          {filter === "all" ? (
            <ProjectGrid
              items={items}
              onOpen={(p: Project) => {
                pending.current = p.id
                setFilter(p.group)
              }}
            />
          ) : (
            <ProjectStack key={filter} items={items} />
          )}
        </div>
      </div>
    </section>
  )
}

export default memo(ProjectShowcase)
