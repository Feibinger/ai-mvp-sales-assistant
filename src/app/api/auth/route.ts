import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const user = await prisma.user.findFirst({
      where: { role: "sales" },
    });

    if (!user) {
      return NextResponse.json(
        {
          id: "mock-1",
          name: "张明辉",
          email: "zhangmh@ai-mvp.com",
          avatar: null,
          role: "sales",
        },
        { status: 200 }
      );
    }

    return NextResponse.json(user);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch user" },
      { status: 500 }
    );
  }
}
