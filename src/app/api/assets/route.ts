import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { canManageAssets } from "@/lib/roles";
import { createAsset, listAssets } from "@/lib/data/assets";

const assetSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
  categoryId: z.string(),
  departmentId: z.string(),
  location: z.string().min(1),
  supplier: z.string().optional(),
  acquisitionDate: z.string(),
  acquisitionValue: z.number().positive(),
  status: z.enum(["IN_USE", "IN_STORE", "UNDER_MAINTENANCE", "DISPOSED"]),
  condition: z.enum(["NEW", "GOOD", "FAIR", "POOR"]),
  notes: z.string().optional(),
});

export async function GET(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const assets = await listAssets({
    status: (searchParams.get("status") as any) || undefined,
    categoryId: searchParams.get("categoryId") || undefined,
    departmentId: searchParams.get("departmentId") || undefined,
    query: searchParams.get("q") || undefined,
  });

  return NextResponse.json(assets);
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!canManageAssets(session.user.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json();
  const parsed = assetSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const asset = await createAsset({ ...parsed.data, createdById: session.user.id });
  return NextResponse.json(asset, { status: 201 });
}
