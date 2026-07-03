"use client";

import { useRouter } from "next/navigation";
import { Table, THead, TRow, TCell } from "@/components/ui/Table";
import { IncomeCategoryBadge } from "@/components/income/IncomeCategoryBadge";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { IncomeRow } from "@/types";

export function IncomeTable({ records }: { records: IncomeRow[] }) {
  const router = useRouter();

  return (
    <Table>
      <THead columns={["Reference", "Source", "Category", "Department", "Amount", "Date"]} />
      <tbody>
        {records.map((r) => (
          <TRow key={r.id} onClick={() => router.push(`/income/${r.id}`)}>
            <TCell className="font-mono text-xs text-ledger-muted">{r.referenceNo}</TCell>
            <TCell className="font-medium">{r.source}</TCell>
            <TCell>
              <IncomeCategoryBadge category={r.category} />
            </TCell>
            <TCell>{r.department}</TCell>
            <TCell className="tabular font-medium text-forest-600">
              {formatCurrency(r.amount, r.currency)}
            </TCell>
            <TCell className="text-ledger-muted">{formatDate(r.receivedDate)}</TCell>
          </TRow>
        ))}
      </tbody>
    </Table>
  );
}
