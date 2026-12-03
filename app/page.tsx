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
import Spotlight from "@/components/motion/spotlight"
import DotGrid from "@/components/motion/dot-grid"
import BoardingIntro from "@/components/boarding-intro"

/**
 * Server-rendered single page. Every section's content is in the initial HTML,
 * so first paint, crawlers and no-JS visitors all get the real portfolio;
 * motion and WebGL layer on top in the browser.
 */
export default function Home() {
  return (
    <SmoothScroll>
      <BoardingIntro />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <ScrollStageGate />

      <Navbar />

      <main id="main-content" tabIndex={-1} className="relative z-10 outline-none">
        <Hero />
        <div className="relative">
          {/* Pixel panel behind the board; fades out at the edges so it never boxes the section */}
          <DotGrid className="[mask-image:radial-gradient(ellipse_75%_70%_at_50%_45%,#000_30%,transparent_80%)]" />
          <div className="page-frame relative pb-8 pt-16 md:pt-24">
            <DeparturesBoard />
          </div>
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
      <Spotlight />
    </SmoothScroll>
  )
}
