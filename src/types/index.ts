export type AssetStatus = "IN_USE" | "IN_STORE" | "UNDER_MAINTENANCE" | "DISPOSED";
export type AssetCondition = "NEW" | "GOOD" | "FAIR" | "POOR";
export type IncomeCategory =
  | "TUITION_EXTENSION"
  | "RENTAL"
  | "CONSULTANCY"
  | "TRAINING"
  | "RESEARCH_GRANT"
  | "CAFETERIA_SERVICES"
  | "OTHER";

export interface AssetRow {
  id: string;
  tagNumber: string;
  name: string;
  category: string;
  department: string;
  location: string;
  status: AssetStatus;
  condition: AssetCondition;
  acquisitionValue: number;
  currentValue: number;
  acquisitionDate: string;
}

export interface IncomeRow {
  id: string;
  referenceNo: string;
  source: string;
  category: IncomeCategory;
  department: string;
  amount: number;
  currency: string;
  receivedDate: string;
}

export interface DashboardSummary {
  totalAssets: number;
  totalAssetValue: number;
  assetsUnderMaintenance: number;
  totalIncomeThisYear: number;
  totalIncomeThisMonth: number;
  incomeByCategory: { category: string; amount: number }[];
  assetsByStatus: { status: string; count: number }[];
  monthlyIncomeTrend: { month: string; amount: number }[];
  recentIncome: IncomeRow[];
  recentAssets: AssetRow[];
}
