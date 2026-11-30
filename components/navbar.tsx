"use client"

import { useEffect, useState } from "react"
import * as Dialog from "@radix-ui/react-dialog"
import { Menu, X, Github, Linkedin, Instagram, Download } from "lucide-react"
import { cn } from "@/lib/utils"
import ResumeDownloadButton from "./resume-download-button"

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Resume", href: "#resume" },
  { name: "Contact", href: "#contact" },
]

const socials = [
  { name: "GitHub", href: "https://github.com/Dark-Clover", Icon: Github },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/usman-arshad-647235247", Icon: Linkedin },
  { name: "Instagram", href: "https://www.instagram.com/usmaniii", Icon: Instagram },
]

function Mark() {
  return (
    <a href="#home" className="font-mono text-[0.9375rem] font-semibold tracking-tight text-bone">
      <span className="text-emerald">dev</span>.usman
    </a>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState("home")
  const [open, setOpen] = useState(false)

  // Header gains a ground + hairline once content scrolls beneath it.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Current section for aria-current.
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 h-[var(--header-h)] border-b transition-colors duration-ui",
        scrolled ? "border-rule bg-ink/95" : "border-transparent bg-transparent",
      )}
    >
      <div className="page-frame flex h-full items-center justify-between gap-6">
        <Mark />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((l) => {
              const current = active === l.href.slice(1)
              return (
                <li key={l.name}>
                  <a
                    href={l.href}
                    aria-current={current ? "location" : undefined}
                    className={cn(
                      "relative rounded-sm px-3 py-2 text-sm font-medium transition-colors duration-ui",
                      current ? "text-bone" : "text-ash hover:text-bone",
                    )}
                  >
                    {l.name}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-3 -bottom-px h-px origin-left bg-emerald transition-transform duration-ui ease-out",
                        current ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <ul className="hidden items-center gap-1 sm:flex">
            {socials.slice(0, 2).map(({ name, href, Icon }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${name} (opens in a new tab)`}
                  className="pressable grid size-10 place-items-center rounded-sm text-ash hover:bg-flap hover:text-bone"
                >
                  <Icon className="size-[18px]" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>

          {/* Phone + tablet menu */}
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger
              className="pressable grid size-11 place-items-center rounded-sm text-bone hover:bg-flap lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-5" aria-hidden="true" />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-[60] bg-ink/80 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
              <Dialog.Content
                className={cn(
                  "fixed inset-y-0 right-0 z-[70] flex w-full max-w-sm flex-col border-l border-rule bg-ink",
                  "data-[state=open]:animate-in data-[state=open]:slide-in-from-right data-[state=open]:duration-300",
                  "data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right data-[state=closed]:duration-200",
                )}
              >
                <div className="flex h-[var(--header-h)] items-center justify-between border-b border-rule px-[var(--page-gutter)]">
                  <Dialog.Title asChild>
                    <span className="font-mono text-[0.9375rem] font-semibold text-bone">
                      <span className="text-emerald">dev</span>.usman
                    </span>
                  </Dialog.Title>
                  <Dialog.Close className="pressable grid size-11 place-items-center rounded-sm text-bone hover:bg-flap" aria-label="Close menu">
                    <X className="size-5" aria-hidden="true" />
                  </Dialog.Close>
                </div>
                <Dialog.Description className="sr-only">Site sections and links</Dialog.Description>

                <nav aria-label="Primary" className="flex-1 overflow-y-auto px-[var(--page-gutter)] py-4">
                  <ul>
                    {navLinks.map((l) => (
                      <li key={l.name} className="border-b border-rule">
                        <a
                          href={l.href}
                          onClick={() => setOpen(false)}
                          aria-current={active === l.href.slice(1) ? "location" : undefined}
                          className="block py-4 font-display text-2xl font-semibold tracking-[-0.03em] text-bone aria-[current]:text-emerald"
                        >
                          {l.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="space-y-4 border-t border-rule px-[var(--page-gutter)] py-6">
                  <ResumeDownloadButton variant="outline" size="lg" className="w-full">
                    <Download aria-hidden="true" />
                    Download CV
                  </ResumeDownloadButton>
                  <ul className="flex gap-2">
                    {socials.map(({ name, href, Icon }) => (
                      <li key={name}>
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${name} (opens in a new tab)`}
                          className="pressable grid size-11 place-items-center rounded-sm border border-rule text-ash hover:text-bone"
                        >
                          <Icon className="size-[18px]" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  )
}
