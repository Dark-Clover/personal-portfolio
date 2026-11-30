"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { InstancedBufferAttribute, MathUtils, Matrix4, PlaneGeometry, ShaderMaterial, type InstancedMesh } from "three"
import { ATLAS_COLS, ATLAS_ROWS, TILE_H, TILE_W, fragmentShader, glyphIndex, makeAtlas, vertexShader } from "./flap-wall"

/* ---------------------------------------------------------------------------
   Scroll-linked background layer (desktop). Driven by the page scroll, not time:
   loose flap tiles hang in the side margins at different depths. Scrolling
   moves them at depth-dependent speeds (true 3D parallax), turns them through
   their flips (faster scroll = faster flips) and leans the field with scroll
   velocity. Most tiles are blank flaps; the ones that print a glyph print a
   letter of the section in view, so the margins "spell" where you are.
   Tiles never enter the content column, use no emerald, and stay dim.
   --------------------------------------------------------------------------- */

const COUNT = 26
const RANGE_Y = 42 // world units the field wraps over
const FOV = 40
const PAGE_MAX = 1440 // px, matches --page-max
const GUTTER = 64 // px, matches --page-gutter at desktop

const SECTIONS: [string, string][] = [
  ["about", "ABOUT"],
  ["skills", "SKILLS"],
  ["projects", "WORK"],
  ["resume", "RESUME"],
  ["contact", "CONTACT"],
]

const rand = (a: number, b: number) => a + Math.random() * (b - a)

type Tile = { side: 1 | -1; u: number; y: number; z: number; speed: number; phase: number; spin: number; glyph: number; lastTurn: number }

function Field({ word }: { word: React.MutableRefObject<string> }) {
  const mesh = useRef<InstancedMesh>(null)
  const { size, invalidate } = useThree()
  const atlas = useMemo(() => makeAtlas(), [])
  const geometry = useMemo(() => new PlaneGeometry(TILE_W, TILE_H), [])
  const state = useMemo(() => new Float32Array(COUNT * 4), [])
  const material = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: {
          uAtlas: { value: atlas },
          uGrid: { value: [ATLAS_COLS, ATLAS_ROWS] },
          uTile: { value: [0.102, 0.114, 0.106] },
          uInk: { value: [0.91, 0.9, 0.875] },
          uLive: { value: [0.91, 0.9, 0.875] }, // no emerald in the background
          uDim: { value: 0 },
        },
      }),
    [atlas],
  )

  const tiles = useMemo<Tile[]>(
    () =>
      Array.from({ length: COUNT }, (_, i) => {
        const z = rand(-30, -8)
        return {
          side: i % 2 === 0 ? -1 : 1,
          u: Math.random(), // position across the margin, 0 = content edge, 1 = viewport edge
          y: rand(-RANGE_Y / 2, RANGE_Y / 2),
          z,
          speed: 0.006 + (1 - (-z - 8) / 22) * 0.014, // nearer tiles travel faster: parallax
          phase: rand(0, Math.PI),
          spin: rand(0.0016, 0.0036) * (Math.random() < 0.5 ? -1 : 1),
          glyph: 0,
          lastTurn: -1,
        }
      }),
    [],
  )

  const matrix = useMemo(() => new Matrix4(), [])
  const lastScroll = useRef(0)
  const velocity = useRef(0)
  const lean = useRef(0)

  useEffect(() => {
    mesh.current?.geometry.setAttribute("aState", new InstancedBufferAttribute(state, 4))
  }, [state])

  // Render on demand: only when the page scrolls or the pointer moves (and while
  // the damped values settle). Idle page = zero GPU work for this layer.
  useEffect(() => {
    const kick = () => invalidate()
    window.addEventListener("scroll", kick, { passive: true })
    window.addEventListener("pointermove", kick, { passive: true })
    window.addEventListener("resize", kick)
    return () => {
      window.removeEventListener("scroll", kick)
      window.removeEventListener("pointermove", kick)
      window.removeEventListener("resize", kick)
    }
  }, [invalidate])

  useFrame((s, dt) => {
    const m = mesh.current
    if (!m) return
    const delta = Math.min(dt, 1 / 30)
    const y = window.scrollY
    const vh = window.innerHeight
    velocity.current = MathUtils.damp(velocity.current, (y - lastScroll.current) / Math.max(delta, 1e-3), 6, delta)
    lastScroll.current = y
    lean.current = MathUtils.damp(lean.current, MathUtils.clamp(velocity.current / 5000, -0.45, 0.45), 4, delta)

    // Fade in once the hero has scrolled away.
    const dim = MathUtils.clamp((y - vh * 0.55) / (vh * 0.6), 0, 1) * 0.5
    const u = material.uniforms.uDim
    u.value = MathUtils.damp(u.value, dim, 5, delta)

    // Off-screen behind the hero: nothing to draw.
    m.visible = u.value > 0.002
    // Keep drawing only until the damped values come to rest.
    if (Math.abs(velocity.current) > 1 || Math.abs(lean.current) > 0.001 || Math.abs(u.value - dim) > 0.002) invalidate()

    // Where the content column ends, as a fraction of the half-viewport.
    const contentHalf = Math.min(size.width, PAGE_MAX) / 2 - GUTTER + 24
    const edge = MathUtils.clamp(contentHalf / (size.width / 2), 0, 0.98)
    const aspect = size.width / size.height
    const tanHalf = Math.tan(MathUtils.degToRad(FOV / 2))
    const letters = word.current || " "

    for (let i = 0; i < COUNT; i++) {
      const t = tiles[i]
      const halfW = -t.z * tanHalf * aspect
      // Screen fraction from the content edge out to just past the viewport edge.
      const frac = edge + t.u * (1.06 - edge)
      const x = t.side * frac * halfW + TILE_W * 0.5 * t.side
      const py = MathUtils.euclideanModulo(t.y + y * t.speed + RANGE_Y / 2, RANGE_Y) - RANGE_Y / 2
      matrix.makeTranslation(x + s.pointer.x * -t.z * 0.015, py, t.z)
      m.setMatrixAt(i, matrix)

      // Flip angle is a function of scroll; a new glyph lands each time the tile passes edge-on.
      const turn = t.phase + y * t.spin * Math.PI
      const k = Math.floor(turn / Math.PI)
      if (k !== t.lastTurn) {
        if (t.lastTurn !== -1) t.glyph = Math.random() < 0.6 ? 0 : glyphIndex(letters[Math.floor(Math.random() * letters.length)])
        t.lastTurn = k
      }
      const angle = MathUtils.euclideanModulo(turn, Math.PI) - Math.PI / 2 + lean.current
      const o = i * 4
      state[o] = t.glyph
      state[o + 1] = angle
      state[o + 2] = 0
      state[o + 3] = 0
    }

    m.instanceMatrix.needsUpdate = true
    const attr = m.geometry.getAttribute("aState") as InstancedBufferAttribute | undefined
    if (attr) attr.needsUpdate = true
  })

  return <instancedMesh ref={mesh} args={[geometry, material, COUNT]} frustumCulled={false} />
}

export default function ScrollStage() {
  const word = useRef("")
  const [ready, setReady] = useState(false)

  // Track which section is in the middle of the viewport.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          const hit = SECTIONS.find(([id]) => id === e.target.id)
          if (hit) word.current = hit[1]
        })
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    SECTIONS.forEach(([id]) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  // Wait for the mono face so glyphs are drawn in it.
  useEffect(() => {
    const family = getComputedStyle(document.documentElement).getPropertyValue("--font-jetbrains").trim()
    const done = () => setReady(true)
    if (!family || !document.fonts) return done()
    document.fonts.load(`600 80px ${family}`).then(done, done)
  }, [])

  if (!ready) return null
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        frameloop="demand"
        dpr={1}
        camera={{ position: [0, 0, 0], fov: FOV, near: 0.1, far: 80 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance", stencil: false, depth: false }}
        eventSource={document.body}
        eventPrefix="client"
      >
        <Field word={word} />
      </Canvas>
    </div>
  )
}
