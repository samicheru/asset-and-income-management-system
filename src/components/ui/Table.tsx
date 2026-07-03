import { cn } from "@/lib/utils";
import { ReactNode } from "react";

export function Table({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-ledger-line">
      <table className="w-full min-w-[640px] text-left text-sm">{children}</table>
    </div>
  );
}

export function THead({ columns }: { columns: string[] }) {
  return (
    <thead>
      <tr className="border-b border-ledger-line bg-ledger-bg text-xs uppercase tracking-wide text-ledger-muted">
        {columns.map((col) => (
          <th key={col} className="px-4 py-3 font-medium">
            {col}
          </th>
        ))}
      </tr>
    </thead>
  );
}

export function TRow({
  children,
  className,
  onClick,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <tr
      onClick={onClick}
      className={cn(
        "border-b border-ledger-line last:border-0",
        onClick && "cursor-pointer hover:bg-ledger-bg",
        className
      )}
    >
      {children}
    </tr>
  );
}

export function TCell({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <td className={cn("px-4 py-3 text-ledger-ink", className)}>{children}</td>;
}
