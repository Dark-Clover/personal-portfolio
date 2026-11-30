import { Github, Linkedin, Instagram, Mail, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import ResumeDownloadButton from "./resume-download-button"

const socials = [
  { name: "GitHub", href: "https://github.com/Dark-Clover", Icon: Github, external: true },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/usman-arshad-647235247", Icon: Linkedin, external: true },
  { name: "Instagram", href: "https://www.instagram.com/usmaniii", Icon: Instagram, external: true },
  { name: "Email", href: "mailto:usman11arshad22@gmail.com", Icon: Mail, external: false },
]

const nav = ["Home", "About", "Projects", "Resume", "Contact"]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="overflow-hidden border-t border-rule pt-16">
      <div className="page-frame">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-display text-2xl font-semibold tracking-[-0.03em] text-bone">Usman Arshad</p>
          <p className="mt-4 max-w-sm leading-relaxed text-ash">
            Full-stack developer specializing in web and mobile applications with expertise in Firebase, React, and
            Flutter.
          </p>
          <ul className="mt-6 flex gap-2">
            {socials.map(({ name, href, Icon, external }) => (
              <li key={name}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  aria-label={external ? `${name} (opens in a new tab)` : name}
                  className="pressable grid size-11 place-items-center rounded-sm border border-rule text-ash hover:border-ash/60 hover:text-bone"
                >
                  <Icon aria-hidden="true" className="size-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <h2 className="text-sm font-medium text-bone">Navigation</h2>
          <ul className="mt-4 space-y-1">
            {nav.map((item) => (
              <li key={item}>
                <a href={`#${item.toLowerCase()}`} className="inline-block py-1.5 text-ash transition-colors duration-ui hover:text-bone">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="text-sm font-medium text-bone">Connect</h2>
          <p className="mt-4 leading-relaxed text-ash">Feel free to reach out for collaborations or just a friendly chat!</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild variant="outline">
              <a href="#contact">
                <Mail aria-hidden="true" />
                Contact Me
              </a>
            </Button>
            <ResumeDownloadButton variant="outline" />
          </div>
        </div>
      </div>

      <div className="mt-16 flex flex-col gap-3 border-t border-rule pt-8 text-sm text-ash md:flex-row md:items-center md:justify-between">
        <p className="font-mono">
          <span className="text-bone/70">const</span> copyright = <span className="text-bone">&quot;{currentYear} Usman Arshad&quot;</span>;
        </p>
        <p className="flex items-center gap-1.5">
          Designed &amp; Built with <Heart aria-label="love" className="size-4 text-bone" /> by Usman Arshad
        </p>
      </div>
      </div>

      {/* Closing wordmark: the brand mark at architectural scale */}
      <div className="mt-12 select-none">
        <p aria-hidden="true" className="whitespace-nowrap text-center font-mono text-[18.5vw] font-semibold leading-[0.8] tracking-[-0.06em] text-bone/[0.14]">
          <span className="text-emerald/40">dev</span>.usman
        </p>
      </div>
    </footer>
  )
}
