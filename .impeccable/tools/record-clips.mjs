// Short muted screen recordings of every live client project, for the card hover preview.
// One headless Chrome; each site is loaded, held at the top, then scrolled with real wheel
// events (so smooth-scroll libraries and scroll animations behave as for a visitor).
// Frames come from the DevTools screencast with their timestamps and are encoded to a
// constant 30 fps H.264 clip by ffmpeg (from the imageio-ffmpeg Python package).
// Output: public/projects/video/<slug>.mp4
// usage: node .impeccable/tools/record-clips.mjs [slug ...]   (no args = all)
import { spawn, execFileSync } from "node:child_process"
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync, existsSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"

const W = 1280
const H = 800
const HOLD = 1400 // ms at the top before scrolling
const SCROLL_MS = 6800 // ms of scrolling
const PX_PER_SEC = 520 // reading pace
const OUT = "public/projects/video"
mkdirSync(OUT, { recursive: true })

const ffmpeg = execFileSync("python", ["-c", "import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())"]).toString().trim()

const src = readFileSync("data/projects.ts", "utf8")
const jobs = []
for (const block of src.split(/\r?\n  \{\r?\n/).slice(1)) {
  const slug = block.match(/image: shot\("([^"]+)"\)/)?.[1]
  const demo = block.match(/demo: "([^"]+)"/)?.[1]
  const pro = /category: "professional"/.test(block)
  if (slug && pro && demo && demo !== "#") jobs.push({ slug, url: process.env["URL_" + slug] || demo })
}
const only = process.argv.slice(2)
const todo = only.length ? jobs.filter((j) => only.includes(j.slug)) : jobs.filter((j) => !existsSync(`${OUT}/${j.slug}.mp4`))

const killPopups = readFileSync(".impeccable/tools/kill-popups.js", "utf8")
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const port = 9351
const chrome = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", [
  "--headless=new",
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${mkdtempSync(join(tmpdir(), "clips-"))}`,
  "--hide-scrollbars",
  "--no-first-run",
  "--mute-audio",
  "--autoplay-policy=no-user-gesture-required",
  "about:blank",
])
let ok = false
for (let i = 0; i < 40 && !ok; i++) {
  try {
    await (await fetch(`http://127.0.0.1:${port}/json/version`)).json()
    ok = true
  } catch {
    await sleep(250)
  }
}
const page = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === "page")
const ws = new WebSocket(page.webSocketDebuggerUrl)
await new Promise((r) => ws.addEventListener("open", r, { once: true }))
let id = 0
const pending = new Map()
let onFrame = null
ws.addEventListener("message", (e) => {
  const m = JSON.parse(e.data)
  if (m.id && pending.has(m.id)) {
    pending.get(m.id)(m)
    pending.delete(m.id)
  } else if (m.method === "Page.screencastFrame") {
    ws.send(JSON.stringify({ id: ++id, method: "Page.screencastFrameAck", params: { sessionId: m.params.sessionId } }))
    onFrame?.(m.params)
  }
})
const send = (method, params = {}, timeout = 60000) =>
  Promise.race([
    new Promise((r) => {
      const i = ++id
      pending.set(i, r)
      ws.send(JSON.stringify({ id: i, method, params }))
    }),
    sleep(timeout).then(() => ({ error: "timeout" })),
  ])
const evaluate = async (expression) => (await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true }))?.result?.result?.value

await send("Page.enable")
await send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: 1, mobile: false })

for (const { slug, url } of todo) {
  const dir = mkdtempSync(join(tmpdir(), `clip-${slug}-`))
  try {
    await send("Page.navigate", { url })
    await sleep(8000)
    await evaluate(killPopups)
    await evaluate(`document.querySelectorAll("nextjs-portal").forEach(e=>e.remove())`)
    await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: W / 2, y: H / 2 })
    await sleep(500)

    const frames = []
    onFrame = (p) => frames.push({ t: p.metadata.timestamp, data: p.data })
    await send("Page.startScreencast", { format: "jpeg", quality: 82, maxWidth: W, maxHeight: H, everyNthFrame: 1 })
    await sleep(HOLD)
    // Wheel in small, frequent ticks: reads as one continuous scroll.
    const tick = 16
    const start = Date.now()
    while (Date.now() - start < SCROLL_MS) {
      await send("Input.dispatchMouseEvent", { type: "mouseWheel", x: W / 2, y: H / 2, deltaX: 0, deltaY: (PX_PER_SEC * tick) / 1000 })
      await sleep(tick)
    }
    await sleep(600)
    await send("Page.stopScreencast")
    onFrame = null
    if (frames.length < 20) throw new Error(`only ${frames.length} frames`)

    // Frames to a concat list with real durations, then constant 30 fps.
    let list = ""
    frames.forEach((f, i) => {
      const file = join(dir, `${String(i).padStart(5, "0")}.jpg`)
      writeFileSync(file, Buffer.from(f.data, "base64"))
      const next = frames[i + 1]?.t ?? f.t + 1 / 30
      list += `file '${file.replace(/\\/g, "/")}'\nduration ${Math.max(0.001, next - f.t).toFixed(4)}\n`
    })
    list += `file '${join(dir, `${String(frames.length - 1).padStart(5, "0")}.jpg`).replace(/\\/g, "/")}'\n`
    writeFileSync(join(dir, "list.txt"), list)
    execFileSync(ffmpeg, [
      "-y", "-loglevel", "error",
      "-f", "concat", "-safe", "0", "-i", join(dir, "list.txt"),
      "-vf", "fps=30,scale=960:-2:flags=lanczos,format=yuv420p",
      "-c:v", "libx264", "-preset", "slow", "-crf", "30", "-profile:v", "high",
      "-movflags", "+faststart", "-an",
      `${OUT}/${slug}.mp4`,
    ])
    const span = frames.at(-1).t - frames[0].t
    console.log("done", slug, frames.length, "frames", span.toFixed(1) + "s", Math.round(frames.length / span) + "fps")
  } catch (e) {
    onFrame = null
    await send("Page.stopScreencast").catch(() => {})
    console.log("FAIL", slug, String(e))
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}
ws.close()
chrome.kill()
console.log("ALLDONE")
process.exit(0)
