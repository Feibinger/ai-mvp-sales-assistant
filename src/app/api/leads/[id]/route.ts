import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const lead = await prisma.lead.findUnique({
      where: { id: params.id },
    });

    if (!lead) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    }

    return NextResponse.json({
      ...lead,
      capturedAt: lead.capturedAt.toISOString(),
      lastPatrolAt: lead.lastPatrolAt?.toISOString() ?? null,
      createdAt: lead.createdAt.toISOString(),
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch lead" },
      { status: 500 }
    );
  }
}
