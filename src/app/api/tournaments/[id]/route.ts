import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { ensureSeedData } from "@/lib/seed";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  await ensureSeedData();
  const tournament = await prisma.tournament.findFirst({
    where: {
      OR: [{ id: params.id }, { slug: params.id }]
    },
    include: {
      streams: true,
      bracketRounds: {
        orderBy: { order: "asc" },
        include: { matches: { orderBy: { order: "asc" } } }
      }
    }
  });

  if (!tournament) {
    return NextResponse.json({ error: "Tournament not found" }, { status: 404 });
  }

  return NextResponse.json({
    data: {
      tournament,
      bracket: tournament.bracketRounds
    }
  });
}
