import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md";
}

const variants: Record<string, string> = {
  primary: "bg-forest-500 text-white hover:bg-forest-600",
  secondary: "bg-white text-ledger-ink border border-ledger-line hover:bg-ledger-bg",
  ghost: "bg-transparent text-forest-500 hover:bg-forest-50",
  danger: "bg-brick-500 text-white hover:bg-brick-600",
};

const sizes: Record<string, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-sm",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-500",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
}
