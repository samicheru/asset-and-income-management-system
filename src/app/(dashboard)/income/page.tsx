import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { canManageIncome } from "@/lib/roles";
import { listIncomeRecords, listIncomeSources } from "@/lib/data/income";
import { IncomeTable } from "@/components/income/IncomeTable";
import { IncomeFilters } from "@/components/income/IncomeFilters";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import type { IncomeRow } from "@/types";

export default async function IncomePage({
  searchParams,
}: {
  searchParams: { [key: string]: string | undefined };
}) {
  const session = await getServerSession(authOptions);

  let records: IncomeRow[] = [];
  let sources: { id: string; name: string }[] = [];
  let dbError = false;

  try {
    const [recordRows, sourceRows] = await Promise.all([
      listIncomeRecords({
        sourceId: searchParams.sourceId,
        department: searchParams.department,
        from: searchParams.from,
        to: searchParams.to,
        query: searchParams.q,
      }),
      listIncomeSources(),
    ]);
    sources = sourceRows;
    records = recordRows.map((r) => ({
      id: r.id,
      referenceNo: r.referenceNo,
      source: r.source.name,
      category: r.source.category,
      department: r.department,
      amount: r.amount,
      currency: r.currency,
      receivedDate: r.receivedDate.toISOString(),
    }));
  } catch {
    dbError = true;
  }

  const total = records.reduce((sum, r) => sum + r.amount, 0);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-forest-500">
            Revenue
          </p>
          <h1 className="font-display text-2xl font-semibold text-ledger-ink">Income</h1>
        </div>
        {session && canManageIncome(session.user.role) && (
          <Link href="/income/new">
            <Button>Record income</Button>
          </Link>
        )}
      </div>

      {dbError ? (
        <EmptyState
          title="Database not connected"
          description="Connect DATABASE_URL and run the seed script to start recording income."
        />
      ) : (
        <>
          <IncomeFilters sources={sources} />
          {records.length === 0 ? (
            <EmptyState
              title="No income recorded"
              description="Try clearing your filters, or record the first income entry."
            />
          ) : (
            <>
              <p className="text-sm text-ledger-muted">
                {records.length} record{records.length === 1 ? "" : "s"} · total{" "}
                <span className="tabular font-medium text-forest-600">
                  {total.toLocaleString()} ETB
                </span>
              </p>
              <IncomeTable records={records} />
            </>
          )}
        </>
      )}
    </div>
  );
}
