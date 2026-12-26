import { NextResponse } from "next/server";
import { asc } from "drizzle-orm";
import { db } from "@/db";
import { projects } from "@/db/schema";

export const dynamic = "force-dynamic";
export async function GET() {
  const rows = await db.select().from(projects).orderBy(asc(projects.sortOrder));
  return NextResponse.json({ rows });
}
