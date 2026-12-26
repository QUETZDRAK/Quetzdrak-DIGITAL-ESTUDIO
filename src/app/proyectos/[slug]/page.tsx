import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { SiteHeader } from "@/components/site-header";
import { BrandMark } from "@/components/brand";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

async function getProject(slug: string) {
  const [project] = await db.select().from(projects).where(eq(projects.slug, slug)).limit(1);
  return project;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  return project ? { title: project.title, description: project.summary } : { title: "Proyecto no encontrado" };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();
  return (
    <><SiteHeader /><main className="detail-page"><div className="container detail-container">
      <Link href="/#portafolio" className="text-link detail-back"><ArrowLeft size={16} /> Volver al portafolio</Link>
      <div className="detail-hero"><div><p className="eyebrow">{project.category}</p><h1>{project.title}</h1><p>{project.summary}</p><div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div><BrandMark /></div>
      <div className="detail-image"><Image src={project.imageUrl} alt={`${project.title} — ${project.category}`} fill priority sizes="100vw" /></div>
      <div className="detail-body"><div><p className="eyebrow">La propuesta</p><h2>Una experiencia con intención.</h2></div><div>{project.description.split("\n").map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div></div>
      <div className="detail-cta"><div><p className="eyebrow">¿Tienes una idea similar?</p><h2>Hagámosla realidad.</h2></div><Link href="/#cotizacion" className="button button-primary">Solicitar cotización <ArrowUpRight size={17} /></Link></div>
    </div></main></>
  );
}
