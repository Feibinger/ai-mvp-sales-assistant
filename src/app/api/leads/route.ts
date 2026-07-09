import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const leads = await prisma.lead.findMany({
      orderBy: { capturedAt: "desc" },
    });

    // Serialize dates to strings
    const serialized = leads.map((lead) => ({
      ...lead,
      capturedAt: lead.capturedAt.toISOString(),
      lastPatrolAt: lead.lastPatrolAt?.toISOString() ?? null,
      createdAt: lead.createdAt.toISOString(),
    }));

    return NextResponse.json(serialized);
  } catch (error) {
    console.error("Failed to fetch leads:", error);
    return NextResponse.json(
      { error: "Failed to fetch leads" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const lead = await prisma.lead.create({
      data: {
        companyName: body.companyName,
        eventType: body.eventType,
        eventSummary: body.eventSummary,
        sourceChannel: body.sourceChannel,
        originalText: body.originalText,
        originalLink: body.originalLink,
      },
    });

    return NextResponse.json(lead, { status: 201 });
  } catch (error) {
    console.error("Failed to create lead:", error);
    return NextResponse.json(
      { error: "Failed to create lead" },
      { status: 500 }
    );
  }
}
