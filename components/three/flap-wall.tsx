"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import {
  CanvasTexture,
  InstancedBufferAttribute,
  LinearFilter,
  MathUtils,
  Matrix4,
  Plane,
  PlaneGeometry,
  ShaderMaterial,
  Vector3,
  type Group,
  type InstancedMesh,
} from "three"

/* ---------------------------------------------------------------------------
   A wall of split-flap tiles rendered as ONE instanced mesh.
   Each tile has per-instance state: glyph index, flip angle, highlight, glow.
   Flips are real rotations about the tile's horizontal axis: 0 -> 90deg (edge on),
   the glyph swaps, then -90deg -> 0, which reads as one continuous flap.
   --------------------------------------------------------------------------- */

export const CHARSET = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-./:+&@%·"
export const ATLAS_COLS = 8
export const ATLAS_ROWS = Math.ceil(CHARSET.length / ATLAS_COLS)
const CELL_W = 96
const CELL_H = 134
export const glyphIndex = (c: string) => Math.max(0, CHARSET.indexOf(c.toUpperCase()))
export const RANDOM_GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"

export const TILE_W = 1
export const TILE_H = 1.38
const GAP_X = 0.08
const GAP_Y = 0.12
const FLIP_TIME = 0.09 // seconds per flap (half turn in, half out)

type Layout = { cols: number; rows: number; lines: { row: number; text: string; hi?: boolean }[] }

const DESKTOP: Layout = {
  cols: 26,
  rows: 7,
  lines: [
    { row: 2, text: "USMAN ARSHAD" },
    { row: 4, text: "FULL-STACK DEVELOPER", hi: true },
  ],
}

const PHONE: Layout = {
  cols: 12,
  rows: 8,
  lines: [
    { row: 2, text: "USMAN" },
    { row: 3, text: "ARSHAD" },
    { row: 5, text: "FULL-STACK", hi: true },
    { row: 6, text: "DEVELOPER", hi: true },
  ],
}

/** Draws every glyph once into a texture sheet, in the page's own mono face. */
export function makeAtlas() {
  const canvas = document.createElement("canvas")
  canvas.width = ATLAS_COLS * CELL_W
  canvas.height = ATLAS_ROWS * CELL_H
  const ctx = canvas.getContext("2d")!
  const family =
    getComputedStyle(document.documentElement).getPropertyValue("--font-jetbrains").trim() || "ui-monospace, monospace"
  ctx.fillStyle = "#000"
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.fillStyle = "#fff"
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.font = `600 ${Math.round(CELL_H * 0.62)}px ${family}`
  Array.from(CHARSET).forEach((ch, i) => {
    const x = (i % ATLAS_COLS) * CELL_W + CELL_W / 2
    const y = Math.floor(i / ATLAS_COLS) * CELL_H + CELL_H / 2 + CELL_H * 0.03
    ctx.fillText(ch, x, y)
  })
  const tex = new CanvasTexture(canvas)
  tex.minFilter = LinearFilter
  tex.magFilter = LinearFilter
  tex.generateMipmaps = false
  return tex
}

export const vertexShader = /* glsl */ `
  attribute vec4 aState; // x glyph, y angle, z highlight, w glow
  varying vec2 vUv;
  varying float vGlyph;
  varying float vShade;
  varying float vHi;
  varying float vGlow;
  void main() {
    vUv = uv;
    vGlyph = aState.x;
    vHi = aState.z;
    vGlow = aState.w;
    float a = aState.y;
    vec3 p = position;
    // rotate about the tile's horizontal axis
    vec3 r = vec3(p.x, p.y * cos(a), p.y * sin(a));
    // light from above-front: tiles darken as they turn away
    vShade = 0.62 + 0.38 * cos(a) - 0.12 * sin(a);
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(r, 1.0);
  }
`

export const fragmentShader = /* glsl */ `
  uniform sampler2D uAtlas;
  uniform vec2 uGrid;
  uniform vec3 uTile;
  uniform vec3 uInk;
  uniform vec3 uLive;
  uniform float uDim;
  varying vec2 vUv;
  varying float vGlyph;
  varying float vShade;
  varying float vHi;
  varying float vGlow;
  void main() {
    float col = mod(vGlyph, uGrid.x);
    float row = floor(vGlyph / uGrid.x);
    vec2 cell = vec2(col, uGrid.y - 1.0 - row);
    vec2 inset = vec2(0.04, 0.02);
    vec2 uv = (cell + inset + vUv * (1.0 - 2.0 * inset)) / uGrid;
    float g = texture2D(uAtlas, uv).r;

    vec3 tile = uTile * (1.0 + max(vGlow, 0.0) * 0.9 + min(vGlow, 0.0) * 0.4);
    vec3 ink = mix(uInk, uLive, vHi);
    // negative glow = recessed tile (background layers): sink ink and tile together
    ink *= 1.0 + min(vGlow, 0.0);
    vec3 c = mix(tile, ink, g);

    // the seam across the middle of every flap
    float seam = smoothstep(0.0, 0.012, abs(vUv.y - 0.5));
    c *= mix(0.25, 1.0, seam);
    // soft edge so neighbouring tiles read as separate flaps
    vec2 e = min(vUv, 1.0 - vUv);
    c *= mix(0.55, 1.0, smoothstep(0.0, 0.035, min(e.x, e.y * 1.38)));

    // uDim < 1 sinks the whole tile toward the page ground (background layers)
    gl_FragColor = vec4(mix(vec3(0.043, 0.051, 0.047), c * vShade, uDim), 1.0);
  }
`

type TileAnim = {
  glyph: number // currently shown
  target: number // what the tile should settle on
  queue: number[] // glyphs to pass through before settling
  t: number // 0..1 progress of the current flap, -1 idle
  delay: number // seconds before the next flap starts
  cooldown: number
  hi: number
  glow: number
}

function Wall({ layout, progress, onReady }: { layout: Layout; progress: React.MutableRefObject<number>; onReady: () => void }) {
  const mesh = useRef<InstancedMesh>(null)
  const group = useRef<Group>(null)
  const { camera, size, raycaster, pointer } = useThree()
  const count = layout.cols * layout.rows

  const atlas = useMemo(() => makeAtlas(), [])
  const geometry = useMemo(() => new PlaneGeometry(TILE_W, TILE_H), [])
  const state = useMemo(() => new Float32Array(count * 4), [count])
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
          uLive: { value: [0.063, 0.725, 0.506] },
          uDim: { value: 1 },
        },
      }),
    [atlas],
  )

  // Per-tile animation state + the intro cascade (each lettered tile cycles a few glyphs first).
  const tiles = useMemo<TileAnim[]>(() => {
    const arr: TileAnim[] = Array.from({ length: count }, () => ({
      glyph: 0,
      target: 0,
      queue: [],
      t: -1,
      delay: 0,
      cooldown: 0,
      hi: 0,
      glow: 0,
    }))
    layout.lines.forEach(({ row, text, hi }) => {
      const start = Math.floor((layout.cols - text.length) / 2)
      Array.from(text).forEach((ch, i) => {
        const idx = row * layout.cols + start + i
        const tile = arr[idx]
        tile.target = glyphIndex(ch)
        tile.hi = hi ? 1 : 0
        if (ch !== " ") {
          const spins = 4 + Math.floor(Math.random() * 6)
          tile.queue = Array.from({ length: spins }, () => glyphIndex(RANDOM_GLYPHS[Math.floor(Math.random() * RANDOM_GLYPHS.length)]))
          tile.queue.push(tile.target)
          tile.delay = 0.35 + (start + i) * 0.035 + row * 0.06
        }
      })
    })
    return arr
  }, [count, layout])

  // Place the tiles once.
  useEffect(() => {
    const m = mesh.current
    if (!m) return
    const mat = new Matrix4()
    const w = layout.cols * (TILE_W + GAP_X) - GAP_X
    const h = layout.rows * (TILE_H + GAP_Y) - GAP_Y
    for (let r = 0; r < layout.rows; r++) {
      for (let c = 0; c < layout.cols; c++) {
        const i = r * layout.cols + c
        mat.makeTranslation(c * (TILE_W + GAP_X) - w / 2 + TILE_W / 2, h / 2 - r * (TILE_H + GAP_Y) - TILE_H / 2, 0)
        m.setMatrixAt(i, mat)
      }
    }
    m.instanceMatrix.needsUpdate = true
    m.geometry.setAttribute("aState", new InstancedBufferAttribute(state, 4))
    if (process.env.NODE_ENV !== "production") (window as unknown as { __wall: unknown }).__wall = { tiles, state }
    requestAnimationFrame(onReady)
  }, [layout, state, onReady])

  // Fit the wall's lettered area to the viewport width.
  useEffect(() => {
    const visibleCols = layout === PHONE ? layout.cols + 0.6 : 23.5
    const wallW = visibleCols * (TILE_W + GAP_X)
    const fov = MathUtils.degToRad((camera as { fov?: number }).fov ?? 30)
    const aspect = size.width / size.height
    const distW = wallW / 2 / (Math.tan(fov / 2) * aspect)
    const distH = (layout.rows * (TILE_H + GAP_Y)) / 2 / Math.tan(fov / 2)
    camera.userData.baseZ = Math.max(distW, distH * 0.92)
  }, [camera, size, layout])

  const plane = useMemo(() => new Plane(new Vector3(0, 0, 1), 0), [])
  const hit = useMemo(() => new Vector3(), [])
  const local = useMemo(() => new Vector3(), [])
  const ambientClock = useRef(0)

  useFrame((s, dt) => {
    const m = mesh.current
    const g = group.current
    if (!m || !g) return
    const delta = Math.min(dt, 1 / 30)
    const p = progress.current

    // Camera: fit + mouse parallax + pull back while the hero scrolls away.
    const baseZ = (camera.userData.baseZ as number) || 30
    camera.position.x = MathUtils.damp(camera.position.x, pointer.x * 1.2, 2.5, delta)
    camera.position.y = MathUtils.damp(camera.position.y, pointer.y * 0.8 - p * 2, 2.5, delta)
    camera.position.z = MathUtils.damp(camera.position.z, baseZ + p * baseZ * 0.35, 3, delta)
    camera.lookAt(0, -p * 1.5, 0)
    // The wall tips back into the distance as you scroll (3D parallax).
    g.rotation.x = MathUtils.damp(g.rotation.x, -p * 0.75 + pointer.y * 0.04, 4, delta)
    g.rotation.y = MathUtils.damp(g.rotation.y, pointer.x * 0.06, 3, delta)

    // Pointer ripple: tiles near the cursor flip through a glyph and come back.
    raycaster.setFromCamera(pointer, camera)
    const hasHit = raycaster.ray.intersectPlane(plane, hit)
    if (hasHit) {
      local.copy(hit)
      g.worldToLocal(local)
    }
    const w = layout.cols * (TILE_W + GAP_X) - GAP_X
    const h = layout.rows * (TILE_H + GAP_Y) - GAP_Y

    // Ambient life on blank tiles.
    ambientClock.current += delta
    if (ambientClock.current > 0.18) {
      ambientClock.current = 0
      const i = Math.floor(Math.random() * count)
      const tile = tiles[i]
      if (tile.target === 0 && tile.t < 0 && tile.queue.length === 0) {
        const ch = glyphIndex(RANDOM_GLYPHS[Math.floor(Math.random() * RANDOM_GLYPHS.length)])
        tile.queue = [ch, ch, ch, ch, ch, ch, 0]
      }
    }

    let dirty = false
    for (let i = 0; i < count; i++) {
      const tile = tiles[i]
      const r = Math.floor(i / layout.cols)
      const c = i % layout.cols

      if (hasHit && s.size.width > 0) {
        const x = c * (TILE_W + GAP_X) - w / 2 + TILE_W / 2
        const y = h / 2 - r * (TILE_H + GAP_Y) - TILE_H / 2
        const d = Math.hypot(local.x - x, (local.y - y) * 0.8)
        const glow = d < 2.4 ? 1 - d / 2.4 : 0
        if (Math.abs(glow - tile.glow) > 0.01) {
          tile.glow = MathUtils.damp(tile.glow, glow * 0.35, 8, delta)
          dirty = true
        }
        if (d < 1.1 && tile.t < 0 && tile.queue.length === 0 && tile.cooldown <= 0) {
          const rnd = glyphIndex(RANDOM_GLYPHS[Math.floor(Math.random() * RANDOM_GLYPHS.length)])
          tile.queue = [rnd, tile.target]
          tile.cooldown = 0.9
        }
      } else if (tile.glow > 0.001) {
        tile.glow = MathUtils.damp(tile.glow, 0, 6, delta)
        dirty = true
      }
      if (tile.cooldown > 0) tile.cooldown -= delta

      // Flap state machine.
      if (tile.t < 0 && tile.queue.length) {
        if (tile.delay > 0) tile.delay -= delta
        else tile.t = 0
      }
      let angle = 0
      if (tile.t >= 0) {
        tile.t += delta / FLIP_TIME
        if (tile.t >= 0.5 && tile.queue.length && state[i * 4] !== tile.queue[0]) {
          tile.glyph = tile.queue[0] // swap while edge-on
        }
        if (tile.t >= 1) {
          tile.queue.shift()
          tile.t = tile.queue.length ? 0 : -1
        }
        const t = Math.min(Math.max(tile.t, 0), 1)
        angle = t < 0.5 ? (t / 0.5) * (Math.PI / 2) : -(1 - (t - 0.5) / 0.5) * (Math.PI / 2)
        dirty = true
      }

      const o = i * 4
      if (state[o] !== tile.glyph || state[o + 1] !== angle || state[o + 2] !== tile.hi || state[o + 3] !== tile.glow) {
        state[o] = tile.glyph
        state[o + 1] = angle
        state[o + 2] = tile.hi
        state[o + 3] = tile.glow
        dirty = true
      }
    }
    if (dirty) {
      const attr = m.geometry.getAttribute("aState") as InstancedBufferAttribute | undefined
      if (attr) attr.needsUpdate = true
    }
  })

  return (
    <group ref={group}>
      <instancedMesh ref={mesh} args={[geometry, material, count]} frustumCulled={false} />
    </group>
  )
}

export default function FlapWall({
  phone,
  progress,
  onReady,
}: {
  phone: boolean
  progress: React.MutableRefObject<number>
  onReady: () => void
}) {
  const wrapper = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)
  const [fontReady, setFontReady] = useState(false)

  // Wait for the mono face so the atlas is drawn in it, not a fallback.
  useEffect(() => {
    const family = getComputedStyle(document.documentElement).getPropertyValue("--font-jetbrains").trim()
    const done = () => setFontReady(true)
    if (!family || !document.fonts) return done()
    document.fonts.load(`600 80px ${family}`).then(done, done)
  }, [])

  // Pause rendering when the hero is off-screen.
  useEffect(() => {
    const el = wrapper.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={wrapper} className="absolute inset-0" aria-hidden="true">
      {fontReady && (
        <Canvas
          frameloop={visible ? "always" : "never"}
          dpr={[1, phone ? 1.5 : 2]}
          camera={{ position: [0, 0, 30], fov: 30, near: 0.1, far: 200 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          style={{ pointerEvents: "none" }}
          eventSource={typeof document !== "undefined" ? document.body : undefined}
          eventPrefix="client"
        >
          <Wall layout={phone ? PHONE : DESKTOP} progress={progress} onReady={onReady} />
        </Canvas>
      )}
    </div>
  )
}
