export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-ledger-line px-6 py-16 text-center">
      <h3 className="font-display text-base font-semibold text-ledger-ink">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-ledger-muted">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
