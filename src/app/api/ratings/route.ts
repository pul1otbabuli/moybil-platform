import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { ensureSeedData } from "@/lib/seed";

export async function GET() {
  await ensureSeedData();
  const data = await prisma.rating.findMany({ orderBy: { points: "desc" } });
  return NextResponse.json({ data });
}
