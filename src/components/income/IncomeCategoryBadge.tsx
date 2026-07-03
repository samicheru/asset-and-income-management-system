import { Badge } from "@/components/ui/Badge";
import type { IncomeCategory } from "@/types";

const LABELS: Record<IncomeCategory, string> = {
  TUITION_EXTENSION: "Tuition (Extension)",
  RENTAL: "Facility rental",
  CONSULTANCY: "Consultancy",
  TRAINING: "Training",
  RESEARCH_GRANT: "Research grant",
  CAFETERIA_SERVICES: "Cafeteria & services",
  OTHER: "Other",
};

export function IncomeCategoryBadge({ category }: { category: IncomeCategory }) {
  return <Badge tone="gold">{LABELS[category] ?? category}</Badge>;
}

export const INCOME_CATEGORY_LABELS = LABELS;
