import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { canManageUsers, ROLE_LABELS } from "@/lib/roles";
import { prisma } from "@/lib/prisma";
import { Table, THead, TRow, TCell } from "@/components/ui/Table";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { AddUserButton } from "@/components/users/AddUserButton";

export default async function UsersPage() {
  const session = await getServerSession(authOptions);
  if (!session || !canManageUsers(session.user.role)) redirect("/dashboard");

  const users = await prisma.user.findMany({
    select: { id: true, fullName: true, email: true, role: true, department: true, isActive: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-forest-500">
            Administration
          </p>
          <h1 className="font-display text-2xl font-semibold text-ledger-ink">Users</h1>
        </div>
        <AddUserButton />
      </div>

      {users.length === 0 ? (
        <EmptyState title="No users yet" description="Add your first admin account to get started." />
      ) : (
        <Table>
          <THead columns={["Name", "Email", "Role", "Department", "Status"]} />
          <tbody>
            {users.map((u) => (
              <TRow key={u.id}>
                <TCell className="font-medium">{u.fullName}</TCell>
                <TCell className="text-ledger-muted">{u.email}</TCell>
                <TCell>{ROLE_LABELS[u.role]}</TCell>
                <TCell>{u.department || "—"}</TCell>
                <TCell>
                  <Badge tone={u.isActive ? "green" : "red"}>
                    {u.isActive ? "Active" : "Disabled"}
                  </Badge>
                </TCell>
              </TRow>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  );
}
