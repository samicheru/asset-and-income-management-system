"use client";

import { ReactNode } from "react";

export function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ledger-ink/40 px-4">
      <div className="w-full max-w-lg rounded-lg border border-ledger-line bg-ledger-panel p-6 shadow-panel">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display text-lg font-semibold text-ledger-ink">{title}</h3>
          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-md p-1 text-ledger-muted hover:bg-ledger-bg"
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
