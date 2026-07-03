import { cn } from "@/lib/utils";

const tones: Record<string, string> = {
  green: "bg-forest-50 text-forest-600 border-forest-100",
  gold: "bg-gold-100 text-gold-600 border-gold-300",
  red: "bg-brick-100 text-brick-600 border-brick-500/30",
  slate: "bg-ledger-bg text-ledger-muted border-ledger-line",
};

export function Badge({
  children,
  tone = "slate",
}: {
  children: React.ReactNode;
  tone?: "green" | "gold" | "red" | "slate";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
        tones[tone]
      )}
    >
      {children}
    </span>
  );
}
