import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import { createSession } from "@/lib/auth";
import { verifyPassword } from "@/lib/password";
import { loginSchema } from "@/lib/validation";

export const runtime = "nodejs";

const attempts = new Map<string, { count: number; resetAt: number }>();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Ingresa un correo y una contraseña válidos." }, { status: 400 });
    }

    const email = parsed.data.email.toLowerCase();
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
    const key = `${ip}:${email}`;
    const current = attempts.get(key);
    if (current && current.resetAt > Date.now() && current.count >= 5) {
      return NextResponse.json({ error: "Demasiados intentos. Espera unos minutos." }, { status: 429 });
    }

    const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1);
    const valid = user && verifyPassword(parsed.data.password, user.passwordHash);
    if (!user || !valid || user.role !== "admin") {
      attempts.set(key, { count: (current?.count ?? 0) + 1, resetAt: Date.now() + 15 * 60 * 1000 });
      return NextResponse.json({ error: "Credenciales incorrectas." }, { status: 401 });
    }

    await createSession(user.id);
    attempts.delete(key);
    return NextResponse.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    console.error("Login failed", error);
    return NextResponse.json({ error: "No pudimos iniciar sesión." }, { status: 500 });
  }
}
