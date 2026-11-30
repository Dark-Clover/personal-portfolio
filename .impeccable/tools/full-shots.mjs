// Full-page screenshots of every live client project, for the hover-scroll preview.
// One headless Chrome for the whole run. Output: public/projects/full/<slug>.webp
// and data/project-shots.ts (slug -> height at 1440px wide).
// usage: node .impeccable/tools/full-shots.mjs [slug ...]   (no args = all)
import { spawn } from "node:child_process"
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, existsSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"

const W = 1440
const VH = 900
const MAX_H = 7200 // cap very long pages
const OUT = "public/projects/full"
const MANIFEST = "data/project-shots.ts"
mkdirSync(OUT, { recursive: true })

// slug + demo URL from data/projects.ts (client projects with a live link)
const src = readFileSync("data/projects.ts", "utf8")
const jobs = []
for (const block of src.split(/\r?\n  \{\r?\n/).slice(1)) {
  const slug = block.match(/image: shot\("([^"]+)"\)/)?.[1]
  const demo = block.match(/demo: "([^"]+)"/)?.[1]
  const pro = /category: "professional"/.test(block)
  if (slug && pro && demo && demo !== "#") jobs.push({ slug, url: demo })
}
const only = process.argv.slice(2)
const todo = only.length ? jobs.filter((j) => only.includes(j.slug)) : jobs

const heights = existsSync(MANIFEST)
  ? JSON.parse(readFileSync(MANIFEST, "utf8").match(/= (\{[\s\S]*\})/)?.[1] ?? "{}")
  : {}

const killPopups = readFileSync(".impeccable/tools/kill-popups.js", "utf8")
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const port = 9345
const chrome = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", [
  "--headless=new",
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${mkdtempSync(join(tmpdir(), "fullshot-"))}`,
  "--use-angle=swiftshader",
  "--enable-unsafe-swiftshader",
  "--hide-scrollbars",
  "--no-first-run",
  "--mute-audio",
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
ws.addEventListener("message", (e) => {
  const m = JSON.parse(e.data)
  if (m.id && pending.has(m.id)) {
    pending.get(m.id)(m)
    pending.delete(m.id)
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
const evaluate = async (expression) =>
  (await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true }))?.result?.result?.value

await send("Page.enable")

for (const { slug, url } of todo) {
  try {
    await send("Emulation.setDeviceMetricsOverride", { width: W, height: VH, deviceScaleFactor: 1, mobile: false })
    await send("Page.navigate", { url })
    await sleep(8000)
    await evaluate(killPopups)
    // Walk down the page so scroll-triggered reveals and lazy images fire, then back to top.
    const height = await evaluate(`(async()=>{
      const H=()=>Math.max(document.documentElement.scrollHeight,document.body?.scrollHeight||0);
      for(let y=0;y<Math.min(H(),${MAX_H});y+=450){scrollTo(0,y);await new Promise(r=>setTimeout(r,160))}
      scrollTo(0,0);await new Promise(r=>setTimeout(r,900));
      return Math.min(H(),${MAX_H})})()`)
    await evaluate(killPopups)
    await sleep(600)
    const h = Math.max(VH, Math.round(height || VH))
    if (process.env.STITCH) {
      // Scroll-linked pages reset when scrolled back to the top, so shoot each screen in place
      // and stitch them (python, see stitch.py). Fixed/sticky bars are hidden after the first screen.
      const dir = `${OUT}/.parts/${slug}`
      mkdirSync(dir, { recursive: true })
      let n = 0
      for (let y = 0; y < h; y += VH) {
        await evaluate(`scrollTo(0, ${y})`)
        await sleep(1400)
        const sy = Math.round((await evaluate("scrollY")) ?? y)
        const part = await send("Page.captureScreenshot", { format: "png" })
        writeFileSync(`${dir}/${String(n++).padStart(3, "0")}_${sy}.png`, Buffer.from(part.result.data, "base64"))
        if (y === 0)
          await evaluate(`document.querySelectorAll('body *').forEach(e=>{const p=getComputedStyle(e).position;if(p==='fixed'||p==='sticky')e.style.visibility='hidden'})`)
      }
      heights[slug] = h
      console.log("parts", slug, h, n)
      continue
    }
    const shot = await send(
      "Page.captureScreenshot",
      { format: "webp", quality: 72, captureBeyondViewport: true, clip: { x: 0, y: 0, width: W, height: h, scale: 1 } },
      90000,
    )
    if (!shot.result) throw new Error(shot.error || "no data")
    writeFileSync(`${OUT}/${slug}.webp`, Buffer.from(shot.result.data, "base64"))
    heights[slug] = h
    console.log("done", slug, h)
  } catch (e) {
    console.log("FAIL", slug, String(e))
  }
  writeFileSync(
    MANIFEST,
    `// Generated by .impeccable/tools/full-shots.mjs. Full-page screenshot heights (px at ${W}px wide).\nexport const FULL_SHOT_W = ${W}\nexport const fullShots: Record<string, number> = ${JSON.stringify(heights, null, 2)}\n`,
  )
}
writeFileSync(
  MANIFEST,
  `// Generated by .impeccable/tools/full-shots.mjs. Full-page screenshot heights (px at ${W}px wide).
export const FULL_SHOT_W = ${W}
export const fullShots: Record<string, number> = ${JSON.stringify(heights, null, 2)}
`,
)
ws.close()
chrome.kill()
console.log("ALLDONE")
process.exit(0)
