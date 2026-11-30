// Phone-emulated screenshot with software WebGL (SwiftShader) via Chrome DevTools Protocol.
// usage: node gpu-shot.mjs <url> <out.png> [width] [height] [waitMs]
import { spawn } from "node:child_process"
import { writeFileSync, mkdtempSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"

const [url, out, w = "390", h = "844", wait = "6000", probe] = process.argv.slice(2)
const port = 9333
const profile = mkdtempSync(join(tmpdir(), "gpushot-"))
const chrome = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", [
  "--headless=new",
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${profile}`,
  "--use-angle=swiftshader",
  "--enable-unsafe-swiftshader",
  "--hide-scrollbars",
  "--no-first-run",
  "about:blank",
])
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

let ver
for (let i = 0; i < 40 && !ver; i++) {
  try {
    ver = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json()
  } catch {
    await sleep(250)
  }
}
const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()
const page = targets.find((t) => t.type === "page")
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
const send = (method, params = {}) =>
  new Promise((r) => {
    const i = ++id
    pending.set(i, r)
    ws.send(JSON.stringify({ id: i, method, params }))
  })

await send("Emulation.setDeviceMetricsOverride", { width: +w, height: +h, deviceScaleFactor: +(process.env.DPR || 2), mobile: +w < 768 })
if (+w < 768) await send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 })
if (process.env.RM) await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] })
await send("Page.enable")
await send("Page.navigate", { url })
await sleep(+wait)
const gl = await send("Runtime.evaluate", {
  expression: probe || "document.querySelector('canvas') ? 'canvas' : 'no-canvas'",
  returnByValue: true,
  awaitPromise: true,
})
await sleep(+(process.env.AFTER || 0))
const shot = await send("Page.captureScreenshot", { format: "png" })
writeFileSync(out, Buffer.from(shot.result.data, "base64"))
console.log("saved", out, "|", gl.result?.result?.value)
ws.close()
chrome.kill()
process.exit(0)
