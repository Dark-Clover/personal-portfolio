"use client"

import { useCallback, useEffect, useState } from "react"
import { Command } from "cmdk"
import * as Dialog from "@radix-ui/react-dialog"
import { useLenis } from "lenis/react"
import {
  ArrowRight,
  Copy,
  CornerDownLeft,
  Download,
  Github,
  Hash,
  Linkedin,
  MessageCircle,
  Phone,
  Search,
  TerminalSquare,
  Volume2,
  VolumeX,
} from "lucide-react"
import { projectGroups, projects } from "@/data/projects"
import { CV_URL, EMAIL, GITHUB_URL, LINKEDIN_URL, PHONE_TEL, WHATSAPP_URL } from "@/lib/contact"
import { isSoundOn, onSoundChange, setSound } from "@/lib/flap-sound"
import { useToast } from "@/components/ui/use-toast"
import GroupIcon from "./group-icon"
import Flag from "./flag"
import { cn } from "@/lib/utils"

export const OPEN_COMMAND_MENU = "open-command-menu"

const sections = [
  { id: "main-content", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
]

const nameOf = (title: string) => title.split(/\s+[-–—]\s+/)[0]

const item =
  "group flex cursor-pointer select-none items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-bone/85 outline-none data-[selected=true]:bg-flap data-[selected=true]:text-bone"
const heading =
  "[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[0.7rem] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.14em] [&_[cmdk-group-heading]]:text-ash"

/**
 * Ctrl/⌘ K: jump to any section or project, filter projects by type, copy the
 * email, open WhatsApp, download the CV, toggle the flap sound.
 */
export default function CommandMenu() {
  const [open, setOpen] = useState(false)
  const [sound, setSoundState] = useState(false)
  const lenis = useLenis()
  const { toast } = useToast()

  useEffect(() => {
    setSoundState(isSoundOn())
    const off = onSoundChange(setSoundState)
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setOpen((v) => !v)
      }
    }
    const onOpen = () => setOpen(true)
    window.addEventListener("keydown", onKey)
    window.addEventListener(OPEN_COMMAND_MENU, onOpen)
    return () => {
      off()
      window.removeEventListener("keydown", onKey)
      window.removeEventListener(OPEN_COMMAND_MENU, onOpen)
    }
  }, [])

  // Lenis stops while the menu is open so the page doesn't scroll behind it.
  useEffect(() => {
    if (!lenis) return
    if (open) lenis.stop()
    else lenis.start()
  }, [open, lenis])

  const run = useCallback((fn: () => void) => {
    setOpen(false)
    // Let the dialog close (and Lenis restart) before acting.
    window.setTimeout(fn, 60)
  }, [])

  const goSection = (id: string) =>
    run(() => {
      const el = document.getElementById(id)
      if (!el) return
      if (lenis) lenis.scrollTo(el, { offset: -72, duration: 1.4 })
      else el.scrollIntoView({ behavior: "smooth", block: "start" })
    })

  const copyEmail = () =>
    run(async () => {
      try {
        await navigator.clipboard.writeText(EMAIL)
        toast({ title: "Email copied", description: EMAIL })
      } catch {
        window.location.href = `mailto:${EMAIL}`
      }
    })

  const client = projects.filter((p) => p.category === "professional")
  const uni = projects.filter((p) => p.category !== "professional")

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[80] bg-ink/70 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
        <Dialog.Content
          aria-describedby={undefined}
          className={cn(
            "fixed left-1/2 top-[12vh] z-[90] w-[min(40rem,calc(100vw-2rem))] -translate-x-1/2 overflow-hidden rounded-[1.5rem] border border-rule bg-[hsl(140_5%_7%)] shadow-[0_40px_120px_-30px_rgb(0_0_0/0.9)]",
            "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-[0.97] data-[state=open]:duration-200",
            "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-[0.98] data-[state=closed]:duration-150",
          )}
        >
          <Dialog.Title className="sr-only">Command menu</Dialog.Title>
          <Command
            label="Command menu"
            loop
            // Plain substring match on the label and keywords (fuzzy matching made "uae" hit unrelated items).
            filter={(value, search, keywords) =>
              `${value} ${(keywords ?? []).join(" ")}`.toLowerCase().includes(search.trim().toLowerCase()) ? 1 : 0
            }
            className="flex max-h-[min(34rem,76vh)] flex-col">
            <div className="flex items-center gap-3 border-b border-rule px-4">
              <Search aria-hidden="true" className="size-4 shrink-0 text-ash" />
              <Command.Input
                autoFocus
                placeholder="Search projects, sections, actions…"
                className="h-14 w-full bg-transparent text-base text-bone outline-none placeholder:text-ash"
              />
              <kbd className="hidden shrink-0 rounded-md border border-rule px-1.5 py-0.5 font-mono text-[0.7rem] text-ash sm:block">Esc</kbd>
            </div>

            <Command.List className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2" data-lenis-prevent>
              <Command.Empty className="px-3 py-8 text-center text-sm text-ash">No match. Try a client, a country or a tech.</Command.Empty>

              <Command.Group heading="Actions" className={heading}>
                <Command.Item className={item} onSelect={() => run(() => window.open(WHATSAPP_URL, "_blank", "noopener"))} keywords={["contact", "chat", "message"]}>
                  <MessageCircle aria-hidden="true" className="size-4 text-emerald" /> Message on WhatsApp
                </Command.Item>
                <Command.Item className={item} onSelect={copyEmail} keywords={["contact", "mail"]}>
                  <Copy aria-hidden="true" className="size-4 text-ash" /> Copy email
                  <span className="ml-auto truncate font-mono text-xs text-ash">{EMAIL}</span>
                </Command.Item>
                <Command.Item className={item} onSelect={() => run(() => (window.location.href = `tel:${PHONE_TEL}`))} keywords={["call", "phone"]}>
                  <Phone aria-hidden="true" className="size-4 text-ash" /> Call
                </Command.Item>
                <Command.Item
                  className={item}
                  onSelect={() =>
                    run(() => {
                      const a = document.createElement("a")
                      a.href = CV_URL
                      a.download = "Usman-Arshad-Resume.pdf"
                      a.click()
                    })
                  }
                  keywords={["resume", "cv", "pdf"]}
                >
                  <Download aria-hidden="true" className="size-4 text-ash" /> Download CV
                </Command.Item>
                <Command.Item className={item} onSelect={() => run(() => window.open(GITHUB_URL, "_blank", "noopener"))}>
                  <Github aria-hidden="true" className="size-4 text-ash" /> GitHub
                </Command.Item>
                <Command.Item className={item} onSelect={() => run(() => window.open(LINKEDIN_URL, "_blank", "noopener"))}>
                  <Linkedin aria-hidden="true" className="size-4 text-ash" /> LinkedIn
                </Command.Item>
                <Command.Item className={item} onSelect={() => setSound(!sound)} keywords={["sound", "audio", "flap", "mute"]}>
                  {sound ? <VolumeX aria-hidden="true" className="size-4 text-ash" /> : <Volume2 aria-hidden="true" className="size-4 text-ash" />}
                  {sound ? "Turn flap sound off" : "Turn flap sound on"}
                </Command.Item>
                <Command.Item className={item} onSelect={() => goSection("skills")} keywords={["terminal", "shell", "cli"]}>
                  <TerminalSquare aria-hidden="true" className="size-4 text-ash" /> Open the terminal
                </Command.Item>
              </Command.Group>

              <Command.Group heading="Go to" className={heading}>
                {sections.map((s) => (
                  <Command.Item key={s.id} className={item} onSelect={() => goSection(s.id)}>
                    <Hash aria-hidden="true" className="size-4 text-ash" /> {s.label}
                  </Command.Item>
                ))}
              </Command.Group>

              <Command.Group heading="Show projects" className={heading}>
                {projectGroups.map((g) => (
                  <Command.Item
                    key={g.id}
                    className={item}
                    value={`filter ${g.label}`}
                    onSelect={() => run(() => window.dispatchEvent(new CustomEvent("filter-projects", { detail: g.id })))}
                  >
                    <GroupIcon group={g.id} className="size-4 text-emerald" /> {g.label}
                    <span className="ml-auto font-mono text-xs text-ash">{projects.filter((p) => p.group === g.id).length}</span>
                  </Command.Item>
                ))}
              </Command.Group>

              <Command.Group heading={`Client projects · ${client.length}`} className={heading}>
                {client.map((p) => (
                  <Command.Item
                    key={p.id}
                    className={item}
                    value={`${p.title} ${p.id}`}
                    keywords={[p.board?.region ?? "", p.board?.kind ?? "", p.group, ...p.tags]}
                    onSelect={() => run(() => window.dispatchEvent(new CustomEvent("goto-project", { detail: p.id })))}
                  >
                    <GroupIcon group={p.group} className="size-4 shrink-0 text-ash group-data-[selected=true]:text-emerald" />
                    <span className="truncate">{nameOf(p.title)}</span>
                    <span className="ml-auto flex shrink-0 items-center gap-2 text-xs text-ash">
                      <span className="hidden sm:inline">{p.board?.kind}</span>
                      {p.board?.region && <Flag region={p.board.region} className="text-[0.8rem]" />}
                    </span>
                  </Command.Item>
                ))}
              </Command.Group>

              <Command.Group heading="University" className={heading}>
                {uni.map((p) => (
                  <Command.Item
                    key={p.id}
                    className={item}
                    value={`${p.title} ${p.id}`}
                    keywords={p.tags}
                    onSelect={() => run(() => window.dispatchEvent(new CustomEvent("goto-project", { detail: p.id })))}
                  >
                    <GroupIcon group={p.group} className="size-4 shrink-0 text-ash" />
                    <span className="truncate">{nameOf(p.title)}</span>
                  </Command.Item>
                ))}
              </Command.Group>
            </Command.List>

            <div className="flex items-center justify-between gap-4 border-t border-rule px-4 py-2.5 font-mono text-[0.7rem] text-ash">
              <span className="flex items-center gap-1.5">
                <CornerDownLeft aria-hidden="true" className="size-3.5" /> to select
              </span>
              <span className="flex items-center gap-1.5">
                <ArrowRight aria-hidden="true" className="size-3.5" /> try “uae”, “stripe”, “crm”
              </span>
            </div>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
