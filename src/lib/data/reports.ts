import { prisma } from "@/lib/prisma";

export interface ReportRange {
  from?: string;
  to?: string;
}

export async function getAssetValueByCategory() {
  const categories = await prisma.assetCategory.findMany({
    include: { assets: true },
  });
  return categories.map((c) => ({
    category: c.name,
    count: c.assets.length,
    acquisitionValue: c.assets.reduce((sum, a) => sum + a.acquisitionValue, 0),
    currentValue: c.assets.reduce((sum, a) => sum + a.currentValue, 0),
  }));
}

export async function getAssetValueByDepartment() {
  const departments = await prisma.department.findMany({ include: { assets: true } });
  return departments.map((d) => ({
    department: d.name,
    count: d.assets.length,
    currentValue: d.assets.reduce((sum, a) => sum + a.currentValue, 0),
  }));
}

export async function getIncomeByCategoryInRange(range: ReportRange) {
  const records = await prisma.incomeRecord.findMany({
    where: {
      receivedDate: {
        gte: range.from ? new Date(range.from) : undefined,
        lte: range.to ? new Date(range.to) : undefined,
      },
    },
    include: { source: true },
  });

  const map = new Map<string, { category: string; amount: number; count: number }>();
  for (const r of records) {
    const key = r.source.category;
    const existing = map.get(key) ?? { category: key, amount: 0, count: 0 };
    existing.amount += r.amount;
    existing.count += 1;
    map.set(key, existing);
  }
  return Array.from(map.values());
}

export async function getIncomeByDepartmentInRange(range: ReportRange) {
  const records = await prisma.incomeRecord.findMany({
    where: {
      receivedDate: {
        gte: range.from ? new Date(range.from) : undefined,
        lte: range.to ? new Date(range.to) : undefined,
      },
    },
  });

  const map = new Map<string, number>();
  for (const r of records) {
    map.set(r.department, (map.get(r.department) ?? 0) + r.amount);
  }
  return Array.from(map, ([department, amount]) => ({ department, amount }));
}
