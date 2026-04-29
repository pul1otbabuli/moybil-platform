import { cookies } from "next/headers";
import { jwtVerify, SignJWT } from "jose";
import { prisma } from "@/lib/prisma";
import { SessionUser } from "@/lib/types";

const SESSION_COOKIE = "moybil_session";
const JWT_SECRET = process.env.JWT_SECRET ?? "change-this-secret-in-production";
const secretKey = new TextEncoder().encode(JWT_SECRET);

export async function verifyCredentials(username: string, password: string): Promise<SessionUser | null> {
  const found = await prisma.user.findUnique({ where: { username } });
  if (!found || found.password !== password) return null;
  return { username: found.username, role: found.role as SessionUser["role"] };
}

export async function signSessionToken(user: SessionUser): Promise<string> {
  return new SignJWT({ role: user.role })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.username)
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secretKey);
}

export async function verifySessionToken(raw: string | undefined): Promise<SessionUser | null> {
  if (!raw) return null;
  try {
    const { payload } = await jwtVerify(raw, secretKey);
    if (!payload.sub || !payload.role) return null;
    return { username: payload.sub, role: payload.role as SessionUser["role"] };
  } catch {
    return null;
  }
}

export async function getServerSessionUser(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  return verifySessionToken(cookieStore.get(SESSION_COOKIE)?.value);
}

export const authCookieName = SESSION_COOKIE;
