import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  delta,
  tone = "neutral",
}: {
  label: string;
  value: string;
  delta?: string;
  tone?: "neutral" | "positive" | "negative";
}) {
  return (
    <div className="rounded-lg border border-ledger-line bg-ledger-panel p-5 shadow-panel">
      <p className="text-xs font-medium uppercase tracking-wide text-ledger-muted">
        {label}
      </p>
      <p className="mt-2 font-display text-2xl font-semibold text-ledger-ink tabular">
        {value}
      </p>
      {delta && (
        <p
          className={cn(
            "mt-1 text-xs font-medium",
            tone === "positive" && "text-forest-500",
            tone === "negative" && "text-brick-500",
            tone === "neutral" && "text-ledger-muted"
          )}
        >
          {delta}
        </p>
      )}
    </div>
  );
}
