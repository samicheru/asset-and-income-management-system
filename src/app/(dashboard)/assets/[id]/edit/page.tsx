import { notFound, redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { canManageAssets } from "@/lib/roles";
import { getAsset, listCategories, listDepartments } from "@/lib/data/assets";
import { AssetForm } from "@/components/assets/AssetForm";
import { Card, CardHeader } from "@/components/ui/Card";

export default async function EditAssetPage({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session || !canManageAssets(session.user.role)) redirect(`/assets/${params.id}`);

  const [asset, categories, departments] = await Promise.all([
    getAsset(params.id),
    listCategories(),
    listDepartments(),
  ]);
  if (!asset) notFound();

  return (
    <div className="mx-auto max-w-3xl">
      <Card>
        <CardHeader title={`Edit ${asset.name}`} eyebrow={asset.tagNumber} />
        <AssetForm
          assetId={asset.id}
          categories={categories.map((c) => ({ id: c.id, name: c.name }))}
          departments={departments.map((d) => ({ id: d.id, name: d.name }))}
          initialValues={{
            name: asset.name,
            description: asset.description ?? undefined,
            categoryId: asset.categoryId,
            departmentId: asset.departmentId,
            location: asset.location,
            supplier: asset.supplier ?? undefined,
            acquisitionDate: asset.acquisitionDate.toISOString().slice(0, 10),
            acquisitionValue: asset.acquisitionValue,
            status: asset.status,
            condition: asset.condition,
            notes: asset.notes ?? undefined,
          }}
        />
      </Card>
    </div>
  );
}
