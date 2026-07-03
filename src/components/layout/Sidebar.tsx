"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import type { Role } from "@/lib/roles";
import { canManageUsers } from "@/lib/roles";

const NAV = [
  { href: "/dashboard", label: "Dashboard", icon: "◇" },
  { href: "/assets", label: "Assets", icon: "▭" },
  { href: "/income", label: "Income", icon: "◈" },
  { href: "/reports", label: "Reports", icon: "≣" },
];

export function Sidebar({ role }: { role: Role }) {
  const pathname = usePathname();

  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-ledger-line bg-ledger-panel md:flex">
      <div className="flex h-16 items-center gap-2 border-b border-ledger-line px-5">
        <span className="font-display text-lg font-semibold text-forest-500">BDU</span>
        <span className="text-xs text-ledger-muted">Registry</span>
      </div>
      <nav className="flex flex-1 flex-col gap-1 p-3">
        {NAV.map((item) => {
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium",
                active
                  ? "bg-forest-50 text-forest-600"
                  : "text-ledger-muted hover:bg-ledger-bg hover:text-ledger-ink"
              )}
            >
              <span className="w-4 text-center">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
        {canManageUsers(role) && (
          <Link
            href="/users"
            className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium",
              pathname.startsWith("/users")
                ? "bg-forest-50 text-forest-600"
                : "text-ledger-muted hover:bg-ledger-bg hover:text-ledger-ink"
            )}
          >
            <span className="w-4 text-center">☺</span>
            Users
          </Link>
        )}
      </nav>
      <div className="border-t border-ledger-line p-4 text-xs text-ledger-muted">
        Asset &amp; Income Register v1.0
      </div>
    </aside>
  );
}
