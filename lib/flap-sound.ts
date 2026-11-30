/**
 * Optional split-flap clatter, synthesized with Web Audio (no audio files).
 * Off by default; the visitor turns it on (that click also unlocks audio).
 * A global scheduler spaces clicks out and caps each burst, so a whole board
 * settling at once sounds like one board, not a hailstorm.
 */
const KEY = "flap-sound"
const EVENT = "flap-sound-change"
const MIN_GAP = 0.028 // s between clicks
const MAX_AHEAD = 1.4 // s: never queue further ahead than this

let ctx: AudioContext | null = null
let noise: AudioBuffer | null = null
let nextAt = 0

export function isSoundOn() {
  if (typeof window === "undefined") return false
  try {
    return localStorage.getItem(KEY) === "on"
  } catch {
    return false
  }
}

export function setSound(on: boolean) {
  try {
    localStorage.setItem(KEY, on ? "on" : "off")
  } catch {}
  if (on) {
    ensure()
    void ctx?.resume()
    clatter(6)
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: on }))
}

export function onSoundChange(fn: (on: boolean) => void) {
  const h = (e: Event) => fn((e as CustomEvent<boolean>).detail)
  window.addEventListener(EVENT, h)
  return () => window.removeEventListener(EVENT, h)
}

function ensure() {
  if (ctx) return
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
  if (!AC) return
  ctx = new AC()
  // 40ms of white noise, reused for every click.
  noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.04), ctx.sampleRate)
  const d = noise.getChannelData(0)
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
}

/** One flap: a band-passed noise tick with a fast decay, pitch varied a little. */
function click(at: number, gain: number) {
  if (!ctx || !noise) return
  const src = ctx.createBufferSource()
  src.buffer = noise
  const bp = ctx.createBiquadFilter()
  bp.type = "bandpass"
  bp.frequency.value = 1800 + Math.random() * 1600
  bp.Q.value = 1.4
  const g = ctx.createGain()
  g.gain.setValueAtTime(gain, at)
  g.gain.exponentialRampToValueAtTime(0.0008, at + 0.022 + Math.random() * 0.01)
  src.connect(bp).connect(g).connect(ctx.destination)
  src.start(at)
  src.stop(at + 0.04)
}

/** Play a burst of `count` flaps (e.g. one per tile that is settling). */
export function clatter(count: number) {
  if (!isSoundOn()) return
  ensure()
  if (!ctx || ctx.state !== "running") {
    void ctx?.resume()
    if (!ctx || ctx.state !== "running") return
  }
  const now = ctx.currentTime
  nextAt = Math.max(nextAt, now)
  const n = Math.min(count, 14)
  for (let i = 0; i < n; i++) {
    if (nextAt - now > MAX_AHEAD) break
    click(nextAt, 0.05 + Math.random() * 0.04)
    nextAt += MIN_GAP + Math.random() * 0.02
  }
}
