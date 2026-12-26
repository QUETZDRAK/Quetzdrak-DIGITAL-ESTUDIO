import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { db } from "@/db";
import { posts } from "@/db/schema";
import { SiteHeader } from "@/components/site-header";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };

async function getPost(slug: string) {
  const [post] = await db.select().from(posts).where(eq(posts.slug, slug)).limit(1);
  return post;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  return post ? { title: post.title, description: post.excerpt } : { title: "Novedad no encontrada" };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  return (
    <><SiteHeader /><main className="detail-page"><article className="container detail-container article-container">
      <Link href="/#novedades" className="text-link detail-back"><ArrowLeft size={16} /> Volver a novedades</Link>
      <header className="article-header"><p className="eyebrow">{post.category} / {new Date(post.createdAt).toLocaleDateString("es-MX", { year: "numeric", month: "long", day: "numeric" })}</p><h1>{post.title}</h1><p>{post.excerpt}</p></header>
      <div className="detail-image article-image"><Image src={post.imageUrl} alt="" fill priority sizes="100vw" /></div>
      <div className="article-body">{post.content.split("\n").filter(Boolean).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
      <div className="detail-cta"><div><p className="eyebrow">QUETZDRAK</p><h2>Desarrollamos tus ideas.</h2></div><Link href="/#cotizacion" className="button button-primary">Conversemos <ArrowUpRight size={17} /></Link></div>
    </article></main></>
  );
}
