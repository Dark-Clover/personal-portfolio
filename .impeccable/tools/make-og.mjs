// Renders .impeccable/tools/og.html to public/og-image.png (1200x630), with live counts from the data.
import { execFileSync } from "node:child_process"
import { readFileSync } from "node:fs"
import { resolve } from "node:path"

const src = readFileSync("data/projects.ts", "utf8")
const pro = src.split(/\r?\n  \{\r?\n/).slice(1).filter((b) => /category: "professional"/.test(b))
const regions = new Set(pro.map((b) => b.match(/region: "([^"]+)"/)?.[1]).filter(Boolean))
const url = `file:///${resolve(".impeccable/tools/og.html").split(String.fromCharCode(92)).join("/")}?p=${pro.length}&c=${regions.size}`
const out = execFileSync("node", [".impeccable/tools/gpu-shot.mjs", url, "public/og-image.png", "1200", "630", "4000"], {
  env: { ...process.env, DPR: "1" },
}).toString()
console.log(out.trim(), { projects: pro.length, countries: regions.size })
