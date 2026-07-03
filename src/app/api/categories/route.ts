import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { canManageAssets } from "@/lib/roles";
import { prisma } from "@/lib/prisma";

const categorySchema = z.object({
  name: z.string().min(2),
  usefulLifeYears: z.number().int().positive(),
  depreciationRate: z.number().positive().max(100),
});

export async function GET() {
  const categories = await prisma.assetCategory.findMany({ orderBy: { name: "asc" } });
  return NextResponse.json(categories);
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!canManageAssets(session.user.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json();
  const parsed = categorySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const category = await prisma.assetCategory.create({ data: parsed.data });
  return NextResponse.json(category, { status: 201 });
}
