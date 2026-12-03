/**
 * Board row -> project: a small plane takes off from the clicked row and flies a
 * curved route down and out of the screen while the page glides to the project,
 * where the card lights up on touchdown (see [data-landed] in globals.css).
 * Plain DOM + WAAPI along a CSS offset-path: no React state, nothing left behind.
 * Skipped under reduced motion and where offset-path is unsupported.
 */
const PLANE =
  '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>'

export function takeoff(x: number, y: number) {
  if (typeof window === "undefined") return
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
  if (!CSS.supports("offset-path", "path('M0 0L1 1')")) return

  const w = window.innerWidth
  const h = window.innerHeight
  // Climb right, then bank down off the bottom edge toward the projects below.
  const ex = Math.min(w + 60, x + w * 0.45)
  const ey = h + 80
  const path = `path('M ${x} ${y} C ${x + 140} ${y - 160}, ${ex - 40} ${y - 120}, ${ex} ${ey}')`

  const plane = document.createElement("div")
  plane.setAttribute("aria-hidden", "true")
  plane.className = "takeoff-plane"
  plane.innerHTML = PLANE
  plane.style.offsetPath = path
  // The icon points north-east; rotate so its nose follows the path.
  plane.style.offsetRotate = "auto 45deg"
  document.body.appendChild(plane)

  const trail = plane.animate(
    [
      { offsetDistance: "0%", opacity: 0, transform: "scale(0.6)" },
      { offsetDistance: "8%", opacity: 1, transform: "scale(1)", offset: 0.1 },
      { offsetDistance: "100%", opacity: 1, transform: "scale(1.25)" },
    ],
    { duration: 1100, easing: "cubic-bezier(0.45, 0, 0.55, 1)", fill: "forwards" },
  )
  trail.onfinish = () => plane.remove()
  trail.oncancel = () => plane.remove()
}
