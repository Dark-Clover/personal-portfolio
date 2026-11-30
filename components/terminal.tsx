"use client"

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react"
import { useInView } from "react-intersection-observer"
import { useReducedMotion } from "framer-motion"
import { projects } from "@/data/projects"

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

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
}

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
          ["projects", "client projects shipped"],
          ["contact", "email and phone"],
          ["cv", "download my CV"],
          ["clear", "clear the screen"],
        ]} />,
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
    case "projects":
      return [
        `${clients.length} client projects:`,
        ...clients.map((p) => (
          <span key={p.id}>
            <span className="inline-block w-44 text-bone">{p.board!.client}</span>
            <span className="text-ash">{[p.board!.kind, p.board!.region].filter(Boolean).join(" · ")}</span>
          </span>
        )),
        "Tip: scroll down to see each one.",
      ]
    case "contact":
      return [
        <span key="e">email  <a className="text-bone underline decoration-rule underline-offset-4 hover:decoration-emerald" href="mailto:usman11arshad22@gmail.com">usman11arshad22@gmail.com</a></span>,
        <span key="p">phone  <a className="text-bone underline decoration-rule underline-offset-4 hover:decoration-emerald" href="https://wa.me/923395656599" target="_blank" rel="noopener noreferrer">+92 339 5656599 (WhatsApp)</a></span>,
      ]
    case "cv":
    case "resume":
      downloadCV()
      return ["Downloading Usman-Arshad-Resume.pdf ..."]
    case "clear":
      return "clear"
    case "sudo":
      if (args.join(" ") === "hire usman") {
        setTimeout(() => scrollToId("contact"), 700)
        return [<span key="s" className="text-emerald">Permission granted. Opening the contact form ...</span>]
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
