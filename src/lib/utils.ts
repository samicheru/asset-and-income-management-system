export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatCurrency(amount: number, currency = "ETB") {
  return new Intl.NumberFormat("en-ET", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(date: string | Date) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

/** Generates a ledger-style tag number, e.g. BDU/AST/2026/0042 */
export function generateTagNumber(sequence: number, year = new Date().getFullYear()) {
  return `BDU/AST/${year}/${String(sequence).padStart(4, "0")}`;
}

/** Straight-line depreciation: current book value after N years. */
export function depreciatedValue(
  acquisitionValue: number,
  acquisitionDate: string | Date,
  ratePercentPerYear: number
) {
  const years =
    (Date.now() - new Date(acquisitionDate).getTime()) / (1000 * 60 * 60 * 24 * 365.25);
  const remaining = acquisitionValue * (1 - (ratePercentPerYear / 100) * years);
  return Math.max(0, Math.round(remaining * 100) / 100);
}
