import { NextResponse } from "next/server";
import { db } from "@/db";
import { studentProgress } from "@/db/schema";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

type Body = {
  studentId?: string;
  xp?: number;
  episodesCompleted?: string[];
  badges?: string[];
  vocabCollected?: string[];
  bestScores?: Record<string, number>;
};

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const studentId = searchParams.get("studentId");
  if (!studentId) {
    return NextResponse.json({ error: "studentId required" }, { status: 400 });
  }
  try {
    const rows = await db
      .select()
      .from(studentProgress)
      .where(eq(studentProgress.studentId, studentId))
      .limit(1);
    return NextResponse.json({ progress: rows[0] ?? null });
  } catch (err) {
    console.error("progress GET failed", err);
    return NextResponse.json({ progress: null, degraded: true }, { status: 200 });
  }
}

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: "invalid json" }, { status: 400 });
  }
  if (!body.studentId) {
    return NextResponse.json({ error: "studentId required" }, { status: 400 });
  }
  try {
    const rows = await db
      .insert(studentProgress)
      .values({
        studentId: body.studentId,
        xp: body.xp ?? 0,
        episodesCompleted: body.episodesCompleted ?? [],
        badges: body.badges ?? [],
        vocabCollected: body.vocabCollected ?? [],
        bestScores: body.bestScores ?? {},
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: studentProgress.studentId,
        set: {
          xp: body.xp ?? 0,
          episodesCompleted: body.episodesCompleted ?? [],
          badges: body.badges ?? [],
          vocabCollected: body.vocabCollected ?? [],
          bestScores: body.bestScores ?? {},
          updatedAt: new Date(),
        },
      })
      .returning();
    return NextResponse.json({ ok: true, progress: rows[0] });
  } catch (err) {
    console.error("progress POST failed", err);
    return NextResponse.json({ ok: false, degraded: true }, { status: 200 });
  }
}
