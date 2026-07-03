import { notFound } from "next/navigation";
import { getIncomeRecord } from "@/lib/data/income";
import { Card, CardHeader } from "@/components/ui/Card";
import { IncomeCategoryBadge } from "@/components/income/IncomeCategoryBadge";
import { formatCurrency, formatDate } from "@/lib/utils";

export default async function IncomeDetailPage({ params }: { params: { id: string } }) {
  const record = await getIncomeRecord(params.id);
  if (!record) notFound();

  return (
    <div className="mx-auto max-w-2xl flex flex-col gap-6">
      <div>
        <p className="font-mono text-xs text-ledger-muted">{record.referenceNo}</p>
        <h1 className="font-display text-2xl font-semibold text-ledger-ink">
          {record.source.name}
        </h1>
        <div className="mt-2">
          <IncomeCategoryBadge category={record.source.category} />
        </div>
      </div>

      <Card>
        <CardHeader title="Details" />
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Detail label="Department" value={record.department} />
          <Detail label="Amount" value={formatCurrency(record.amount, record.currency)} />
          <Detail label="Date received" value={formatDate(record.receivedDate)} />
          <Detail label="Recorded by" value={record.recordedBy?.fullName ?? "—"} />
        </dl>
        {record.notes && (
          <>
            <p className="mt-4 text-xs font-medium uppercase tracking-wide text-ledger-muted">
              Notes
            </p>
            <p className="mt-1 text-sm text-ledger-ink">{record.notes}</p>
          </>
        )}
      </Card>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-medium uppercase tracking-wide text-ledger-muted">
        {label}
      </dt>
      <dd className="mt-0.5 text-sm text-ledger-ink">{value}</dd>
    </div>
  );
}
