import { NextResponse } from "next/server";
import { verifySessionToken } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ensureSeedData } from "@/lib/seed";
import { Tournament } from "@/lib/types";

export async function GET() {
  await ensureSeedData();
  const data = await prisma.tournament.findMany({
    orderBy: { createdAt: "desc" },
    include: { streams: true }
  });
  return NextResponse.json({ data });
}

export async function POST(request: Request) {
  await ensureSeedData();
  const rawCookie = request.headers.get("cookie") ?? "";
  const token = rawCookie
    .split(";")
    .map((s) => s.trim())
    .find((part) => part.startsWith("moybil_session="))
    ?.split("=")[1];

  const user = await verifySessionToken(token);
  if (!user || user.role !== "organizer") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = (await request.json()) as Partial<Tournament> & { notes?: string; streams?: { title: string; url: string }[] };
  if (!body.title || !body.city || !body.date || !body.discipline) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const created = await prisma.tournament.create({
    data: {
      slug: `${body.title.toLowerCase().replace(/\s+/g, "-")}-${Date.now()}`,
      title: body.title,
      city: body.city,
      date: body.date,
      discipline: body.discipline,
      players: body.players ?? 0,
      status: "Registration open",
      notes: body.notes,
      streams: {
        create: (body.streams ?? []).map((stream) => ({
          title: stream.title,
          url: stream.url,
          platform: /vk\.com|vkvideo\.ru/i.test(stream.url) ? "vk" : "youtube"
        }))
      }
    }
  });

  return NextResponse.json({ data: created }, { status: 201 });
}
