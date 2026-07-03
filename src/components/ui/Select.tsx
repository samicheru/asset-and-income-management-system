import { cn } from "@/lib/utils";
import { SelectHTMLAttributes } from "react";

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={cn(
        "w-full rounded-md border border-ledger-line bg-white px-3 py-2 text-sm text-ledger-ink focus:outline-none focus:ring-2 focus:ring-forest-300",
        props.className
      )}
    />
  );
}
