"use client"

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react"
import { useInView } from "react-intersection-observer"
import { useReducedMotion } from "framer-motion"
import { projectGroups, projects } from "@/data/projects"
import SplitFlap from "./board/split-flap"
import { OPEN_COMMAND_MENU } from "./command-menu"
import { EMAIL, PHONE_DISPLAY, WHATSAPP_URL } from "@/lib/contact"
import { isSoundOn, setSound } from "@/lib/flap-sound"

type Line = { kind: "in" | "out"; text: ReactNode }

const PROMPT = "guest@usmanarshad:~$"

const stack: Record<string, string[]> = {
  frontend: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Framer Motion", "GSAP", "Three.js", "HTML/CSS"],
  backend: ["Node.js", "Supabase", "Firebase", "PostgreSQL", "Prisma", "Better Auth", "SQL"],
  payments: ["Stripe", "Stripe Webhooks", "Authorize.net", "PayPal", "Shopify"],
  apis: ["REST APIs", "Webhooks", "Cron Jobs", "Resend", "Calendar Sync", "Zoom", "WhatsApp"],
  mobile: ["React Native", "Flutter"],
  devops: ["Git", "Docker", "CI/CD"],
  security: ["Cybersecurity"],
  ai: ["Machine Learning", "NLP"],
}

const clients = projects.filter((p) => p.category === "professional" && p.board)

const link = "text-bone underline decoration-rule underline-offset-4 hover:decoration-emerald"

/** Lines for a list of client projects. */
const projectLines = (list: typeof clients) =>
  list.map((p) => (
    <span key={p.id}>
      <span className="inline-block w-44 text-bone">{p.board!.client}</span>
      <span className="text-ash">{[p.board!.kind, p.board!.region].filter(Boolean).join(" · ")}</span>
    </span>
  ))

const COUNTRY_ALIAS: Record<string, string> = { pk: "pakistan", ae: "uae", usa: "us", gb: "uk", bh: "bahrain", ie: "ireland" }

/** `projects --country uae`, `projects --type system` */
function filterProjects(args: string[]) {
  const flag = (f: string) => {
    const i = args.indexOf(f)
    return i >= 0 ? (args[i + 1] ?? "") : ""
  }
  const c = flag("--country")
  const country = COUNTRY_ALIAS[c] ?? c
  const type = flag("--type")
  let list = clients
  if (country) list = list.filter((p) => (p.board!.region ?? "").toLowerCase() === country)
  if (type)
    list = list.filter(
      (p) => p.group.startsWith(type) || (projectGroups.find((g) => g.id === p.group)?.label.toLowerCase().includes(type) ?? false),
    )
  return list
}

const goto = (id: string) => window.dispatchEvent(new CustomEvent("goto-project", { detail: id }))

function downloadCV() {
  const a = document.createElement("a")
  a.href = "/resume.pdf"
  a.download = "Usman-Arshad-Resume.pdf"
  document.body.appendChild(a)
  a.click()
  a.remove()
}

/** Runs one command and returns its output lines. */
function run(raw: string): ReactNode[] | "clear" {
  const cmd = raw.trim().replace(/\s+/g, " ")
  const [name, ...args] = cmd.toLowerCase().split(" ")
  switch (name) {
    case "":
      return []
    case "help":
      return [
        "Available commands:",
        <Cols key="h" rows={[
          ["whoami", "who is behind this terminal"],
          ["skills", "the full stack, by area"],
          ["stack <area>", "frontend · backend · payments · apis · mobile · devops · security · ai"],
          ["projects", "client projects (try --country uae, --type system)"],
          ["open <client>", "jump to a project, e.g. open spaholics"],
          ["contact", "email and phone"],
          ["cv", "download my CV"],
          ["menu", "the command menu (also Ctrl/⌘ K)"],
          ["sound on|off", "split-flap clatter"],
          ["clear", "clear the screen"],
        ]} />,
        <span key="x" className="text-ash">…and a few hidden ones. Developers know where to look.</span>,
      ]
    case "whoami":
      return [
        <span key="w" className="text-bone">Usman Arshad</span>,
        "Full-stack developer specializing in web and mobile applications.",
        "IT graduate, Bahria University Islamabad.",
      ]
    case "skills":
      return Object.entries(stack).map(([area, list]) => (
        <span key={area}>
          <span className="inline-block w-24 text-emerald">{area}</span>
          {list.join(", ")}
        </span>
      ))
    case "stack": {
      const area = args[0]
      if (!area || !stack[area]) return [`usage: stack <${Object.keys(stack).join("|")}>`]
      return stack[area].map((s) => `- ${s}`)
    }
    case "projects": {
      const list = filterProjects(args)
      if (!list.length) return ["No projects match. Try `projects --country uae` or `projects --type system`."]
      return [`${list.length} client project${list.length === 1 ? "" : "s"}:`, ...projectLines(list), "Tip: `open <client>` jumps to one."]
    }
    case "ls":
      if (!args.length)
        return [
          <span key="l">
            <span className="text-emerald">clients/</span>  <span className="text-emerald">university/</span>  cv.pdf  readme.md
          </span>,
        ]
      if (args[0].startsWith("client")) return projectLines(clients)
      if (args[0].startsWith("uni")) return projects.filter((p) => p.category !== "professional").map((p) => `- ${p.title.split(" - ")[0]}`)
      return [`ls: ${args[0]}: No such file or directory`]
    case "cat":
      if (args[0] === "readme.md")
        return ["# Usman Arshad", "I build booking systems, clinic software, stores and brand sites that people actually use.", "Run `projects` to see them, or `sudo hire usman`."]
      return [`cat: ${args[0] ?? ""}: No such file`]
    case "open": {
      const q = args.join(" ")
      const slug = q.replace(/\s+/g, "-")
      const hit = q
        ? projects.find((p) => p.id.includes(slug) || p.title.toLowerCase().includes(q) || (p.board?.client.toLowerCase().includes(q) ?? false))
        : undefined
      if (!hit) return [`open: no project matching "${q}". Try \`projects\`.`]
      setTimeout(() => goto(hit.id), 400)
      return [<span key="o" className="text-emerald">Opening {hit.title.split(" - ")[0]} ...</span>]
    }
    case "menu":
      setTimeout(() => window.dispatchEvent(new Event(OPEN_COMMAND_MENU)), 150)
      return ["Opening the command menu ..."]
    case "sound":
      if (args[0] === "on" || args[0] === "off") {
        setSound(args[0] === "on")
        return [`flap sound ${args[0]}`]
      }
      return [`flap sound is ${isSoundOn() ? "on" : "off"}. usage: sound on|off`]
    case "whereis":
    case "location": {
      const t = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Karachi" }).format(new Date())
      return [
        `Islamabad, Pakistan · local time ${t} (PKT, UTC+5)`,
        `Clients so far: ${Array.from(new Set(clients.map((p) => p.board!.region).filter(Boolean))).join(", ")}`,
      ]
    }
    case "ping":
      return [`PING usman (${EMAIL}): 56 data bytes`, "64 bytes from usman: icmp_seq=0 reply in < 24h", "--- 1 packet transmitted, 1 received, 0% loss ---"]
    case "stats":
      return [
        `client projects   ${clients.length}`,
        `countries         ${new Set(clients.map((p) => p.board!.region).filter(Boolean)).size}`,
        `live              ${clients.length}/${clients.length}`,
        "experience        2+ years",
      ]
    case "exit":
    case "logout":
      return ["There is no exit. Only `sudo hire usman`."]
    case "rm":
      return args.join(" ").includes("-rf")
        ? [<span key="r" className="text-destructive">rm: permission denied. This portfolio is in production.</span>]
        : ["rm: missing operand"]
    case "vim":
    case "nano":
      return [`You are now stuck in ${name}. Kidding. Type \`help\`.`]
    case "contact":
      return [
        <span key="e">email  <a className={link} href={`mailto:${EMAIL}`}>{EMAIL}</a></span>,
        <span key="p">phone  <a className={link} href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">{PHONE_DISPLAY} (WhatsApp)</a></span>,
      ]
    case "cv":
    case "resume":
      downloadCV()
      return ["Downloading Usman-Arshad-Resume.pdf ..."]
    case "clear":
      return "clear"
    case "sudo":
      if (args.join(" ") === "hire usman") {
        const text = encodeURIComponent("Hi Usman, I saw your portfolio and I'd like to talk about a project.")
        setTimeout(() => window.open(`${WHATSAPP_URL}?text=${text}`, "_blank", "noopener"), 1600)
        return [
          "[sudo] password for guest: ********",
          <span key="s" className="flex items-center gap-3 py-1">
            <SplitFlap text="Hired" live size="sm" />
            <span className="text-emerald">permission granted</span>
          </span>,
          "Opening WhatsApp with a message ready ...",
          <span key="f" className="text-ash">Prefer email? Type `contact`.</span>,
        ]
      }
      return ["sudo: nice try. Try `sudo hire usman`."]
    default:
      return [`command not found: ${name}. Type \`help\` for the list.`]
  }
}

function Cols({ rows }: { rows: [string, string][] }) {
  return (
    <span className="block">
      {rows.map(([a, b]) => (
        <span key={a} className="block">
          <span className="inline-block w-36 text-emerald">{a}</span>
          <span className="text-ash">{b}</span>
        </span>
      ))}
    </span>
  )
}

const DEMO = ["whoami", "stack frontend", "help"]

export default function Terminal() {
  const reduce = useReducedMotion()
  const [lines, setLines] = useState<Line[]>([{ kind: "out", text: "Type `help` to see what this terminal can do." }])
  const [value, setValue] = useState("")
  const [typing, setTyping] = useState(false)
  const history = useRef<string[]>([])
  const histIdx = useRef(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 })
  const demoed = useRef(false)

  const exec = useCallback((cmd: string) => {
    const out = run(cmd)
    if (out === "clear") {
      setLines([])
      return
    }
    setLines((prev) => [...prev, { kind: "in", text: cmd }, ...out.map((t) => ({ kind: "out" as const, text: t }))])
    if (cmd.trim()) history.current.unshift(cmd)
    histIdx.current = -1
  }, [])

  // Auto-type a short demo the first time the terminal scrolls into view.
  useEffect(() => {
    if (!inView || demoed.current) return
    demoed.current = true
    if (reduce) {
      DEMO.slice(0, 2).forEach(exec)
      return
    }
    let cancelled = false
    const timers: number[] = []
    setTyping(true)
    let at = 400
    DEMO.slice(0, 2).forEach((cmd) => {
      Array.from(cmd).forEach((_, i) => {
        timers.push(window.setTimeout(() => !cancelled && setValue(cmd.slice(0, i + 1)), at))
        at += 55
      })
      at += 250
      timers.push(
        window.setTimeout(() => {
          if (cancelled) return
          exec(cmd)
          setValue("")
        }, at),
      )
      at += 650
    })
    timers.push(window.setTimeout(() => !cancelled && setTyping(false), at))
    return () => {
      cancelled = true
      timers.forEach(clearTimeout)
      setTyping(false)
    }
  }, [inView, reduce, exec])

  useEffect(() => {
    const el = scroller.current
    if (el) el.scrollTop = el.scrollHeight
  }, [lines])

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault()
      const next = Math.min(histIdx.current + 1, history.current.length - 1)
      if (next >= 0) {
        histIdx.current = next
        setValue(history.current[next])
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault()
      const next = histIdx.current - 1
      histIdx.current = Math.max(next, -1)
      setValue(next >= 0 ? history.current[next] : "")
    }
  }

  return (
    <div ref={ref} className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-rule bg-[hsl(150_8%_4%)]">
      <div className="flex items-center justify-between border-b border-rule px-4 py-3">
        <span className="font-mono text-xs text-ash">{PROMPT.replace(":~$", "")} — zsh</span>
        <span className="font-mono text-xs text-ash">interactive</span>
      </div>

      <div
        ref={scroller}
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
        onClick={() => inputRef.current?.focus()}
        className="min-h-[18rem] flex-1 space-y-1 overflow-y-auto px-4 py-4 font-mono text-[0.8125rem] leading-relaxed text-ash md:text-sm"
        data-lenis-prevent
      >
        {lines.map((l, i) =>
          l.kind === "in" ? (
            <p key={i} className="text-bone">
              <span className="text-emerald">{PROMPT}</span> {l.text}
            </p>
          ) : (
            <div key={i} className="whitespace-pre-wrap">
              {l.text}
            </div>
          ),
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (typing) return
          exec(value)
          setValue("")
        }}
        className="flex items-center gap-2 border-t border-rule px-4 py-3 font-mono text-base md:text-sm focus-within:bg-flap/50 focus-within:outline focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-emerald"
      >
        <label htmlFor="terminal-input" className="shrink-0 text-emerald">
          {PROMPT}
          <span className="sr-only"> Type a command, for example help</span>
        </label>
        <input
          id="terminal-input"
          ref={inputRef}
          value={value}
          onChange={(e) => !typing && setValue(e.target.value)}
          onKeyDown={onKeyDown}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          placeholder="help"
          className="min-w-0 flex-1 bg-transparent text-bone caret-emerald placeholder:text-ash focus:outline-none"
        />
      </form>
    </div>
  )
}
