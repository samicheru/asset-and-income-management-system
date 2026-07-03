import {
  getAssetValueByCategory,
  getAssetValueByDepartment,
  getIncomeByCategoryInRange,
  getIncomeByDepartmentInRange,
} from "@/lib/data/reports";
import { Card, CardHeader } from "@/components/ui/Card";
import { Table, THead, TRow, TCell } from "@/components/ui/Table";
import { EmptyState } from "@/components/ui/EmptyState";
import { ReportFilters } from "@/components/reports/ReportFilters";
import { ExportCsvButton } from "@/components/reports/ExportButtons";
import { INCOME_CATEGORY_LABELS } from "@/components/income/IncomeCategoryBadge";
import { formatCurrency } from "@/lib/utils";
import type { IncomeCategory } from "@/types";

export default async function ReportsPage({
  searchParams,
}: {
  searchParams: { from?: string; to?: string };
}) {
  let assetByCategory: Awaited<ReturnType<typeof getAssetValueByCategory>> = [];
  let assetByDepartment: Awaited<ReturnType<typeof getAssetValueByDepartment>> = [];
  let incomeByCategory: Awaited<ReturnType<typeof getIncomeByCategoryInRange>> = [];
  let incomeByDepartment: Awaited<ReturnType<typeof getIncomeByDepartmentInRange>> = [];
  let dbError = false;

  try {
    [assetByCategory, assetByDepartment, incomeByCategory, incomeByDepartment] =
      await Promise.all([
        getAssetValueByCategory(),
        getAssetValueByDepartment(),
        getIncomeByCategoryInRange(searchParams),
        getIncomeByDepartmentInRange(searchParams),
      ]);
  } catch {
    dbError = true;
  }

  if (dbError) {
    return (
      <EmptyState
        title="Database not connected"
        description="Connect DATABASE_URL and run the seed script to generate reports."
      />
    );
  }

  const incomeTotal = incomeByCategory.reduce((sum, r) => sum + r.amount, 0);
  const assetTotal = assetByCategory.reduce((sum, r) => sum + r.currentValue, 0);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-forest-500">
          Reports
        </p>
        <h1 className="font-display text-2xl font-semibold text-ledger-ink">
          Asset &amp; income reports
        </h1>
      </div>

      <ReportFilters />

      <Card>
        <CardHeader
          title="Asset value by category"
          eyebrow={`Book value ${formatCurrency(assetTotal)}`}
          action={
            <ExportCsvButton
              filename="asset-value-by-category.csv"
              rows={assetByCategory.map((r) => ({
                category: r.category,
                assets: r.count,
                acquisitionValue: r.acquisitionValue,
                currentValue: r.currentValue,
              }))}
            />
          }
        />
        {assetByCategory.length === 0 ? (
          <p className="text-sm text-ledger-muted">No asset data yet.</p>
        ) : (
          <Table>
            <THead columns={["Category", "Assets", "Acquisition value", "Current value"]} />
            <tbody>
              {assetByCategory.map((r) => (
                <TRow key={r.category}>
                  <TCell className="font-medium">{r.category}</TCell>
                  <TCell>{r.count}</TCell>
                  <TCell className="tabular">{formatCurrency(r.acquisitionValue)}</TCell>
                  <TCell className="tabular">{formatCurrency(r.currentValue)}</TCell>
                </TRow>
              ))}
            </tbody>
          </Table>
        )}
      </Card>

      <Card>
        <CardHeader title="Asset value by department" eyebrow="Distribution" />
        {assetByDepartment.length === 0 ? (
          <p className="text-sm text-ledger-muted">No asset data yet.</p>
        ) : (
          <Table>
            <THead columns={["Department", "Assets", "Current value"]} />
            <tbody>
              {assetByDepartment.map((r) => (
                <TRow key={r.department}>
                  <TCell className="font-medium">{r.department}</TCell>
                  <TCell>{r.count}</TCell>
                  <TCell className="tabular">{formatCurrency(r.currentValue)}</TCell>
                </TRow>
              ))}
            </tbody>
          </Table>
        )}
      </Card>

      <Card>
        <CardHeader
          title="Income by category"
          eyebrow={`Total ${formatCurrency(incomeTotal)}`}
          action={
            <ExportCsvButton
              filename="income-by-category.csv"
              rows={incomeByCategory.map((r) => ({
                category: INCOME_CATEGORY_LABELS[r.category as IncomeCategory] ?? r.category,
                entries: r.count,
                amount: r.amount,
              }))}
            />
          }
        />
        {incomeByCategory.length === 0 ? (
          <p className="text-sm text-ledger-muted">No income recorded for this range.</p>
        ) : (
          <Table>
            <THead columns={["Category", "Entries", "Amount"]} />
            <tbody>
              {incomeByCategory.map((r) => (
                <TRow key={r.category}>
                  <TCell className="font-medium">
                    {INCOME_CATEGORY_LABELS[r.category as IncomeCategory] ?? r.category}
                  </TCell>
                  <TCell>{r.count}</TCell>
                  <TCell className="tabular font-medium text-forest-600">
                    {formatCurrency(r.amount)}
                  </TCell>
                </TRow>
              ))}
            </tbody>
          </Table>
        )}
      </Card>

      <Card>
        <CardHeader title="Income by department" eyebrow="Distribution" />
        {incomeByDepartment.length === 0 ? (
          <p className="text-sm text-ledger-muted">No income recorded for this range.</p>
        ) : (
          <Table>
            <THead columns={["Department", "Amount"]} />
            <tbody>
              {incomeByDepartment.map((r) => (
                <TRow key={r.department}>
                  <TCell className="font-medium">{r.department}</TCell>
                  <TCell className="tabular font-medium text-forest-600">
                    {formatCurrency(r.amount)}
                  </TCell>
                </TRow>
              ))}
            </tbody>
          </Table>
        )}
      </Card>
    </div>
  );
}
