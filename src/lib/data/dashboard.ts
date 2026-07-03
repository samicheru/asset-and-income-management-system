import { prisma } from "@/lib/prisma";
import type { DashboardSummary } from "@/types";

export async function getDashboardSummary(): Promise<DashboardSummary> {
  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 1);
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const twelveMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 11, 1);

  const [
    totalAssets,
    assetsUnderMaintenance,
    assetValueAgg,
    incomeThisYearAgg,
    incomeThisMonthAgg,
    incomeByCategoryRaw,
    assetsByStatusRaw,
    monthlyIncomeRaw,
    recentIncomeRaw,
    recentAssetsRaw,
  ] = await Promise.all([
    prisma.asset.count(),
    prisma.asset.count({ where: { status: "UNDER_MAINTENANCE" } }),
    prisma.asset.aggregate({ _sum: { currentValue: true } }),
    prisma.incomeRecord.aggregate({
      _sum: { amount: true },
      where: { receivedDate: { gte: startOfYear } },
    }),
    prisma.incomeRecord.aggregate({
      _sum: { amount: true },
      where: { receivedDate: { gte: startOfMonth } },
    }),
    prisma.incomeRecord.groupBy({
      by: ["sourceId"],
      _sum: { amount: true },
    }),
    prisma.asset.groupBy({ by: ["status"], _count: { status: true } }),
    prisma.incomeRecord.findMany({
      where: { receivedDate: { gte: twelveMonthsAgo } },
      select: { amount: true, receivedDate: true },
    }),
    prisma.incomeRecord.findMany({
      take: 5,
      orderBy: { receivedDate: "desc" },
      include: { source: true },
    }),
    prisma.asset.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { category: true, department: true },
    }),
  ]);

  const sources = await prisma.incomeSource.findMany();
  const incomeByCategory = incomeByCategoryRaw.map((row) => ({
    category: sources.find((s) => s.id === row.sourceId)?.name ?? "Other",
    amount: row._sum.amount ?? 0,
  }));

  const monthlyBuckets = new Map<string, number>();
  for (const record of monthlyIncomeRaw) {
    const key = new Intl.DateTimeFormat("en-US", { month: "short", year: "2-digit" }).format(
      record.receivedDate
    );
    monthlyBuckets.set(key, (monthlyBuckets.get(key) ?? 0) + record.amount);
  }

  return {
    totalAssets,
    totalAssetValue: assetValueAgg._sum.currentValue ?? 0,
    assetsUnderMaintenance,
    totalIncomeThisYear: incomeThisYearAgg._sum.amount ?? 0,
    totalIncomeThisMonth: incomeThisMonthAgg._sum.amount ?? 0,
    incomeByCategory,
    assetsByStatus: assetsByStatusRaw.map((r) => ({
      status: r.status,
      count: r._count.status,
    })),
    monthlyIncomeTrend: Array.from(monthlyBuckets, ([month, amount]) => ({ month, amount })),
    recentIncome: recentIncomeRaw.map((r) => ({
      id: r.id,
      referenceNo: r.referenceNo,
      source: r.source.name,
      category: r.source.category,
      department: r.department,
      amount: r.amount,
      currency: r.currency,
      receivedDate: r.receivedDate.toISOString(),
    })),
    recentAssets: recentAssetsRaw.map((a) => ({
      id: a.id,
      tagNumber: a.tagNumber,
      name: a.name,
      category: a.category.name,
      department: a.department.name,
      location: a.location,
      status: a.status,
      condition: a.condition,
      acquisitionValue: a.acquisitionValue,
      currentValue: a.currentValue,
      acquisitionDate: a.acquisitionDate.toISOString(),
    })),
  };
}
