import { NextResponse } from "next/server";
import { db } from "@/db";
import { quotes } from "@/db/schema";
import { quoteSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = quoteSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Revisa la información del formulario.", fields: parsed.error.flatten().fieldErrors },
        { status: 400 },
      );
    }

    const [created] = await db.insert(quotes).values(parsed.data).returning({ id: quotes.id });
    return NextResponse.json(
      { id: created.id, message: "Recibimos tu solicitud. Te contactaremos por el correo indicado." },
      { status: 201 },
    );
  } catch (error) {
    console.error("Quote creation failed", error);
    return NextResponse.json({ error: "No pudimos guardar la solicitud. Inténtalo de nuevo." }, { status: 500 });
  }
}
