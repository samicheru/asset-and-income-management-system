import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { canManageAssets } from "@/lib/roles";
import { listAssets, listCategories, listDepartments } from "@/lib/data/assets";
import { AssetTable } from "@/components/assets/AssetTable";
import { AssetFilters } from "@/components/assets/AssetFilters";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import type { AssetRow } from "@/types";

export default async function AssetsPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | undefined };
}) {
  const session = await getServerSession(authOptions);

  let assets: AssetRow[] = [];
  let categories: { id: string; name: string }[] = [];
  let departments: { id: string; name: string }[] = [];
  let dbError = false;

  try {
    const [assetRows, cats, depts] = await Promise.all([
      listAssets({
        status: searchParams.status as any,
        categoryId: searchParams.categoryId,
        departmentId: searchParams.departmentId,
        query: searchParams.q,
      }),
      listCategories(),
      listDepartments(),
    ]);
    categories = cats;
    departments = depts;
    assets = assetRows.map((a) => ({
      id: a.id,
      tagNumber: a.tagNumber,
      name: a.name,
      category: a.category.name,
      department: a.department.name,
      location: a.location,
      status: a.status,
      condition: a.condition,
      acquisitionValue: a.acquisitionValue,
      currentValue: a.currentValue,
      acquisitionDate: a.acquisitionDate.toISOString(),
    }));
  } catch {
    dbError = true;
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-forest-500">
            Registry
          </p>
          <h1 className="font-display text-2xl font-semibold text-ledger-ink">Assets</h1>
        </div>
        {session && canManageAssets(session.user.role) && (
          <Link href="/assets/new">
            <Button>Register asset</Button>
          </Link>
        )}
      </div>

      {dbError ? (
        <EmptyState
          title="Database not connected"
          description="Connect DATABASE_URL and run the seed script to start registering assets."
        />
      ) : (
        <>
          <AssetFilters categories={categories} departments={departments} />
          {assets.length === 0 ? (
            <EmptyState
              title="No assets found"
              description="Try clearing your filters, or register the first asset for this department."
            />
          ) : (
            <AssetTable assets={assets} />
          )}
        </>
      )}
    </div>
  );
}
