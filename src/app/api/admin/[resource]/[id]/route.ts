import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { getCurrentUser } from "@/lib/auth";
import { getResourceConfig } from "@/lib/admin-resources";

export const runtime = "nodejs";

type Context = { params: Promise<{ resource: string; id: string }> };

async function getContext(context: Context) {
  const user = await getCurrentUser();
  if (!user) return { error: NextResponse.json({ error: "No autenticado" }, { status: 401 }) };
  const params = await context.params;
  const config = getResourceConfig(params.resource);
  if (!config) return { error: NextResponse.json({ error: "Recurso no encontrado" }, { status: 404 }) };
  const id = Number(params.id);
  if (!Number.isInteger(id) || id < 1) return { error: NextResponse.json({ error: "ID inválido" }, { status: 400 }) };
  return { config, id, resource: params.resource };
}

export async function PATCH(request: Request, context: Context) {
  const resolved = await getContext(context);
  if ("error" in resolved) return resolved.error;
  const { config, id, resource } = resolved;

  try {
    const parsed = config.update.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Revisa los datos.", fields: parsed.error.flatten().fieldErrors },
        { status: 400 },
      );
    }
    const data: Record<string, unknown> = { ...(parsed.data as Record<string, unknown>) };
    if (resource === "quotes") data.updatedAt = new Date();
    const result = (await db
      .update(config.table as any)
      .set(data as any)
      .where(eq(config.table.id, id))
      .returning()) as unknown as any[];
    const row = result[0];
    if (!row) return NextResponse.json({ error: "Registro no encontrado" }, { status: 404 });
    return NextResponse.json({ row });
  } catch (error) {
    console.error("Admin update failed", error);
    return NextResponse.json({ error: "No se pudo actualizar el registro." }, { status: 500 });
  }
}

export async function DELETE(_request: Request, context: Context) {
  const resolved = await getContext(context);
  if ("error" in resolved) return resolved.error;
  const { config, id } = resolved;

  try {
    const result = (await db
      .delete(config.table as any)
      .where(eq(config.table.id, id))
      .returning({ id: config.table.id })) as unknown as any[];
    const row = result[0];
    if (!row) return NextResponse.json({ error: "Registro no encontrado" }, { status: 404 });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Admin delete failed", error);
    return NextResponse.json({ error: "No se pudo eliminar el registro." }, { status: 500 });
  }
}
