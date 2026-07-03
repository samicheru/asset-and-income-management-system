import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { canManageIncome } from "@/lib/roles";
import { createIncomeSource, listIncomeSources } from "@/lib/data/income";

const sourceSchema = z.object({
  name: z.string().min(2),
  category: z.enum([
    "TUITION_EXTENSION",
    "RENTAL",
    "CONSULTANCY",
    "TRAINING",
    "RESEARCH_GRANT",
    "CAFETERIA_SERVICES",
    "OTHER",
  ]),
  description: z.string().optional(),
});

export async function GET() {
  const sources = await listIncomeSources();
  return NextResponse.json(sources);
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!canManageIncome(session.user.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json();
  const parsed = sourceSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const source = await createIncomeSource(parsed.data.name, parsed.data.category, parsed.data.description);
  return NextResponse.json(source, { status: 201 });
}
