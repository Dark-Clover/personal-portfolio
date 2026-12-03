import SplitFlap from "./board/split-flap"
import Terminal from "./terminal"
import SectionHeader from "./section-header"
import Reveal from "./motion/reveal"
import TechIcon, { isTech } from "./tech-icon"
import { projects } from "@/data/projects"

// proficiency is the owner's own rating; skills added from project work carry none (never invented)
type Skill = { name: string; proficiency?: number; category: string }

const skills: Skill[] = [
  { name: "React", proficiency: 95, category: "Frontend" },
  { name: "Next.js", proficiency: 90, category: "Frontend" },
  { name: "TypeScript", proficiency: 85, category: "Frontend" },
  { name: "Tailwind CSS", proficiency: 92, category: "Frontend" },
  { name: "Framer Motion", proficiency: 88, category: "Frontend" },
  { name: "GSAP", category: "Frontend" },
  { name: "Three.js", category: "Frontend" },
  { name: "React Three Fiber", category: "Frontend" },
  { name: "JavaScript", category: "Frontend" },
  { name: "HTML/CSS", category: "Frontend" },
  { name: "Node.js", proficiency: 80, category: "Backend" },
  { name: "Firebase", proficiency: 90, category: "Backend" },
  { name: "Supabase", proficiency: 85, category: "Backend" },
  { name: "Firestore", category: "Backend" },
  { name: "SQL", category: "Backend" },
  { name: "PostgreSQL", category: "Backend" },
  { name: "Prisma", category: "Backend" },
  { name: "Better Auth", category: "Backend" },
  { name: "Zod", category: "Backend" },
  // Payments: every provider below is wired into a live client project
  { name: "Stripe", proficiency: 82, category: "Payments" },
  { name: "Authorize.net", category: "Payments" },
  { name: "PayPal", category: "Payments" },
  { name: "Shopify", category: "Payments" },
  { name: "Stripe Webhooks", category: "Payments" },
  // APIs & integrations, as found in the project repos
  { name: "REST APIs", category: "APIs & Integrations" },
  { name: "Webhooks", category: "APIs & Integrations" },
  { name: "Cron Jobs", category: "APIs & Integrations" },
  { name: "Resend", category: "APIs & Integrations" },
  { name: "Nodemailer", category: "APIs & Integrations" },
  { name: "Calendar Sync", category: "APIs & Integrations" },
  { name: "Zoom", category: "APIs & Integrations" },
  { name: "WhatsApp", category: "APIs & Integrations" },
  { name: "PDF Generation", category: "APIs & Integrations" },
  { name: "React Native", proficiency: 75, category: "Mobile" },
  { name: "Flutter", proficiency: 70, category: "Mobile" },
  { name: "Git", proficiency: 88, category: "DevOps" },
  { name: "Docker", proficiency: 65, category: "DevOps" },
  { name: "CI/CD", proficiency: 70, category: "DevOps" },
  { name: "Vercel", category: "DevOps" },
  { name: "Cybersecurity", proficiency: 75, category: "Security" },
  { name: "Machine Learning", proficiency: 60, category: "AI" },
  { name: "NLP", proficiency: 65, category: "AI" },
  { name: "Linux", category: "DevOps" },
  { name: "Python", category: "Languages" },
  { name: "C++", category: "Languages" },
  { name: "UI/UX Design", category: "Also" },
  { name: "Networking", category: "Also" },
  { name: "Microsoft Access", category: "Also" },
  { name: "Project Management", category: "Also" },
  { name: "Critical Thinking", category: "Also" },
]

const categories = ["Frontend", "Backend", "Payments", "APIs & Integrations", "Mobile", "DevOps", "Languages", "Security", "AI", "Also"]

// Real counts, derived from the project list so they stay true as projects are added.
const clientProjects = projects.filter((p) => p.category === "professional")
const techUsed = new Set(projects.flatMap((p) => p.tags.filter(isTech)))
const countries = new Set(clientProjects.map((p) => p.board?.region).filter(Boolean))

const stats = [
  { label: "Years Experience", value: "2+" },
  { label: "Client Projects", value: String(clientProjects.length) },
  { label: "Technologies Used", value: String(techUsed.size) },
  { label: "Countries Served", value: String(countries.size) },
]

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="page-frame section-container">
      <SectionHeader
        id="skills-title"
        index="02"
        label="Skills & Expertise"
        ghost="STACK"
        title="Tools I ship with."
        aside={<p className="leading-relaxed">A comprehensive overview of my technical skills and proficiency levels across different domains</p>}
      />

      <div className="mt-14 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-12">
        {/* Interactive terminal: proves it rather than claims it */}
        <div className="min-w-0 lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:h-[min(36rem,72vh)]">
            <Reveal variant="clip" className="h-full overflow-hidden rounded-[1.75rem]">
              <Terminal />
            </Reveal>
          </div>
        </div>

        <div className="grid min-w-0 gap-6 lg:col-span-7">
          {categories.map((cat, ci) => {
            const list = skills.filter((s) => s.category === cat)
            return (
              <Reveal key={cat} delay={ci * 50} className="spotlight relative overflow-hidden rounded-[1.75rem] border border-rule bg-[hsl(140_5%_7%)] p-5 sm:p-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-bone">{cat}</h3>
                  <span className="font-mono text-xs tabular text-ash">{String(list.length).padStart(2, "0")}</span>
                </div>
                <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 xl:grid-cols-4">
                  {list.map((s) => (
                    <li
                      key={s.name}
                      className="group flex flex-col gap-3 rounded-2xl border border-rule bg-ink/60 p-3.5 transition-[border-color,transform] duration-ui ease-out hover:-translate-y-0.5 hover:border-ash/50"
                    >
                      <span className="flex items-center justify-between">
                        <TechIcon name={s.name} className="size-5" />
                        {s.proficiency !== undefined && <span className="font-mono text-[0.7rem] tabular text-ash">{s.proficiency}%</span>}
                      </span>
                      <span className="text-sm font-medium text-bone">{s.name}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )
          })}
        </div>
      </div>

      <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 rounded-[1.75rem] border border-rule p-6 sm:p-8 md:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} className="flex flex-col-reverse gap-3">
            <dt className="text-sm text-ash">{s.label}</dt>
            <dd>
              <SplitFlap text={s.value} size="lg" offset={i * 3} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
