export type Role = "ADMIN" | "ASSET_OFFICER" | "FINANCE_OFFICER" | "VIEWER";

export const ROLE_LABELS: Record<Role, string> = {
  ADMIN: "Administrator",
  ASSET_OFFICER: "Asset Officer",
  FINANCE_OFFICER: "Finance Officer",
  VIEWER: "Viewer",
};

/** Who can create/edit/delete asset records. */
export function canManageAssets(role?: Role) {
  return role === "ADMIN" || role === "ASSET_OFFICER";
}

/** Who can create/edit/delete income records. */
export function canManageIncome(role?: Role) {
  return role === "ADMIN" || role === "FINANCE_OFFICER";
}

/** Who can manage user accounts and roles. */
export function canManageUsers(role?: Role) {
  return role === "ADMIN";
}

/** Everyone with an account can view reports and dashboards. */
export function canView(role?: Role) {
  return !!role;
}
