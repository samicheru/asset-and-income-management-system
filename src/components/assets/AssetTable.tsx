"use client";

import { useRouter } from "next/navigation";
import { Table, THead, TRow, TCell } from "@/components/ui/Table";
import { AssetStatusBadge } from "@/components/assets/AssetStatusBadge";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { AssetRow } from "@/types";

export function AssetTable({ assets }: { assets: AssetRow[] }) {
  const router = useRouter();

  return (
    <Table>
      <THead columns={["Tag", "Name", "Category", "Department", "Status", "Value", "Acquired"]} />
      <tbody>
        {assets.map((a) => (
          <TRow key={a.id} onClick={() => router.push(`/assets/${a.id}`)}>
            <TCell className="font-mono text-xs text-ledger-muted">{a.tagNumber}</TCell>
            <TCell className="font-medium">{a.name}</TCell>
            <TCell>{a.category}</TCell>
            <TCell>{a.department}</TCell>
            <TCell>
              <AssetStatusBadge status={a.status} />
            </TCell>
            <TCell className="tabular">{formatCurrency(a.currentValue)}</TCell>
            <TCell className="text-ledger-muted">{formatDate(a.acquisitionDate)}</TCell>
          </TRow>
        ))}
      </tbody>
    </Table>
  );
}
