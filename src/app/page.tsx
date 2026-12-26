import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { asc, desc, eq } from "drizzle-orm";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  Code2,
  Database,
  Globe2,
  Layers3,
  MessageSquare,
  PenTool,
  Rocket,
  ShieldCheck,
  Sparkles,
  Smartphone,
  Workflow,
  Zap,
} from "lucide-react";
import { db } from "@/db";
import { plans, posts, projects, services } from "@/db/schema";
import { Brand, BrandMark } from "@/components/brand";
import { ServiceIcon, ArrowIcon } from "@/components/icons";
import { SiteHeader } from "@/components/site-header";
import { Reveal } from "@/components/reveal";
import { ContactForm, Faq, QuoteForm } from "@/components/forms";
import { ProjectExplorer, type ProjectCardData } from "@/components/project-explorer";
import { PwaManager, WhatsAppButton } from "@/components/pwa";

export const dynamic = "force-dynamic";

async function getContent() {
  try {
    const [serviceRows, planRows, projectRows, postRows] = await Promise.all([
      db.select().from(services).where(eq(services.active, true)).orderBy(asc(services.sortOrder)),
      db.select().from(plans).where(eq(plans.active, true)).orderBy(asc(plans.sortOrder)),
      db.select().from(projects).orderBy(asc(projects.sortOrder)),
      db.select().from(posts).where(eq(posts.published, true)).orderBy(desc(posts.createdAt)),
    ]);
    return { services: serviceRows, plans: planRows, projects: projectRows, posts: postRows };
  } catch (error) {
    console.error("Public content could not be loaded", error);
    return { services: [], plans: [], projects: [], posts: [] };
  }
}

function SectionHeading({ eyebrow, title, copy, action }: { eyebrow: string; title: ReactNode; copy?: string; action?: ReactNode }) {
  return (
    <div className="section-heading">
      <div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div>
      <div className="section-heading-side">{copy && <p>{copy}</p>}{action}</div>
    </div>
  );
}

function money(value: number) {
  return value === 0 ? "A medida" : `$${value.toLocaleString("es-MX")} MXN`;
}

export default async function HomePage() {
  const content = await getContent();
  const featured = content.projects.find((project) => project.featured) ?? content.projects[0];
  const portfolio = content.projects.filter((project) => project.slug !== featured?.slug).map((project): ProjectCardData => ({
    slug: project.slug,
    title: project.title,
    category: project.category,
    summary: project.summary,
    imageUrl: project.imageUrl,
    tags: project.tags,
  }));
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero" id="inicio">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-glow" aria-hidden="true" />
          <div className="container hero-layout">
            <div className="hero-copy">
              <div className="hero-kicker"><span className="status-dot" /> TECHNOLOGY &amp; DIGITAL CREATIVE STUDIO</div>
              <h1>Desarrollamos<br /><em>tus ideas.</em></h1>
              <p className="hero-lead">Convertimos ideas en experiencias digitales premium: webs, sistemas, aplicaciones y automatización.</p>
              <div className="hero-actions">
                <Link href="#cotizacion" className="button button-primary">Iniciar un proyecto <ArrowUpRight size={18} /></Link>
                <Link href="#portafolio" className="button button-ghost">Explorar portafolio <ArrowRight size={17} /></Link>
              </div>
              <div className="hero-proof">
                <div><strong>06</strong><span>servicios<br />especializados</span></div>
                <div><strong>100%</strong><span>diseño<br />a medida</span></div>
                <div><strong>PWA</strong><span>instalable en<br />cualquier pantalla</span></div>
              </div>
            </div>
            <div className="hero-visual" aria-label="Identidad QUETZDRAK">
              <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
              <div className="hero-logo"><Image src="/images/brand-mark.png" alt="Dragón tecnológico QUETZDRAK con Q integrada" fill priority sizes="(max-width: 900px) 80vw, 44vw" /></div>
              <div className="floating-card floating-card-top"><span><Code2 size={16} /></span><div><small>ESTRATEGIA → CÓDIGO</small><strong>Ideas con propósito</strong></div></div>
              <div className="floating-card floating-card-bottom"><span><Sparkles size={16} /></span><div><small>DISEÑO QUE DEJA HUELLA</small><strong>Premium por naturaleza</strong></div></div>
              <div className="visual-caption"><span>QD</span><p>Technology<br />&amp; creative studio</p></div>
            </div>
          </div>
          <div className="container hero-bottom"><span>DESLIZA PARA DESCUBRIR</span><div className="hero-bottom-line" /><span>DESARROLLAMOS TUS IDEAS</span></div>
        </section>

        <div className="tech-marquee" aria-hidden="true"><div>REACT <span>✦</span> NEXT.JS <span>✦</span> TYPESCRIPT <span>✦</span> POSTGRESQL <span>✦</span> PWA <span>✦</span> API REST <span>✦</span> REACT <span>✦</span> NEXT.JS <span>✦</span> TYPESCRIPT <span>✦</span> POSTGRESQL <span>✦</span> PWA <span>✦</span> API REST <span>✦</span></div></div>

        <section className="section services-section" id="servicios">
          <div className="container">
            <Reveal><SectionHeading eyebrow="01 / Servicios" title={<>Tecnología que <em>trabaja para ti.</em></>} copy="Del primer boceto al soporte continuo. Soluciones digitales pensadas para resolver, no solo para verse bien." /></Reveal>
            <div className="services-grid">
              {content.services.map((service, index) => (
                <Reveal key={service.id} delay={index * 70}>
                  <article className="service-card">
                    <div className="service-card-top"><span className="service-icon"><ServiceIcon name={service.icon} /></span><span className="service-number">{String(index + 1).padStart(2, "0")}</span></div>
                    <p className="eyebrow">{service.eyebrow}</p><h3>{service.name}</h3><p className="service-description">{service.description}</p>
                    <ul>{service.features.map((feature) => <li key={feature}><Check size={14} />{feature}</li>)}</ul>
                    <Link href={`/?servicio=${encodeURIComponent(service.name)}#cotizacion`} className="card-link">Quiero este servicio <ArrowIcon /></Link>
                  </article>
                </Reveal>
              ))}
            </div>
            {content.services.length === 0 && <p className="empty-state">Los servicios están en preparación. Escríbenos para conocer las opciones disponibles.</p>}
            <p className="price-note">Los importes mostrados en planes son precios de referencia en MXN y se confirman según alcance.</p>
          </div>
        </section>

        <section className="section portfolio-section" id="portafolio">
          <div className="container">
            <Reveal><SectionHeading eyebrow="02 / Portafolio" title={<>Proyectos con <em>identidad propia.</em></>} copy="Una selección de proyectos del estudio: webs, aplicaciones y experiencias digitales." action={<Link href="#cotizacion" className="text-link">Tu proyecto puede ser el próximo <ArrowUpRight size={16} /></Link>} /></Reveal>
            {featured && (
              <Reveal><Link href={`/proyectos/${featured.slug}`} className="featured-project">
                <div className="featured-image"><Image src={featured.imageUrl} alt={`${featured.title}, proyecto destacado`} fill priority sizes="(max-width: 900px) 100vw, 55vw" /><span className="featured-label"><span />Proyecto destacado</span></div>
                <div className="featured-copy"><p className="eyebrow">{featured.category}</p><h3>{featured.title}</h3><p>{featured.summary}</p><div className="tag-row">{featured.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><span className="round-link"><ArrowUpRight size={24} /></span></div>
              </Link></Reveal>
            )}
            <ProjectExplorer projects={portfolio} />
          </div>
        </section>

        <section className="section about-section" id="estudio">
          <div className="container about-layout">
            <Reveal className="about-visual"><div className="about-image"><Image src="/images/studio-abstract.jpg" alt="Universo tecnológico abstracto de QUETZDRAK" fill sizes="(max-width: 900px) 100vw, 45vw" /><div className="about-image-caption"><BrandMark /><span>Un estudio.<br /><strong>Una visión.</strong></span></div></div></Reveal>
            <Reveal className="about-copy" delay={100}><p className="eyebrow">03 / Sobre QUETZDRAK</p><h2>No hacemos plantillas.<br /><em>Hacemos identidad.</em></h2><p>QUETZDRAK es un estudio tecnológico y creativo que une estrategia, diseño y desarrollo para dar forma a ideas digitales con carácter.</p><p>Trabajamos con procesos claros y decisiones fundamentadas. Cada proyecto empieza por entender el problema y termina con una experiencia útil, memorable y lista para crecer.</p><div className="values-list"><div><span>01</span><strong>Estrategia antes que estética</strong></div><div><span>02</span><strong>Diseño con intención</strong></div><div><span>03</span><strong>Tecnología que escala</strong></div></div><Link href="#proceso" className="text-link">Conoce nuestro proceso <ArrowRight size={16} /></Link></Reveal>
          </div>
        </section>

        <section className="section tech-section" id="tecnologias">
          <div className="container">
            <Reveal><SectionHeading eyebrow="04 / Tecnologías" title={<>Herramientas que <em>impulsan.</em></>} copy="Una stack moderna para construir productos rápidos, seguros y mantenibles." /></Reveal>
            <div className="tech-layout"><Reveal className="tech-orbit-card"><div className="code-window"><div className="code-window-bar"><span /><span /><span /><small>QD / stack.ts</small></div><pre><code><span className="code-purple">const</span> studio = {"{"}{`\n`}  nombre: <span className="code-green">&quot;QUETZDRAK&quot;</span>,{`\n`}  enfoque: <span className="code-green">&quot;ideas con propósito&quot;</span>,{`\n`}  stack: [<span className="code-green">&quot;react&quot;</span>, <span className="code-green">&quot;postgresql&quot;</span>],{`\n`}  entregar: <span className="code-purple">true</span>{`\n`}{"}"};</code></pre><div className="code-status"><span className="status-dot" /> BUILD READY</div></div></Reveal><div className="tech-grid">{[
              ["React", "Interfaces reactivas", Globe2], ["Next.js", "Aplicaciones fullstack", Layers3], ["TypeScript", "Código robusto", Code2], ["PostgreSQL", "Datos confiables", Database], ["Drizzle ORM", "Acceso tipado", Database], ["API REST", "Integraciones abiertas", Workflow], ["PWA", "Experiencia instalable", Smartphone], ["Seguridad", "Acceso y sesiones", ShieldCheck],
            ].map(([name, description, Icon], index) => { const TechIcon = Icon as typeof Globe2; return <Reveal key={name as string} delay={index * 45}><div className="tech-item"><TechIcon size={22} /><div><strong>{name as string}</strong><span>{description as string}</span></div></div></Reveal>; })}</div></div>
          </div>
        </section>

        <section className="section process-section" id="proceso">
          <div className="container"><Reveal><SectionHeading eyebrow="05 / Proceso" title={<>De la idea al <em>lanzamiento.</em></>} copy="Un recorrido claro, con decisiones visibles y espacios para validar cada avance." /></Reveal><div className="process-grid">{[
            ["01", "Descubrir", "Escuchamos, documentamos y definimos el problema antes de escribir código.", MessageSquare],
            ["02", "Diseñar", "Convertimos el alcance en una experiencia visual, funcional y accesible.", PenTool],
            ["03", "Desarrollar", "Construimos, conectamos y probamos cada pieza del producto.", Code2],
            ["04", "Acompañar", "Lanzamos con soporte, mejoras y una mirada de largo plazo.", Rocket],
          ].map(([number, title, copy, Icon], index) => { const StepIcon = Icon as typeof Code2; return <Reveal key={number as string} delay={index * 90}><article className="process-card"><div className="process-top"><span>{number as string}</span><StepIcon size={22} /></div><h3>{title as string}</h3><p>{copy as string}</p></article></Reveal>; })}</div></div>
        </section>

        <section className="section plans-section" id="planes">
          <div className="container"><Reveal><SectionHeading eyebrow="06 / Planes" title={<>Un punto de partida.<br /><em>Un alcance a tu medida.</em></>} copy="Paquetes de referencia para ordenar la conversación. La propuesta final se ajusta a tu proyecto." /></Reveal><div className="plans-grid">{content.plans.map((plan, index) => <Reveal key={plan.id} delay={index * 80}><article className={`plan-card ${plan.highlighted ? "highlighted" : ""}`}>{plan.highlighted && <span className="popular-label">MÁS ELEGIDO</span>}<p className="eyebrow">Paquete {String(index + 1).padStart(2, "0")}</p><h3>{plan.name}</h3><p>{plan.description}</p><div className="plan-price"><strong>{money(plan.price)}</strong><span>{plan.price === 0 ? "propuesta personalizada" : plan.priceSuffix}</span></div><ul>{plan.features.map((feature) => <li key={feature}><Check size={15} />{feature}</li>)}</ul><Link href={`/?plan=${plan.slug}#cotizacion`} className={`button ${plan.highlighted ? "button-primary" : "button-outline"}`}>Solicitar este plan <ArrowUpRight size={17} /></Link></article></Reveal>)}</div><p className="price-note">Precios de referencia, no cotizaciones cerradas. No incluye costos de terceros como dominios, hosting o licencias.</p></div>
        </section>

        <section className="section faq-section" id="faq"><div className="container faq-layout"><Reveal><p className="eyebrow">07 / Preguntas frecuentes</p><h2>Antes de<br /><em>empezar.</em></h2><p>Resolvemos las dudas más comunes para que tomes una decisión con información.</p><WhatsAppButton className="button button-outline" /></Reveal><Reveal delay={100}><Faq /></Reveal></div></section>

        <section className="section quote-section" id="cotizacion"><div className="container quote-layout"><Reveal><p className="eyebrow">08 / Hablemos de tu idea</p><h2>Tu próximo proyecto<br /><em>empieza aquí.</em></h2><p>Cuéntanos qué tienes en mente. Recibirás una respuesta para agendar una primera conversación, sin compromiso.</p><div className="contact-mini"><span><MessageSquare size={19} /></span><div><small>RESPUESTA PERSONAL</small><strong>Escríbenos por WhatsApp</strong></div><WhatsAppButton /></div><div className="quote-note"><Clock3 size={17} /><span>Revisamos cada solicitud manualmente.</span></div></Reveal><Reveal className="form-panel" delay={100}><div className="form-panel-heading"><span>FORMULARIO DE COTIZACIÓN</span><span>QD / 01</span></div><QuoteForm services={content.services.map((service) => ({ id: service.id, name: service.name }))} /></Reveal></div></section>

        <section className="section contact-section" id="contacto"><div className="container contact-layout"><Reveal><p className="eyebrow">09 / Contacto</p><h2>¿Solo quieres<br /><em>saludar?</em></h2><p>También puedes dejarnos un mensaje. Será guardado en el panel del estudio para dar seguimiento.</p><div className="contact-details"><div><span>01</span><p><small>Canal directo</small><strong>WhatsApp / formulario</strong></p></div><div><span>02</span><p><small>Horario de atención</small><strong>Lunes a viernes · por agendar</strong></p></div></div></Reveal><Reveal className="contact-form-panel" delay={100}><ContactForm /></Reveal></div></section>

        <section className="section blog-section" id="novedades"><div className="container"><Reveal><SectionHeading eyebrow="10 / Novedades" title={<>Ideas para <em>seguir avanzando.</em></>} copy="Ideas, procesos y aprendizajes del estudio." /></Reveal><div className="blog-grid">{content.posts.slice(0, 3).map((post, index) => <Reveal key={post.id} delay={index * 70}><Link href={`/novedades/${post.slug}`} className="blog-card"><div className="blog-image"><Image src={post.imageUrl} alt="" fill sizes="(max-width: 800px) 100vw, 33vw" /><span>{post.category}</span></div><div className="blog-copy"><p className="eyebrow">{new Date(post.createdAt).toLocaleDateString("es-MX", { year: "numeric", month: "short", day: "numeric" })}</p><h3>{post.title}</h3><p>{post.excerpt}</p><span className="text-link">Leer artículo <ArrowUpRight size={15} /></span></div></Link></Reveal>)}</div>{content.posts.length === 0 && <p className="empty-state">Pronto publicaremos novedades desde el panel.</p>}</div></section>

        <section className="final-cta"><div className="final-cta-glow" /><div className="container final-cta-inner"><BrandMark /><p className="eyebrow">QUETZDRAK / TECHNOLOGY &amp; DIGITAL CREATIVE STUDIO</p><h2>Una idea puede<br /><em>cambiarlo todo.</em></h2><p>Desarrollamos tus ideas. Diseñamos tus momentos.</p><Link href="#cotizacion" className="button button-primary">Hagámoslo realidad <ArrowUpRight size={18} /></Link></div></section>
      </main>

      <footer className="site-footer"><div className="container footer-top"><div className="footer-brand"><Brand /><p>Tecnología y creatividad para ideas que quieren ir más lejos.</p></div><div className="footer-links"><div><small>EXPLORA</small><Link href="#servicios">Servicios</Link><Link href="#portafolio">Portafolio</Link><Link href="#estudio">Estudio</Link><Link href="#novedades">Novedades</Link></div><div><small>PROYECTO</small><Link href="#planes">Planes</Link><Link href="#proceso">Proceso</Link><Link href="#faq">Preguntas</Link><Link href="#cotizacion">Cotización</Link></div><div><small>ESTUDIO</small><Link href="/admin">Panel administrativo</Link><a href="/manifest.webmanifest">Instalar PWA</a><a href="/sitemap.xml">Sitemap</a></div></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} QUETZDRAK. Todos los derechos reservados.</span><span>Desarrollamos tus ideas.</span></div></footer>
      <WhatsAppButton className="floating-whatsapp" /><PwaManager />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "ProfessionalService", name: "QUETZDRAK", description: "Technology & Digital Creative Studio. Desarrollamos tus ideas.", url: siteUrl }) }} />
    </>
  );
}
