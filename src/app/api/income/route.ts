import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { canManageIncome } from "@/lib/roles";
import { createIncomeRecord, listIncomeRecords } from "@/lib/data/income";

const incomeSchema = z.object({
  sourceId: z.string(),
  department: z.string().min(1),
  amount: z.number().positive(),
  currency: z.string().optional(),
  receivedDate: z.string(),
  referenceNo: z.string().min(1),
  notes: z.string().optional(),
});

export async function GET(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const records = await listIncomeRecords({
    sourceId: searchParams.get("sourceId") || undefined,
    department: searchParams.get("department") || undefined,
    from: searchParams.get("from") || undefined,
    to: searchParams.get("to") || undefined,
    query: searchParams.get("q") || undefined,
  });

  return NextResponse.json(records);
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!canManageIncome(session.user.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json();
  const parsed = incomeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const record = await createIncomeRecord({ ...parsed.data, recordedById: session.user.id });
  return NextResponse.json(record, { status: 201 });
}
