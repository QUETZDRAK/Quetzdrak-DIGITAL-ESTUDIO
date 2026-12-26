import { z } from "zod";

const optionalText = (max: number) => z.string().trim().max(max).optional().default("");

export const quoteSchema = z.object({
  name: z.string().trim().min(2, "Escribe tu nombre").max(100),
  email: z.string().trim().email("Escribe un correo válido").max(160),
  phone: optionalText(40),
  company: optionalText(120),
  service: z.string().trim().min(2, "Selecciona un servicio").max(120),
  budget: optionalText(80),
  message: z.string().trim().min(10, "Cuéntanos un poco más").max(3000),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(160),
  message: z.string().trim().min(10).max(3000),
});

export const loginSchema = z.object({
  email: z.string().trim().email().max(160),
  password: z.string().min(8).max(200),
});
