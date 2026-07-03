import { prisma } from "@/lib/prisma";
import type { IncomeCategory } from "@/types";

export interface IncomeFilters {
  sourceId?: string;
  department?: string;
  from?: string;
  to?: string;
  query?: string;
}

export async function listIncomeRecords(filters: IncomeFilters = {}) {
  return prisma.incomeRecord.findMany({
    where: {
      sourceId: filters.sourceId || undefined,
      department: filters.department || undefined,
      receivedDate: {
        gte: filters.from ? new Date(filters.from) : undefined,
        lte: filters.to ? new Date(filters.to) : undefined,
      },
      ...(filters.query
        ? {
            OR: [
              { referenceNo: { contains: filters.query, mode: "insensitive" } },
              { department: { contains: filters.query, mode: "insensitive" } },
            ],
          }
        : {}),
    },
    include: { source: true, recordedBy: true },
    orderBy: { receivedDate: "desc" },
  });
}

export async function getIncomeRecord(id: string) {
  return prisma.incomeRecord.findUnique({
    where: { id },
    include: { source: true, recordedBy: true },
  });
}

export async function listIncomeSources() {
  return prisma.incomeSource.findMany({ orderBy: { name: "asc" } });
}

export interface IncomeInput {
  sourceId: string;
  department: string;
  amount: number;
  currency?: string;
  receivedDate: string;
  referenceNo: string;
  notes?: string;
  recordedById: string;
}

export async function createIncomeRecord(input: IncomeInput) {
  return prisma.incomeRecord.create({
    data: {
      sourceId: input.sourceId,
      department: input.department,
      amount: input.amount,
      currency: input.currency ?? "ETB",
      receivedDate: new Date(input.receivedDate),
      referenceNo: input.referenceNo,
      notes: input.notes,
      recordedById: input.recordedById,
    },
  });
}

export async function createIncomeSource(name: string, category: IncomeCategory, description?: string) {
  return prisma.incomeSource.create({ data: { name, category, description } });
}
