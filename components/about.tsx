"use client"

import Image from "next/image"
import { ArrowRight, Briefcase, FolderKanban, GraduationCap, Github, Linkedin, Mail, Instagram } from "lucide-react"
import SectionHeader from "./section-header"
import ScrollText from "./motion/scroll-text"
import TiltCard from "./motion/tilt-card"
import Reveal from "./motion/reveal"

const facts = [
  {
    Icon: Briefcase,
    title: "Experience",
    body: "Full Stack Engineer at Triadic Marketing since March 2025, after part-time roles with the Zindigi Prize x Bahria management team and Touchstone Communications.",
  },
  {
    Icon: FolderKanban,
    title: "Projects",
    body: "Ten client builds shipped for businesses in Ireland, the UK, the US and the UAE: agency sites, e-commerce stores and booking systems with real payments.",
  },
]

const profileRows = [
  { Icon: GraduationCap, label: "Education", title: "BS Information Technology", sub: "Bahria University Islamabad · 2022 – 2026" },
  { Icon: Briefcase, label: "Experience", title: "Full Stack Engineer", sub: "Triadic Marketing · Full-time" },
  { Icon: FolderKanban, label: "Featured project", title: "The Airports Transfer", sub: "UK cab booking system" },
]

const socials = [
  { name: "GitHub", href: "https://github.com/Dark-Clover", Icon: Github },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/usman-arshad-647235247", Icon: Linkedin },
  { name: "Instagram", href: "https://www.instagram.com/usmaniii", Icon: Instagram },
  { name: "Email", href: "mailto:usman11arshad22@gmail.com", Icon: Mail },
]

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="page-frame section-container">
      <SectionHeader
        id="about-title"
        index="01"
        label="About me"
        ghost="ABOUT"
        title={
          <>
            IT Graduate <span className="text-ash">&amp;</span> Developer
          </>
        }
      />

      <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <ScrollText
            className="font-display text-[clamp(1.5rem,2.6vw,2.4rem)] font-medium leading-[1.25] tracking-[-0.025em] text-bone"
            text="I'm a 23-year-old IT graduate of Bahria University Islamabad, passionate about technology, cybersecurity, and artificial intelligence. With experience in developing ERP systems and working with international clients, I combine academic knowledge with practical skills to create innovative solutions."
          />
          <Reveal>
            <p className="mt-6 max-w-measure text-lg leading-relaxed text-ash">
              My entrepreneurial mindset drives me to constantly learn and adapt to new technologies. I thrive in
              collaborative environments and enjoy tackling complex problems with creative approaches.
            </p>
          </Reveal>

          <div className="mt-12 grid overflow-hidden rounded-[1.75rem] border border-rule sm:grid-cols-2">
            {facts.map(({ Icon, title, body }, i) => (
              <Reveal
                key={title}
                delay={i * 90}
                className="relative border-rule p-7 sm:p-8 [&:not(:first-child)]:border-t sm:[&:not(:first-child)]:border-l sm:[&:not(:first-child)]:border-t-0"
              >
                <div className="flex items-start justify-between">
                  <span className="grid size-11 place-items-center rounded-full border border-rule text-bone">
                    <Icon aria-hidden="true" className="size-[18px]" />
                  </span>
                  <span className="font-mono text-xs tabular text-ash">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold tracking-[-0.02em] text-bone">{title}</h3>
                <p className="mt-3 leading-relaxed text-ash">{body}</p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Profile card */}
        <div className="lg:col-span-5">
          <Reveal variant="clip" className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            <TiltCard max={5} className="overflow-hidden rounded-[1.75rem] border border-rule bg-[hsl(140_5%_7%)]">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src="/usman-portrait.jpg"
                  alt="Portrait of Usman Arshad"
                  fill
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="object-cover object-[50%_28%]"
                />
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[hsl(140_5%_7%)] to-transparent" />
                <span className="absolute right-5 top-5 rounded-full border border-bone/20 bg-ink/60 px-3 py-1 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-bone">
                  dev.usman
                </span>
              </div>
              <div className="relative -mt-10 px-6 pb-6 sm:px-7">
                <p className="font-display text-2xl font-semibold tracking-[-0.03em] text-bone">Usman Arshad</p>
                <p className="mt-1 text-sm text-ash">IT Graduate · Full-Stack Developer</p>

                <dl className="mt-6">
                  {profileRows.map(({ Icon, label, title, sub }) => (
                    <div key={label} className="flex gap-4 border-t border-rule py-4">
                      <Icon aria-hidden="true" className="mt-0.5 size-[18px] shrink-0 text-emerald" />
                      <div>
                        <dt className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-ash">{label}</dt>
                        <dd className="mt-1 text-bone">{title}</dd>
                        <dd className="text-sm text-ash">{sub}</dd>
                      </div>
                    </div>
                  ))}
                </dl>

                <div className="flex items-center justify-between border-t border-rule pt-5">
                  <a href="#contact" className="group inline-flex items-center gap-2 text-sm font-semibold text-bone">
                    Get in touch
                    <ArrowRight aria-hidden="true" className="size-4 text-emerald transition-transform duration-ui ease-out group-hover:translate-x-1" />
                  </a>
                  <ul className="flex gap-2">
                    {socials.map(({ name, href, Icon }) => (
                      <li key={name}>
                        <a
                          href={href}
                          {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          aria-label={href.startsWith("http") ? `${name} (opens in a new tab)` : name}
                          className="pressable grid size-10 place-items-center rounded-full border border-rule text-ash hover:border-ash/60 hover:text-bone"
                        >
                          <Icon aria-hidden="true" className="size-4" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
