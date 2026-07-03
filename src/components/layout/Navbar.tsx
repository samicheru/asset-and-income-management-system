"use client";

import { signOut } from "next-auth/react";
import { ROLE_LABELS, type Role } from "@/lib/roles";

export function Navbar({ name, role }: { name: string; role: Role }) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-ledger-line bg-ledger-panel px-6">
      <div />
      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-sm font-medium text-ledger-ink">{name}</p>
          <p className="text-xs text-ledger-muted">{ROLE_LABELS[role]}</p>
        </div>
        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="rounded-md border border-ledger-line px-3 py-1.5 text-xs font-medium text-ledger-muted hover:bg-ledger-bg"
        >
          Sign out
        </button>
      </div>
    </header>
  );
}
