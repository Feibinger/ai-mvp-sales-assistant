import { NextResponse } from "next/server";
import { simulatePracticeReply } from "@/lib/mock-ai";
import type { ClientStyle } from "@/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { config, messageCount, message } = body;

    if (!config) {
      return NextResponse.json(
        { error: "Missing config" },
        { status: 400 }
      );
    }

    const result = simulatePracticeReply(
      config.clientStyle as ClientStyle,
      config.visitGoal,
      messageCount ?? 0
    );

    // Simulate network delay for realism
    await new Promise((resolve) => setTimeout(resolve, 600));

    return NextResponse.json(result);
  } catch (error) {
    console.error("Practice API error:", error);
    return NextResponse.json(
      { error: "Failed to generate reply" },
      { status: 500 }
    );
  }
}
