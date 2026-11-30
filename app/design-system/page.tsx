import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import SplitFlap from "@/components/board/split-flap"
import { Download } from "lucide-react"

// Development-only reference sheet for the design system. 404s in production.
export const metadata: Metadata = { title: "Design system", robots: { index: false, follow: false } }

const palette = [
  { name: "Ink", token: "--c-ink", hex: "#0B0D0C", role: "Page ground" },
  { name: "Flap", token: "--c-flap", hex: "#1A1D1B", role: "Tiles, raised surfaces" },
  { name: "Bone", token: "--c-bone", hex: "#E8E6DF", role: "Primary text" },
  { name: "Emerald", token: "--c-emerald", hex: "#10B981", role: "Live state only" },
  { name: "Ash", token: "--c-ash", hex: "#9EA09A", role: "Secondary text" },
  { name: "Rule", token: "--c-rule", hex: "#2A2E2B", role: "Hairlines" },
]

export default function DesignSystemPage() {
  if (process.env.NODE_ENV === "production") notFound()

  return (
    <main className="page-frame py-16 md:py-24">
      <h1 className="display-xl">Usman Arshad</h1>
      <p className="mt-6 max-w-measure text-lg text-ash">
        Full-stack developer specializing in web and mobile applications.
      </p>

      <section className="section-container rule-top mt-16">
        <h2 className="section-heading">Palette</h2>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-3 lg:grid-cols-6">
          {palette.map((c) => (
            <li key={c.token}>
              <div className="h-20 rounded-sm border border-rule" style={{ background: c.hex }} />
              <p className="mt-3 font-display font-semibold">{c.name}</p>
              <p className="board-label mt-1 normal-case tracking-normal">{c.hex}</p>
              <p className="mt-1 text-sm text-ash">{c.role}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section-container rule-top">
        <h2 className="section-heading">Type</h2>
        <div className="space-y-6">
          <p className="display-xl">Display · Sora 600</p>
          <p className="font-display text-4xl font-semibold tracking-[-0.04em]">Section heading · Sora</p>
          <p className="font-display text-2xl font-semibold tracking-[-0.02em]">Project title · Sora</p>
          <p className="max-w-measure text-lg">
            Body · Inter 400. I combine academic knowledge with practical skills to create innovative solutions,
            and enjoy tackling complex problems with creative approaches.
          </p>
          <p className="board-label">Board label · JetBrains Mono</p>
        </div>
      </section>

      <section className="section-container rule-top">
        <h2 className="section-heading">Controls</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="lg">Start a project</Button>
          <Button size="lg" variant="outline">
            <Download /> Download CV
          </Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="link">Text link</Button>
          <Button loading>Sending</Button>
          <Button disabled variant="outline">Disabled</Button>
        </div>
      </section>

      <section className="section-container rule-top">
        <h2 className="section-heading">Split-flap board</h2>
        <div className="space-y-3">
          <div className="grid grid-cols-[3rem_1fr] items-center gap-4 md:grid-cols-[3rem_1fr_12rem_8rem]">
            <span className="board-label">01</span>
            <SplitFlap text="CladCreative" />
            <SplitFlap text="Agency" className="hidden md:inline-flex" offset={4} />
            <SplitFlap text="Done" live className="hidden md:inline-flex" offset={8} />
          </div>
          <div className="grid grid-cols-[3rem_1fr] items-center gap-4 md:grid-cols-[3rem_1fr_12rem_8rem]">
            <span className="board-label">02</span>
            <SplitFlap text="Savvy Perfumes" offset={2} />
            <SplitFlap text="Store" className="hidden md:inline-flex" offset={6} />
            <SplitFlap text="Done" live className="hidden md:inline-flex" offset={10} />
          </div>
          <div className="flex flex-col items-start gap-3 pt-6">
            <SplitFlap text="Large tiles" size="lg" />
            <SplitFlap text="Small tiles" size="sm" />
          </div>
        </div>
      </section>
    </main>
  )
}
