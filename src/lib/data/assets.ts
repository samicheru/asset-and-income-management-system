import { prisma } from "@/lib/prisma";
import { depreciatedValue, generateTagNumber } from "@/lib/utils";
import type { AssetStatus, AssetCondition } from "@/types";

export interface AssetFilters {
  status?: AssetStatus;
  categoryId?: string;
  departmentId?: string;
  query?: string;
}

export async function listAssets(filters: AssetFilters = {}) {
  return prisma.asset.findMany({
    where: {
      status: filters.status || undefined,
      categoryId: filters.categoryId || undefined,
      departmentId: filters.departmentId || undefined,
      ...(filters.query
        ? {
            OR: [
              { name: { contains: filters.query, mode: "insensitive" } },
              { tagNumber: { contains: filters.query, mode: "insensitive" } },
              { location: { contains: filters.query, mode: "insensitive" } },
            ],
          }
        : {}),
    },
    include: { category: true, department: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function getAsset(id: string) {
  return prisma.asset.findUnique({
    where: { id },
    include: { category: true, department: true, maintenanceLogs: { orderBy: { performedAt: "desc" } } },
  });
}

export async function listCategories() {
  return prisma.assetCategory.findMany({ orderBy: { name: "asc" } });
}

export async function listDepartments() {
  return prisma.department.findMany({ orderBy: { name: "asc" } });
}

export interface AssetInput {
  name: string;
  description?: string;
  categoryId: string;
  departmentId: string;
  location: string;
  supplier?: string;
  acquisitionDate: string;
  acquisitionValue: number;
  status: AssetStatus;
  condition: AssetCondition;
  notes?: string;
  createdById: string;
}

export async function createAsset(input: AssetInput) {
  const count = await prisma.asset.count();
  const category = await prisma.assetCategory.findUnique({ where: { id: input.categoryId } });

  const currentValue = depreciatedValue(
    input.acquisitionValue,
    input.acquisitionDate,
    category?.depreciationRate ?? 20
  );

  return prisma.asset.create({
    data: {
      tagNumber: generateTagNumber(count + 1),
      name: input.name,
      description: input.description,
      categoryId: input.categoryId,
      departmentId: input.departmentId,
      location: input.location,
      supplier: input.supplier,
      acquisitionDate: new Date(input.acquisitionDate),
      acquisitionValue: input.acquisitionValue,
      currentValue,
      status: input.status,
      condition: input.condition,
      notes: input.notes,
      createdById: input.createdById,
    },
  });
}

export async function updateAsset(id: string, input: Partial<AssetInput>) {
  return prisma.asset.update({
    where: { id },
    data: {
      ...input,
      acquisitionDate: input.acquisitionDate ? new Date(input.acquisitionDate) : undefined,
    },
  });
}

export async function deleteAsset(id: string) {
  return prisma.asset.delete({ where: { id } });
}
