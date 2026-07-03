import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { canManageAssets } from "@/lib/roles";
import { listCategories, listDepartments } from "@/lib/data/assets";
import { AssetForm } from "@/components/assets/AssetForm";
import { Card, CardHeader } from "@/components/ui/Card";

export default async function NewAssetPage() {
  const session = await getServerSession(authOptions);
  if (!session || !canManageAssets(session.user.role)) redirect("/assets");

  const [categories, departments] = await Promise.all([listCategories(), listDepartments()]);

  return (
    <div className="mx-auto max-w-3xl">
      <Card>
        <CardHeader title="Register a new asset" eyebrow="Assets" />
        <AssetForm
          categories={categories.map((c) => ({ id: c.id, name: c.name }))}
          departments={departments.map((d) => ({ id: d.id, name: d.name }))}
        />
      </Card>
    </div>
  );
}
