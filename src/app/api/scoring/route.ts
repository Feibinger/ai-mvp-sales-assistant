import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { calculateScore } from "@/lib/scoring-engine";
import type { ScoreOption } from "@/types";

export async function GET() {
  try {
    const records = await prisma.scoringRecord.findMany({
      orderBy: { createdAt: "desc" },
    });

    const serialized = records.map((r) => ({
      ...r,
      createdAt: r.createdAt.toISOString(),
    }));

    return NextResponse.json(serialized);
  } catch (error) {
    console.error("Failed to fetch scoring records:", error);
    return NextResponse.json(
      { error: "Failed to fetch scoring records" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { dimensions, totalScore, level, salesAction } = body;

    // Validate
    if (!dimensions || !totalScore || !level) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Recalculate on server for security
    const result = calculateScore(dimensions as {
      revenue: ScoreOption;
      contact: ScoreOption;
      history: ScoreOption;
      ai: ScoreOption;
      visit: ScoreOption;
    });

    const record = await prisma.scoringRecord.create({
      data: {
        revenueOption: dimensions.revenue,
        revenueScore: result.dimensions.revenue.score,
        contactOption: dimensions.contact,
        contactScore: result.dimensions.contact.score,
        historyOption: dimensions.history,
        historyScore: result.dimensions.history.score,
        aiOption: dimensions.ai,
        aiScore: result.dimensions.ai.score,
        visitOption: dimensions.visit,
        visitScore: result.dimensions.visit.score,
        totalScore: result.totalScore,
        level: result.level,
        salesAction: result.salesAction,
      },
    });

    return NextResponse.json(
      {
        ...record,
        createdAt: record.createdAt.toISOString(),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to save scoring:", error);
    return NextResponse.json(
      { error: "Failed to save scoring" },
      { status: 500 }
    );
  }
}
