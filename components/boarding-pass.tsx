"use client"

import { useEffect, useMemo, useRef } from "react"
import { Mail, MessageCircle, PlaneTakeoff, RotateCcw } from "lucide-react"
import SplitFlap from "./board/split-flap"
import { WHATSAPP_URL } from "@/lib/contact"
import { cn } from "@/lib/utils"

export type Pass = { name: string; email: string; kind?: string; via: string; mailto?: string }

/** Small stable hash so the same visitor gets the same flight number and barcode. */
function hash(s: string) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619)
  return h >>> 0
}

function Field({ label, value, live, offset, className }: { label: string; value: string; live?: boolean; offset?: number; className?: string }) {
  return (
    <div className={cn("min-w-0", className)}>
      <p className="board-label">{label}</p>
      <div className="mt-2 overflow-hidden">
        <SplitFlap text={value} live={live} size="sm" offset={offset} />
      </div>
    </div>
  )
}

/**
 * Shown after the contact form hands the message to the visitor's email app:
 * a boarding pass printed on split-flap tiles. Decorative fields (flight no.,
 * barcode) come from a hash of the visitor's name; nothing here is a claim.
 */
export default function BoardingPass({ pass, onReset }: { pass: Pass; onReset: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null)
  const h = useMemo(() => hash(pass.name + pass.email), [pass])
  const flight = `DU ${String(100 + (h % 900))}`
  const seat = `${1 + (h % 28)}${"ABCDEF"[h % 6]}`
  const first = pass.name.trim().split(/\s+/)[0] || pass.name
  const passenger = first.slice(0, 14)
  const kind = (pass.kind || "Project").replace(/ Development| Website/, "").slice(0, 12)
  const bars = useMemo(() => Array.from({ length: 42 }, (_, i) => 1 + ((h >> (i % 28)) & 3)), [h])

  useEffect(() => {
    heading.current?.focus()
  }, [])

  return (
    <div role="status" className="boarding-pass lg:col-span-8">
      <div className="relative grid overflow-hidden rounded-[1.75rem] border border-emerald/30 bg-[hsl(140_5%_7%)] shadow-[0_40px_90px_-40px_rgb(0_0_0/0.85)] md:grid-cols-[minmax(0,1fr)_13rem]">
        {/* Perforation notches */}
        <span aria-hidden="true" className="pass-notch left-[calc(100%-13rem)] top-0 hidden -translate-x-1/2 -translate-y-1/2 md:block" />
        <span aria-hidden="true" className="pass-notch bottom-0 left-[calc(100%-13rem)] hidden -translate-x-1/2 translate-y-1/2 md:block" />

        {/* Main */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="board-label flex items-center gap-2 text-emerald">
              <PlaneTakeoff aria-hidden="true" className="size-4" />
              Boarding pass
            </p>
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="live-lamp" />
              <span className="board-label text-emerald">Now boarding</span>
            </span>
          </div>
          <h3 ref={heading} tabIndex={-1} className="mt-4 font-display text-2xl font-semibold tracking-[-0.03em] text-bone outline-none sm:text-3xl">
            You&apos;re on the list, {first}.
          </h3>
          <p className="mt-2 max-w-[34rem] text-ash">
            Your email app should have opened with the message ready. Hit send there and I&apos;ll reply within 24 hours.
          </p>

          <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3">
            <Field label="Passenger" value={passenger} offset={0} className="col-span-2 sm:col-span-1" />
            <Field label="From" value="You" offset={4} />
            <Field label="To" value="ISB" live offset={6} />
            <Field label="Flight" value={flight} offset={8} />
            <Field label="Class" value={kind} offset={10} />
            <Field label="Gate" value={pass.via} offset={12} />
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {pass.mailto && (
              <a
                href={pass.mailto}
                className="pressable inline-flex h-11 items-center gap-2 rounded-full bg-emerald px-5 text-sm font-semibold text-ink hover:bg-emerald/90"
              >
                <Mail aria-hidden="true" className="size-4" />
                Open email again
              </a>
            )}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable inline-flex h-11 items-center gap-2 rounded-full border border-rule px-5 text-sm font-semibold text-bone hover:border-emerald hover:text-emerald"
            >
              <MessageCircle aria-hidden="true" className="size-4" />
              WhatsApp instead
            </a>
            <button
              type="button"
              onClick={onReset}
              className="pressable inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-ash hover:text-bone"
            >
              <RotateCcw aria-hidden="true" className="size-4" />
              Send another
            </button>
          </div>
        </div>

        {/* Stub */}
        <div className="flex flex-col justify-between gap-6 border-t border-dashed border-rule p-6 md:border-l md:border-t-0 sm:p-8">
          <div className="grid grid-cols-2 gap-5 md:grid-cols-1">
            <Field label="Seat" value={seat} offset={14} />
            <Field label="Reply" value="24h" live offset={16} />
          </div>
          <div aria-hidden="true">
            <div className="flex h-14 items-stretch gap-[2px]">
              {bars.map((w, i) => (
                <span key={i} className="bg-bone/80" style={{ width: w }} />
              ))}
            </div>
            <p className="mt-2 font-mono text-[0.65rem] tracking-[0.2em] text-ash">{String(h).padStart(10, "0")}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
