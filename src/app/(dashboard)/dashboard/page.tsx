import { getDashboardSummary } from "@/lib/data/dashboard";
import { StatCard } from "@/components/ui/StatCard";
import { Card, CardHeader } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { AssetSummaryChart } from "@/components/dashboard/AssetSummaryChart";
import { IncomeTrendChart } from "@/components/dashboard/IncomeTrendChart";
import { RecentAssets, RecentIncome } from "@/components/dashboard/RecentActivity";
import { formatCurrency } from "@/lib/utils";

export default async function DashboardPage() {
  let summary;
  try {
    summary = await getDashboardSummary();
  } catch {
    return (
      <EmptyState
        title="Database not connected"
        description="Set DATABASE_URL in your .env file, run `npm run db:push`, then `npm run db:seed` to see live figures here."
      />
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-forest-500">
          Overview
        </p>
        <h1 className="font-display text-2xl font-semibold text-ledger-ink">
          Registry dashboard
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total assets" value={summary.totalAssets.toLocaleString()} />
        <StatCard
          label="Total asset value"
          value={formatCurrency(summary.totalAssetValue)}
        />
        <StatCard
          label="Under maintenance"
          value={summary.assetsUnderMaintenance.toLocaleString()}
          tone={summary.assetsUnderMaintenance > 0 ? "negative" : "neutral"}
        />
        <StatCard
          label="Income this month"
          value={formatCurrency(summary.totalIncomeThisMonth)}
          tone="positive"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader title="Assets by status" eyebrow="Inventory" />
          <AssetSummaryChart data={summary.assetsByStatus} />
        </Card>
        <Card>
          <CardHeader title="Income trend (12 months)" eyebrow="Revenue" />
          <IncomeTrendChart data={summary.monthlyIncomeTrend} />
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader title="Recently registered assets" eyebrow="Assets" />
          <RecentAssets assets={summary.recentAssets} />
        </Card>
        <Card>
          <CardHeader title="Recent income entries" eyebrow="Income" />
          <RecentIncome records={summary.recentIncome} />
        </Card>
      </div>
    </div>
  );
}
