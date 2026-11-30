import { Building2, GraduationCap, LayoutDashboard, ShoppingBag, UserRound, type LucideIcon } from "lucide-react"
import type { ProjectGroup } from "@/data/projects"

export const groupIcon: Record<ProjectGroup, LucideIcon> = {
  brand: UserRound,
  business: Building2,
  system: LayoutDashboard,
  store: ShoppingBag,
  university: GraduationCap,
}

export default function GroupIcon({ group, className }: { group: ProjectGroup; className?: string }) {
  const Icon = groupIcon[group]
  return <Icon aria-hidden="true" className={className} />
}
