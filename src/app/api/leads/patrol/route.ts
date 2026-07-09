import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { runPatrol } from "@/lib/patrol-engine";

export async function POST() {
  try {
    // 获取现有线索标题用于去重
    const existingLeads = await prisma.lead.findMany({
      select: { eventSummary: true },
    });
    const existingTitles = existingLeads.map((l) => l.eventSummary);

    // 执行真实巡航
    const patrolResult = await runPatrol(existingTitles);

    // 将新线索写入数据库
    const savedLeads = [];
    for (const lead of patrolResult.newLeads) {
      const saved = await prisma.lead.create({
        data: {
          companyName: lead.companyName,
          eventType: lead.eventType,
          eventSummary: lead.eventSummary,
          sourceChannel: lead.sourceChannel,
          originalText: lead.originalText,
          originalLink: lead.originalLink || null,
          capturedAt: new Date(),
          lastPatrolAt: new Date(),
        },
      });
      savedLeads.push({
        ...saved,
        capturedAt: saved.capturedAt.toISOString(),
        lastPatrolAt: saved.lastPatrolAt?.toISOString() ?? null,
        createdAt: saved.createdAt.toISOString(),
      });
    }

    // Update lastPatrolAt on all existing leads
    await prisma.lead.updateMany({
      data: { lastPatrolAt: new Date() },
    });

    return NextResponse.json({
      patrolTime: patrolResult.patrolTime,
      newLeads: savedLeads,
      stats: {
        totalSources: patrolResult.totalSources,
        sourcesSucceeded: patrolResult.sourcesSucceeded,
        sourcesFailed: patrolResult.sourcesFailed,
        rawArticlesFound: patrolResult.rawArticlesFound,
        newLeadsCount: savedLeads.length,
        errors: patrolResult.errors,
      },
    });
  } catch (error: any) {
    console.error("Patrol failed:", error);
    return NextResponse.json(
      { error: "Patrol failed", message: error.message },
      { status: 500 }
    );
  }
}
