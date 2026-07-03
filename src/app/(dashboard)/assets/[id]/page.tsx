import Link from "next/link";
import { notFound } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { canManageAssets } from "@/lib/roles";
import { getAsset } from "@/lib/data/assets";
import { Card, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { AssetStatusBadge, AssetConditionBadge } from "@/components/assets/AssetStatusBadge";
import { formatCurrency, formatDate } from "@/lib/utils";

export default async function AssetDetailPage({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  const asset = await getAsset(params.id);
  if (!asset) notFound();

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="font-mono text-xs text-ledger-muted">{asset.tagNumber}</p>
          <h1 className="font-display text-2xl font-semibold text-ledger-ink">
            {asset.name}
          </h1>
          <div className="mt-2 flex gap-2">
            <AssetStatusBadge status={asset.status} />
            <AssetConditionBadge condition={asset.condition} />
          </div>
        </div>
        {session && canManageAssets(session.user.role) && (
          <Link href={`/assets/${asset.id}/edit`}>
            <Button variant="secondary">Edit</Button>
          </Link>
        )}
      </div>

      <Card>
        <CardHeader title="Details" />
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Detail label="Category" value={asset.category.name} />
          <Detail label="Department" value={asset.department.name} />
          <Detail label="Location" value={asset.location} />
          <Detail label="Supplier" value={asset.supplier || "—"} />
          <Detail label="Acquisition date" value={formatDate(asset.acquisitionDate)} />
          <Detail label="Acquisition value" value={formatCurrency(asset.acquisitionValue)} />
          <Detail label="Current book value" value={formatCurrency(asset.currentValue)} />
          <Detail label="Registered by" value={asset.createdBy?.fullName ?? "—"} />
        </dl>
        {asset.description && (
          <>
            <p className="mt-4 text-xs font-medium uppercase tracking-wide text-ledger-muted">
              Description
            </p>
            <p className="mt-1 text-sm text-ledger-ink">{asset.description}</p>
          </>
        )}
        {asset.notes && (
          <>
            <p className="mt-4 text-xs font-medium uppercase tracking-wide text-ledger-muted">
              Notes
            </p>
            <p className="mt-1 text-sm text-ledger-ink">{asset.notes}</p>
          </>
        )}
      </Card>

      <Card>
        <CardHeader title="Maintenance history" eyebrow="Service log" />
        {asset.maintenanceLogs.length === 0 ? (
          <p className="text-sm text-ledger-muted">No maintenance recorded for this asset.</p>
        ) : (
          <ul className="flex flex-col divide-y divide-ledger-line">
            {asset.maintenanceLogs.map((log) => (
              <li key={log.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm text-ledger-ink">{log.description}</p>
                  <p className="text-xs text-ledger-muted">{log.performedBy}</p>
                </div>
                <div className="text-right">
                  <p className="tabular text-sm text-ledger-ink">
                    {formatCurrency(log.cost)}
                  </p>
                  <p className="text-xs text-ledger-muted">{formatDate(log.performedAt)}</p>
                </div>
              </li>
            ))}
          </ul>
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
