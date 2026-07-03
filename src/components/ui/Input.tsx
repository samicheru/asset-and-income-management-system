import { cn } from "@/lib/utils";
import { InputHTMLAttributes, LabelHTMLAttributes, ReactNode } from "react";

export function Field({
  label,
  htmlFor,
  hint,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={htmlFor}
        className="text-sm font-medium text-ledger-ink"
      >
        {label}
      </label>
      {children}
      {hint && <p className="text-xs text-ledger-muted">{hint}</p>}
    </div>
  );
}

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(
        "w-full rounded-md border border-ledger-line bg-white px-3 py-2 text-sm text-ledger-ink placeholder:text-ledger-muted focus:outline-none focus:ring-2 focus:ring-forest-300",
        props.className
      )}
    />
  );
}

export function TextArea(
  props: React.TextareaHTMLAttributes<HTMLTextAreaElement>
) {
  return (
    <textarea
      {...props}
      className={cn(
        "w-full rounded-md border border-ledger-line bg-white px-3 py-2 text-sm text-ledger-ink placeholder:text-ledger-muted focus:outline-none focus:ring-2 focus:ring-forest-300",
        props.className
      )}
    />
  );
}
