import Image from "next/image"
import type { CSSProperties } from "react"
import { FULL_SHOT_W, fullShots } from "@/data/project-shots"
import { cn } from "@/lib/utils"
import HoverVideo, { hasVideo, slugOf } from "./hover-video"

/** Frame is 16:10, so it shows this many px of a 1440px-wide page. */
const FRAME_H = (FULL_SHOT_W * 10) / 16

const hint = cn(
  "scroll-shot-hint pointer-events-none absolute bottom-3 left-1/2 z-[2] hidden -translate-x-1/2 items-center gap-2 rounded-full border border-rule bg-ink/85 px-3 py-1.5",
  "font-mono text-[0.65rem] uppercase tracking-[0.14em] text-bone/80 transition-opacity duration-ui",
)

/**
 * A project screenshot inside the browser frame. When a full-page capture
 * exists, hovering the card scrolls the whole site through the frame (slow and
 * even on the way down, quick on the way back). Touch and reduced motion get
 * the static top of the page.
 */
export default function ScrollShot({ image, alt, priority }: { image: string; alt: string; priority?: boolean }) {
  const slug = slugOf(image)
  const h = slug ? fullShots[slug] : undefined

  // A recording of the live site beats a scrolling screenshot: play it on hover.
  if (hasVideo(image)) {
    return (
      <>
        <Image src={image} alt={alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-top" priority={priority} />
        <HoverVideo image={image} />
        <span aria-hidden="true" className={hint}>
          <span aria-hidden="true" className="size-0 border-y-[4px] border-l-[7px] border-y-transparent border-l-current" />
          Hover to watch it live
        </span>
      </>
    )
  }

  if (!slug || !h || h <= FRAME_H * 1.2) {
    return (
      <Image
        src={image}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="object-cover object-top transition-transform duration-[1200ms] ease-out group-hover:scale-105"
        priority={priority}
      />
    )
  }

  // Travel = the part of the page below the first screen, as a % of the image's own height.
  const travel = (1 - FRAME_H / h) * 100
  const seconds = Math.min(14, Math.max(4, (h / FRAME_H) * 1.4))

  return (
    <>
      <Image
        src={`/projects/full/${slug}.webp`}
        alt={alt}
        width={FULL_SHOT_W}
        height={h}
        sizes="(min-width: 1024px) 50vw, 100vw"
        priority={priority}
        style={{ "--travel": `-${travel.toFixed(2)}%`, "--scroll-dur": `${seconds.toFixed(1)}s` } as CSSProperties}
        className="scroll-shot absolute inset-x-0 top-0 h-auto w-full"
      />
      <span aria-hidden="true" className={hint}>
        <span className="scroll-shot-mouse" />
        Hover to scroll the site
      </span>
    </>
  )
}
