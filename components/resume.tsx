import type { ReactNode } from "react"
import { Download } from "lucide-react"
import ResumeDownloadButton from "./resume-download-button"
import Reveal from "./motion/reveal"
import SectionHeader from "./section-header"
import DrawLine from "./motion/draw-line"
import TechIcon from "./tech-icon"
import SplitFlap from "./board/split-flap"

type Experience = { title: string; company: string; type?: string; period: string; place?: string; skills?: string[]; description: string }

// Newest first. Roles marked from the owner's profile carry type, place and skills exactly as provided.
const experiences: Experience[] = [
  {
    title: "Full Stack Engineer",
    company: "Triadic Marketing",
    type: "Full-time",
    period: "Mar 2025 - Present",
    place: "Pakistan · On-site",
    skills: ["Next.js", "JavaScript Libraries"],
    description:
      "Developing responsive websites and mobile applications for clients. Implementing modern UI/UX designs and ensuring cross-platform compatibility.",
  },
  {
    title: "Management Team",
    company: "Zindigi Prize x Bahria",
    type: "Part-time",
    period: "Dec 2024 - Mar 2026",
    place: "Islamabad, Pakistan · Hybrid",
    description:
      "Led a team of developers and designers to create innovative solutions. Managed project timelines, delegated tasks, and ensured quality deliverables.",
  },
  {
    title: "Sales Specialist",
    company: "Touchstone Communications PK",
    type: "Part-time",
    period: "Aug 2024 - Sep 2024",
    place: "Islamabad, Pakistan · On-site",
    description: "Demonstrated strong communication and sales skills while working with international clients.",
  },
  {
    title: "Backend Developer & Firebase Integration Lead",
    company: "H2H Courses",
    period: "2023",
    skills: ["Firebase", "Stripe", "Firestore"],
    description:
      "Led backend development for an online learning platform, implementing Firebase authentication, Stripe payment integration, and Firestore database management.",
  },
  {
    title: "Custom ERP/CRM System Developer",
    company: "Freelance",
    period: "2022 - Present",
    skills: ["Microsoft Access"],
    description: "Developed comprehensive ERP systems using Microsoft Access for small businesses.",
  },
]

const education = [
  { title: "Bachelor in Information Technology", place: "Bahria University Islamabad", period: "2022 - 2026" },
  { title: "FSc (Pre-Engineering)", place: "Punjab College of Science", period: "2020 - 2021" },
  { title: "Matriculation", place: "Telecom Foundation School", period: "2018 - 2019" },
]

const certifications = [
  {
    title: "Vercel Certified in Next.js",
    issuer: "Vercel",
    description:
      "Certified in Next.js App Router, Pages Router, React Foundations, and SEO Fundamentals. This certification validates expertise in building modern web applications using Next.js and optimizing them for search engines.",
  },
  {
    title: "Google IT Support Specialist",
    issuer: "Google",
    description:
      "Comprehensive training in IT support fundamentals, computer networking, operating systems, system administration, and security.",
  },
  {
    title: "Google Certified UI/UX Designer",
    issuer: "Google",
    description:
      "Professional certification in user interface and user experience design principles, including user research, wireframing, prototyping, and usability testing. Trained in industry-standard design tools and methodologies.",
  },
  {
    title: "Google Business Intelligence",
    issuer: "Google",
    description:
      "Skills to analyze data, build dashboards, and make data-driven decisions. It covers SQL, data modeling, data visualization with tools like Looker, and core BI concepts.",
  },
]

/** One role as a card on the timeline: type chip, year flaps, title, company, details, skills. */
function RoleCard({ e }: { e: Experience }) {
  const year = e.period.match(/\d{4}/)?.[0]
  const ongoing = /present/i.test(e.period)
  return (
    <Reveal as="li" className="relative pl-10 sm:pl-14">
      {/* timeline node */}
      <span
        aria-hidden="true"
        className={`absolute left-[3px] top-8 grid size-[19px] place-items-center rounded-full border ${ongoing ? "border-emerald" : "border-rule"} bg-ink sm:left-[11px]`}
      >
        <span className={`size-[7px] rounded-full ${ongoing ? "bg-emerald" : "bg-ash/60"}`} />
      </span>
      <article className="group relative overflow-hidden rounded-[1.75rem] border border-rule bg-[hsl(140_5%_7%)] p-6 transition-colors duration-ui hover:border-ash/40 sm:p-8">
        {ongoing && <span aria-hidden="true" className="card-glow -right-48 -top-48" />}
        <div className="relative flex flex-wrap items-center gap-3">
          {year && <SplitFlap text={year} size="sm" live={ongoing} />}
          <span className="font-mono text-xs tabular text-ash">{e.period}</span>
          {e.type && (
            <span
              className={`ml-auto rounded-full px-3 py-1 text-xs font-semibold ${ongoing ? "bg-emerald text-primary-foreground" : "border border-rule text-bone/80"}`}
            >
              {e.type}
            </span>
          )}
        </div>
        <h4 className="relative mt-5 font-display text-[clamp(1.5rem,2.4vw,2.1rem)] font-semibold leading-tight tracking-[-0.035em] text-bone">
          {e.title}
        </h4>
        <p className="relative mt-1.5 text-bone/80">{e.company}</p>
        {e.place && <p className="relative text-sm text-ash">{e.place}</p>}
        <p className="relative mt-4 max-w-measure leading-relaxed text-ash">{e.description}</p>
        {e.skills && (
          <ul aria-label="Skills used" className="relative mt-5 flex flex-wrap gap-2">
            {e.skills.map((k) => (
              <li key={k} className="flex items-center gap-1.5 rounded-full border border-rule bg-ink/60 py-1.5 pl-2.5 pr-3 text-xs font-medium text-bone/85">
                <TechIcon name={k} className="size-3.5" />
                {k}
              </li>
            ))}
          </ul>
        )}
      </article>
    </Reveal>
  )
}

function SideCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Reveal className="rounded-[1.75rem] border border-rule bg-[hsl(140_5%_7%)] p-6 sm:p-7">
      <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-bone">{title}</h3>
      <ul className="mt-2">{children}</ul>
    </Reveal>
  )
}

export default function Resume() {
  return (
    <section id="resume" aria-labelledby="resume-title" className="section-container">
      <SectionHeader
        id="resume-title"
        index="04"
        label="Resume"
        ghost="JOURNEY"
        title="Where I've worked."
        aside={
          <ResumeDownloadButton size="lg">
            <Download aria-hidden="true" />
            Download Resume
          </ResumeDownloadButton>
        }
      />

      <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <div className="relative">
            {/* timeline rail that draws as you scroll */}
            <span aria-hidden="true" className="absolute bottom-0 left-[12px] top-0 w-px sm:left-[20px]">
              <span className="relative block h-full">
                <DrawLine className="absolute inset-0 block bg-rule" />
              </span>
            </span>
            <ul className="space-y-6">
              {experiences.map((e) => (
                <RoleCard key={`${e.title}-${e.company}`} e={e} />
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-5">
          <SideCard title="Education">
            {education.map((e) => (
              <li key={e.title} className="flex gap-4 border-t border-rule py-5 first:border-t-0">
                <span className="shrink-0">{e.period.match(/\d{4}/) && <SplitFlap text={e.period.match(/\d{4}/)![0]} size="xs" />}</span>
                <span>
                  <span className="block font-medium text-bone">{e.title}</span>
                  <span className="block text-sm text-ash">
                    {e.place} · {e.period}
                  </span>
                </span>
              </li>
            ))}
          </SideCard>
          <SideCard title="Certifications">
            {certifications.map((c) => (
              <li key={c.title} className="border-t border-rule py-5 first:border-t-0">
                <span className="block font-medium text-bone">{c.title}</span>
                <span className="block text-sm text-ash">{c.issuer}</span>
                <span className="mt-2 block text-sm leading-relaxed text-bone/70">{c.description}</span>
              </li>
            ))}
          </SideCard>
        </div>
      </div>
    </section>
  )
}
