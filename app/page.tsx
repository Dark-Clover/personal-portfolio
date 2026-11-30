import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import About from "@/components/about"
import Skills from "@/components/skills"
import ProjectShowcase from "@/components/project-showcase"
import Resume from "@/components/resume"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import DeparturesBoard from "@/components/board/departures-board"
import { Toaster } from "@/components/ui/toaster"
import Accessibility from "@/components/accessibility"
import SmoothScroll from "@/components/motion/smooth-scroll"
import Cursor from "@/components/motion/cursor"
import VelocityMarquee from "@/components/motion/velocity-marquee"
import ScrollStageGate from "@/components/three/scroll-stage-gate"
import CommandMenu from "@/components/command-menu"

/**
 * Server-rendered single page. Every section's content is in the initial HTML,
 * so first paint, crawlers and no-JS visitors all get the real portfolio;
 * motion and WebGL layer on top in the browser.
 */
export default function Home() {
  return (
    <SmoothScroll>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <ScrollStageGate />

      <Navbar />

      <main id="main-content" tabIndex={-1} className="relative z-10 outline-none">
        <Hero />
        <div className="page-frame pb-8 pt-16 md:pt-24">
          <DeparturesBoard />
        </div>
        <VelocityMarquee
          rows={[
            ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Node.js"],
            ["Firebase", "Supabase", "Stripe", "React Native", "Flutter", "Python"],
          ]}
        />
        <About />
        <Skills />
        <ProjectShowcase />
        <div className="page-frame">
          <Resume />
          <Contact />
        </div>
      </main>

      <div className="relative z-10">
        <Footer />
      </div>

      <Toaster />
      <Accessibility />
      <Cursor />
      <CommandMenu />
    </SmoothScroll>
  )
}
