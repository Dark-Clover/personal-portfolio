"use client"

import { useEffect, useRef, useState } from "react"
import { projectVideos } from "@/data/project-videos"
import { cn } from "@/lib/utils"

export const slugOf = (image: string) => image.match(/\/projects\/live\/([^/.]+)\./)?.[1]
/** What the pointer has to be over: a whole card (`.hover-host`) when it marks one, else the image frame. */
const hostOf = (el: Element) => el.closest<HTMLElement>(".hover-host") ?? el.closest<HTMLElement>(".hover-frame")

export const hasVideo = (image: string) => {
  const s = slugOf(image)
  return !!s && projectVideos.has(s)
}

/**
 * A short recording of the live site, laid over the screenshot. It loads nothing
 * until the pointer first enters its card or frame, then plays
 * while hovered and fades back to the screenshot on leave. Mouse and trackpad only;
 * touch and reduced motion keep the still screenshot.
 */
export default function HoverVideo({ image, className }: { image: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [on, setOn] = useState(false)
  const slug = slugOf(image)

  useEffect(() => {
    const video = ref.current
    const frame = video && hostOf(video)
    if (!video || !frame || !slug) return
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let hovering = false
    const enter = () => {
      hovering = true
      // Load on first hover only; afterwards restart from the top.
      if (!video.getAttribute("src")) video.src = `/projects/video/${slug}.mp4`
      else video.currentTime = 0
      video.play().catch(() => {})
    }
    const leave = () => {
      hovering = false
      setOn(false)
      video.pause()
    }
    const playing = () => hovering && setOn(true)
    frame.addEventListener("pointerenter", enter)
    frame.addEventListener("pointerleave", leave)
    video.addEventListener("playing", playing)
    return () => {
      frame.removeEventListener("pointerenter", enter)
      frame.removeEventListener("pointerleave", leave)
      video.removeEventListener("playing", playing)
    }
  }, [slug])

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      className={cn(
        "pointer-events-none absolute inset-0 z-[1] size-full object-cover object-top transition-opacity duration-500 ease-out",
        on ? "opacity-100" : "opacity-0",
        className,
      )}
    />
  )
}
