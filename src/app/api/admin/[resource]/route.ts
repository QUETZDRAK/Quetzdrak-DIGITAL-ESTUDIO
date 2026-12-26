import { NextResponse } from "next/server";
import { db } from "@/db";
import { getCurrentUser } from "@/lib/auth";
import { getResourceConfig, resourceLabels } from "@/lib/admin-resources";

export const runtime = "nodejs";

type Context = { params: Promise<{ resource: string }> };

async function authorize() {
  const user = await getCurrentUser();
  return user;
}

export async function GET(_request: Request, context: Context) {
  const user = await authorize();
  if (!user) return NextResponse.json({ error: "No autenticado" }, { status: 401 });

  const { resource } = await context.params;
  const config = getResourceConfig(resource);
  if (!config) return NextResponse.json({ error: "Recurso no encontrado" }, { status: 404 });

  try {
    const rows = await db.select().from(config.table);
    return NextResponse.json({ resource, label: resourceLabels[resource], rows });
  } catch (error) {
    console.error("Admin list failed", error);
    return NextResponse.json({ error: "No se pudo cargar el recurso." }, { status: 500 });
  }
}

export async function POST(request: Request, context: Context) {
  const user = await authorize();
  if (!user) return NextResponse.json({ error: "No autenticado" }, { status: 401 });

  const { resource } = await context.params;
  const config = getResourceConfig(resource);
  if (!config) return NextResponse.json({ error: "Recurso no encontrado" }, { status: 404 });

  try {
    const parsed = config.create.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Revisa los datos.", fields: parsed.error.flatten().fieldErrors },
        { status: 400 },
      );
    }
    const result = (await db
      .insert(config.table as any)
      .values(parsed.data as any)
      .returning()) as unknown as any[];
    return NextResponse.json({ row: result[0] }, { status: 201 });
  } catch (error) {
    console.error("Admin create failed", error);
    return NextResponse.json({ error: "No se pudo guardar el registro." }, { status: 500 });
  }
}
