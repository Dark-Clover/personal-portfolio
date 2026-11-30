import {
  siReact,
  siNextdotjs,
  siTypescript,
  siJavascript,
  siTailwindcss,
  siFramer,
  siNodedotjs,
  siFirebase,
  siSupabase,
  siStripe,
  siFlutter,
  siGit,
  siDocker,
  siGithubactions,
  siPython,
  siLinux,
  siCplusplus,
  siHtml5,
  siMysql,
  siFigma,
  siVercel,
  siGsap,
  siThreedotjs,
  siPrisma,
  siPostgresql,
  siResend,
  siPaypal,
  siShopify,
  siZod,
  siWhatsapp,
  siBetterauth,
  type SimpleIcon,
} from "simple-icons"
import { Braces, BrainCircuit, CalendarClock, Clock, CreditCard, Database, FileText, Languages, Mail, Network, ShieldCheck, Video, Webhook, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

/** Brand marks from Simple Icons (CC0). Unknown names fall back to a neutral glyph or nothing. */
const brands: Record<string, SimpleIcon> = {
  react: siReact,
  "react native": siReact,
  "next.js": siNextdotjs,
  typescript: siTypescript,
  javascript: siJavascript,
  "tailwind css": siTailwindcss,
  "react.js": siReact,
  "framer motion": siFramer,
  "node.js": siNodedotjs,
  firebase: siFirebase,
  firestore: siFirebase,
  supabase: siSupabase,
  stripe: siStripe,
  flutter: siFlutter,
  git: siGit,
  docker: siDocker,
  "ci/cd": siGithubactions,
  python: siPython,
  linux: siLinux,
  "c++": siCplusplus,
  "html/css": siHtml5,
  sql: siMysql,
  figma: siFigma,
  vercel: siVercel,
  gsap: siGsap,
  "three.js": siThreedotjs,
  prisma: siPrisma,
  postgresql: siPostgresql,
  resend: siResend,
  paypal: siPaypal,
  shopify: siShopify,
  zod: siZod,
  whatsapp: siWhatsapp,
  "whatsapp api": siWhatsapp,
  "better auth": siBetterauth,
  "react three fiber": siThreedotjs,
  motion: siFramer,
}

const generic: Record<string, LucideIcon> = {
  "authorize.net": CreditCard,
  "payment integration": CreditCard,
  "microsoft access": Database,
  database: Database,
  cybersecurity: ShieldCheck,
  "machine learning": BrainCircuit,
  nlp: Languages,
  networking: Network,
  "rest apis": Braces,
  webhooks: Webhook,
  "stripe webhooks": Webhook,
  "cron jobs": Clock,
  "pdf generation": FileText,
  "calendar sync": CalendarClock,
  nodemailer: Mail,
  zoom: Video,
}

/** True for named technologies (logo or payment provider); false for features like "Booking System". */
export function isTech(name: string) {
  const k = name.toLowerCase()
  return k in brands || k === "authorize.net"
}

export function hasTechIcon(name: string) {
  const k = name.toLowerCase()
  return k in brands || k in generic
}

/**
 * Bone by default (four-tone discipline); the real brand colour shows when a
 * parent with the `group` class is hovered.
 */
export default function TechIcon({ name, className }: { name: string; className?: string }) {
  const k = name.toLowerCase()
  const brand = brands[k]
  if (brand) {
    // Very dark marks (Next.js, Vercel) keep bone on hover so they stay visible on ink.
    const hex = ["000000", "111111", "181717"].includes(brand.hex) ? "E8E6DF" : brand.hex
    return (
      <svg
        role="img"
        aria-hidden="true"
        viewBox="0 0 24 24"
        style={{ ["--brand" as string]: `#${hex}` }}
        className={cn("size-4 shrink-0 fill-current text-bone/70 transition-colors duration-ui group-hover:text-[var(--brand)]", className)}
      >
        <path d={brand.path} />
      </svg>
    )
  }
  const Generic = generic[k]
  if (Generic) return <Generic aria-hidden="true" className={cn("size-4 shrink-0 text-bone/70", className)} />
  return null
}
