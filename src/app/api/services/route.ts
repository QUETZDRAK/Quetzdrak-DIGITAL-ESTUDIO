import { NextResponse } from "next/server";
import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { services } from "@/db/schema";

export const dynamic = "force-dynamic";
export async function GET() {
  const rows = await db.select().from(services).where(eq(services.active, true)).orderBy(asc(services.sortOrder));
  return NextResponse.json({ rows });
}
