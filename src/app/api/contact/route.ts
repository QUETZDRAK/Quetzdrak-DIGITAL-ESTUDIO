import { NextResponse } from "next/server";
import { db } from "@/db";
import { messages } from "@/db/schema";
import { contactSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Revisa la información del formulario.", fields: parsed.error.flatten().fieldErrors },
        { status: 400 },
      );
    }

    const [created] = await db.insert(messages).values(parsed.data).returning({ id: messages.id });
    return NextResponse.json(
      { id: created.id, message: "Mensaje enviado. Gracias por escribirnos." },
      { status: 201 },
    );
  } catch (error) {
    console.error("Message creation failed", error);
    return NextResponse.json({ error: "No pudimos enviar el mensaje. Inténtalo de nuevo." }, { status: 500 });
  }
}
