import Link from "next/link";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { AssetRow, IncomeRow } from "@/types";
import { Badge } from "@/components/ui/Badge";

export function RecentAssets({ assets }: { assets: AssetRow[] }) {
  if (assets.length === 0) {
    return <p className="text-sm text-ledger-muted">No assets registered yet.</p>;
  }
  return (
    <ul className="flex flex-col divide-y divide-ledger-line">
      {assets.map((a) => (
        <li key={a.id} className="flex items-center justify-between py-3">
          <div>
            <Link
              href={`/assets/${a.id}`}
              className="text-sm font-medium text-ledger-ink hover:text-forest-600"
            >
              {a.name}
            </Link>
            <p className="font-mono text-xs text-ledger-muted">{a.tagNumber}</p>
          </div>
          <div className="text-right">
            <p className="tabular text-sm text-ledger-ink">
              {formatCurrency(a.currentValue)}
            </p>
            <p className="text-xs text-ledger-muted">{formatDate(a.acquisitionDate)}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function RecentIncome({ records }: { records: IncomeRow[] }) {
  if (records.length === 0) {
    return <p className="text-sm text-ledger-muted">No income recorded yet.</p>;
  }
  return (
    <ul className="flex flex-col divide-y divide-ledger-line">
      {records.map((r) => (
        <li key={r.id} className="flex items-center justify-between py-3">
          <div>
            <p className="text-sm font-medium text-ledger-ink">{r.source}</p>
            <p className="font-mono text-xs text-ledger-muted">{r.referenceNo}</p>
          </div>
          <div className="text-right">
            <p className="tabular text-sm font-medium text-forest-600">
              {formatCurrency(r.amount, r.currency)}
            </p>
            <Badge tone="slate">{formatDate(r.receivedDate)}</Badge>
          </div>
        </li>
      ))}
    </ul>
  );
}
