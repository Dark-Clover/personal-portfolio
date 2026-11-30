import { AE, AU, BH, CA, DE, GB, IE, IN, NZ, PK, QA, SA, US } from "country-flag-icons/react/3x2"
import { cn } from "@/lib/utils"

type FlagSvg = typeof PK

/** Region name (as written in data/projects.ts) -> flag + ISO code. Add a line here for a new country. */
export const countryFlags: Record<string, { code: string; Svg: FlagSvg }> = {
  Pakistan: { code: "PK", Svg: PK },
  UAE: { code: "AE", Svg: AE },
  US: { code: "US", Svg: US },
  UK: { code: "GB", Svg: GB },
  Ireland: { code: "IE", Svg: IE },
  "New Zealand": { code: "NZ", Svg: NZ },
  Bahrain: { code: "BH", Svg: BH },
  Australia: { code: "AU", Svg: AU },
  Canada: { code: "CA", Svg: CA },
  Germany: { code: "DE", Svg: DE },
  India: { code: "IN", Svg: IN },
  Qatar: { code: "QA", Svg: QA },
  "Saudi Arabia": { code: "SA", Svg: SA },
}

/**
 * A country flag printed on a split-flap tile: same radius and seam as the
 * board's letter tiles, so it reads as part of the board, not a sticker.
 */
export default function Flag({ region, className }: { region: string; className?: string }) {
  const f = countryFlags[region]
  if (!f) {
    return <span className={cn("font-mono text-xs uppercase tracking-[0.14em] text-bone", className)}>{region}</span>
  }
  const { Svg } = f
  return (
    <span role="img" aria-label={region} title={region} className={cn("flag-tile", className)}>
      <Svg aria-hidden="true" focusable="false" />
    </span>
  )
}
