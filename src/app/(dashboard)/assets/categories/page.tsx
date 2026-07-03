import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { canManageAssets } from "@/lib/roles";
import { listCategories } from "@/lib/data/assets";
import { Table, THead, TRow, TCell } from "@/components/ui/Table";
import { EmptyState } from "@/components/ui/EmptyState";
import { AddCategoryButton } from "@/components/assets/AddCategoryButton";

export default async function CategoriesPage() {
  const session = await getServerSession(authOptions);
  const categories = await listCategories().catch(() => []);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-forest-500">
            Assets
          </p>
          <h1 className="font-display text-2xl font-semibold text-ledger-ink">
            Categories
          </h1>
        </div>
        {session && canManageAssets(session.user.role) && <AddCategoryButton />}
      </div>

      {categories.length === 0 ? (
        <EmptyState
          title="No categories yet"
          description="Categories group similar assets and set their default depreciation rate."
        />
      ) : (
        <Table>
          <THead columns={["Name", "Useful life", "Depreciation rate", "Assets"]} />
          <tbody>
            {categories.map((c) => (
              <TRow key={c.id}>
                <TCell className="font-medium">{c.name}</TCell>
                <TCell>{c.usefulLifeYears} years</TCell>
                <TCell>{c.depreciationRate}% / year</TCell>
                <TCell>—</TCell>
              </TRow>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  );
}
