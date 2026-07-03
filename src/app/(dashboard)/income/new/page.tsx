import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { canManageIncome } from "@/lib/roles";
import { listIncomeSources } from "@/lib/data/income";
import { IncomeForm } from "@/components/income/IncomeForm";
import { Card, CardHeader } from "@/components/ui/Card";

export default async function NewIncomePage() {
  const session = await getServerSession(authOptions);
  if (!session || !canManageIncome(session.user.role)) redirect("/income");

  const sources = await listIncomeSources();

  return (
    <div className="mx-auto max-w-3xl">
      <Card>
        <CardHeader title="Record income" eyebrow="Income" />
        <IncomeForm sources={sources.map((s) => ({ id: s.id, name: s.name }))} />
      </Card>
    </div>
  );
}
