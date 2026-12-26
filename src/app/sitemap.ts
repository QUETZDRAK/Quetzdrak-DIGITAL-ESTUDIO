import type { MetadataRoute } from "next";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { posts, projects } from "@/db/schema";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const staticPages = [{ url: base, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 1 }];
  try {
    const [projectRows, postRows] = await Promise.all([db.select({ slug: projects.slug }).from(projects), db.select({ slug: posts.slug }).from(posts).where(eq(posts.published, true))]);
    return [
      ...staticPages,
      ...projectRows.map((row) => ({ url: `${base}/proyectos/${row.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 })),
      ...postRows.map((row) => ({ url: `${base}/novedades/${row.slug}`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.6 })),
    ];
  } catch {
    return staticPages;
  }
}
