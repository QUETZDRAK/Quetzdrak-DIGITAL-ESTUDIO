import { z } from "zod";
import {
  media,
  messages,
  plans,
  posts,
  projects,
  quotes,
  services,
} from "@/db/schema";
import { contactSchema, quoteSchema } from "@/lib/validation";

const slug = z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Usa minúsculas, números y guiones");
const text = (max = 5000) => z.string().trim().min(1).max(max);
const features = z.array(z.string().trim().min(1).max(160)).min(1).max(20);
const price = z.coerce.number().int().min(0).max(100000000);
const order = z.coerce.number().int().min(0).max(100000);
const image = text(2000);
const optionalUrl = z.union([z.string().trim().url(), z.literal("")]).nullable().optional();

const serviceSchema = z.object({
  slug,
  name: text(120),
  eyebrow: text(180),
  description: text(1200),
  icon: text(40),
  features,
  priceFrom: price,
  featured: z.boolean().default(false),
  active: z.boolean().default(true),
  sortOrder: order,
});

const planSchema = z.object({
  slug,
  name: text(120),
  description: text(1200),
  price,
  priceSuffix: text(60),
  features,
  highlighted: z.boolean().default(false),
  active: z.boolean().default(true),
  sortOrder: order,
});

const projectSchema = z.object({
  slug,
  title: text(160),
  category: text(160),
  summary: text(600),
  description: text(5000),
  imageUrl: image,
  tags: features,
  featured: z.boolean().default(false),
  liveUrl: optionalUrl,
  sortOrder: order,
});

const postSchema = z.object({
  slug,
  title: text(180),
  excerpt: text(800),
  content: text(20000),
  imageUrl: image,
  category: text(100),
  published: z.boolean().default(true),
});

const mediaSchema = z.object({
  title: text(160),
  url: image,
  alt: z.string().trim().max(300).optional().default(""),
});

const quoteUpdateSchema = z.object({
  status: z.enum(["nueva", "en_revision", "respondida", "cerrada"]),
});
const messageUpdateSchema = z.object({ read: z.boolean() });

export type ResourceConfig = {
  table: any;
  create: z.ZodTypeAny;
  update: z.ZodTypeAny;
};

export const resourceConfig: Record<string, ResourceConfig> = {
  services: { table: services, create: serviceSchema, update: serviceSchema.partial() },
  plans: { table: plans, create: planSchema, update: planSchema.partial() },
  projects: { table: projects, create: projectSchema, update: projectSchema.partial() },
  posts: { table: posts, create: postSchema, update: postSchema.partial() },
  media: { table: media, create: mediaSchema, update: mediaSchema.partial() },
  quotes: { table: quotes, create: quoteSchema, update: quoteUpdateSchema },
  messages: { table: messages, create: contactSchema, update: messageUpdateSchema },
};

export const resourceLabels: Record<string, string> = {
  services: "Servicios",
  plans: "Planes",
  projects: "Proyectos",
  posts: "Novedades",
  quotes: "Cotizaciones",
  messages: "Mensajes",
  media: "Medios",
};

export function getResourceConfig(resource: string) {
  return resourceConfig[resource] ?? null;
}
