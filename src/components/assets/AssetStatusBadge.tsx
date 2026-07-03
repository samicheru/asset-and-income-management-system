import { Badge } from "@/components/ui/Badge";
import type { AssetStatus, AssetCondition } from "@/types";

const STATUS_MAP: Record<AssetStatus, { label: string; tone: "green" | "gold" | "red" | "slate" }> = {
  IN_USE: { label: "In use", tone: "green" },
  IN_STORE: { label: "In store", tone: "slate" },
  UNDER_MAINTENANCE: { label: "Under maintenance", tone: "gold" },
  DISPOSED: { label: "Disposed", tone: "red" },
};

const CONDITION_MAP: Record<AssetCondition, { label: string; tone: "green" | "gold" | "red" | "slate" }> = {
  NEW: { label: "New", tone: "green" },
  GOOD: { label: "Good", tone: "green" },
  FAIR: { label: "Fair", tone: "gold" },
  POOR: { label: "Poor", tone: "red" },
};

export function AssetStatusBadge({ status }: { status: AssetStatus }) {
  const s = STATUS_MAP[status];
  return <Badge tone={s.tone}>{s.label}</Badge>;
}

export function AssetConditionBadge({ condition }: { condition: AssetCondition }) {
  const c = CONDITION_MAP[condition];
  return <Badge tone={c.tone}>{c.label}</Badge>;
}
