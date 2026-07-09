import { NextResponse } from "next/server";
import { getKnowledgeAnswer } from "@/lib/mock-ai";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { question } = body;

    if (!question || typeof question !== "string") {
      return NextResponse.json(
        { error: "Missing question" },
        { status: 400 }
      );
    }

    const answer = getKnowledgeAnswer(question);

    // Simulate AI thinking time
    await new Promise((resolve) => setTimeout(resolve, 800));

    return NextResponse.json({ answer, question });
  } catch (error) {
    console.error("Knowledge chat error:", error);
    return NextResponse.json(
      { error: "Failed to get answer" },
      { status: 500 }
    );
  }
}
