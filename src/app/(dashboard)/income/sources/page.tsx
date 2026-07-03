import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { canManageIncome } from "@/lib/roles";
import { listIncomeSources } from "@/lib/data/income";
import { Table, THead, TRow, TCell } from "@/components/ui/Table";
import { EmptyState } from "@/components/ui/EmptyState";
import { IncomeCategoryBadge } from "@/components/income/IncomeCategoryBadge";
import { AddSourceButton } from "@/components/income/AddSourceButton";

export default async function IncomeSourcesPage() {
  const session = await getServerSession(authOptions);
  const sources = await listIncomeSources().catch(() => []);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-forest-500">
            Income
          </p>
          <h1 className="font-display text-2xl font-semibold text-ledger-ink">Sources</h1>
        </div>
        {session && canManageIncome(session.user.role) && <AddSourceButton />}
      </div>

      {sources.length === 0 ? (
        <EmptyState
          title="No income sources yet"
          description="Add revenue streams like facility rental, consultancy, or training income."
        />
      ) : (
        <Table>
          <THead columns={["Name", "Category", "Description"]} />
          <tbody>
            {sources.map((s) => (
              <TRow key={s.id}>
                <TCell className="font-medium">{s.name}</TCell>
                <TCell>
                  <IncomeCategoryBadge category={s.category} />
                </TCell>
                <TCell className="text-ledger-muted">{s.description || "—"}</TCell>
              </TRow>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  );
}
