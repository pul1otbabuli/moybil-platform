import { NextResponse } from "next/server";
import { authCookieName, signSessionToken, verifyCredentials } from "@/lib/auth";
import { ensureSeedData } from "@/lib/seed";

export async function POST(request: Request) {
  await ensureSeedData();
  const body = (await request.json()) as { username?: string; password?: string };
  const user = await verifyCredentials(body.username ?? "", body.password ?? "");

  if (!user) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const jwt = await signSessionToken(user);
  const response = NextResponse.json({ ok: true, user });
  response.cookies.set(authCookieName, jwt, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7
  });

  return response;
}
