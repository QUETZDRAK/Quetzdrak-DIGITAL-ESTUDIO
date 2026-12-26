import { eq } from "drizzle-orm";
import { db } from "@/db";
import {
  media,
  plans,
  posts,
  projects,
  services,
  users,
} from "@/db/schema";
import { hashPassword } from "@/lib/password";

const serviceSeed = [
  {
    slug: "paginas-web",
    name: "Páginas web",
    eyebrow: "Tu negocio merece destacar",
    description: "Sitios web modernos, rápidos y adaptables que convierten visitas en oportunidades.",
    icon: "globe",
    features: ["Diseño profesional", "Alta velocidad", "100% responsive", "SEO técnico"],
    priceFrom: 12000,
    featured: true,
    sortOrder: 1,
  },
  {
    slug: "sistemas-empresariales",
    name: "Sistemas y software",
    eyebrow: "Tecnología que facilita tu trabajo",
    description: "Sistemas a la medida para centralizar procesos, información y decisiones.",
    icon: "layers",
    features: ["Software personalizado", "Soluciones en la nube", "Seguridad de datos", "Integraciones"],
    priceFrom: 25000,
    featured: true,
    sortOrder: 2,
  },
  {
    slug: "apps-moviles",
    name: "Aplicaciones móviles",
    eyebrow: "Tus ideas al alcance de todos",
    description: "Aplicaciones intuitivas y de alto rendimiento para iOS, Android y web.",
    icon: "smartphone",
    features: ["Rendimiento", "Experiencia única", "Multiplataforma", "PWA instalable"],
    priceFrom: 18000,
    featured: false,
    sortOrder: 3,
  },
  {
    slug: "invitaciones-digitales",
    name: "Invitaciones digitales",
    eyebrow: "Celebra con estilo",
    description: "Experiencias digitales espectaculares para cumpleaños, XV años, bodas y eventos.",
    icon: "sparkles",
    features: ["Diseños únicos", "Personalizadas", "Animadas", "Compartibles"],
    priceFrom: 4500,
    featured: false,
    sortOrder: 4,
  },
  {
    slug: "automatizacion",
    name: "Automatización",
    eyebrow: "Menos tareas, más avances",
    description: "Flujos inteligentes que conectan herramientas y eliminan trabajo repetitivo.",
    icon: "workflow",
    features: ["Diagnóstico de procesos", "Flujos a medida", "Integraciones API", "Monitoreo"],
    priceFrom: 8000,
    featured: false,
    sortOrder: 5,
  },
  {
    slug: "soporte-tecnico",
    name: "Mantenimiento y soporte",
    eyebrow: "Tu producto siempre al día",
    description: "Mantenimiento, mejoras y soporte técnico para que nunca dejes de avanzar.",
    icon: "shield",
    features: ["Actualizaciones", "Monitoreo", "Respaldos", "Soporte prioritario"],
    priceFrom: 1500,
    featured: false,
    sortOrder: 6,
  },
];

const planSeed = [
  {
    slug: "lanzamiento",
    name: "Lanzamiento",
    description: "Para presentar tu negocio con una base digital sólida y profesional.",
    price: 9900,
    priceSuffix: "desde",
    features: ["Sitio web de hasta 5 secciones", "Diseño responsive", "Formulario de contacto", "SEO básico", "Soporte inicial de 1 mes"],
    highlighted: false,
    sortOrder: 1,
  },
  {
    slug: "crecimiento",
    name: "Crecimiento",
    description: "Para marcas que necesitan una experiencia digital más completa.",
    price: 24900,
    priceSuffix: "desde",
    features: ["Sitio web o sistema a medida", "Panel de administración", "Integración de APIs", "SEO técnico", "Soporte inicial de 1 mes"],
    highlighted: true,
    sortOrder: 2,
  },
  {
    slug: "a-medida",
    name: "A medida",
    description: "Para productos con alcance, procesos y retos únicos.",
    price: 0,
    priceSuffix: "cotización",
    features: ["Alcance y arquitectura a la medida", "Diseño y desarrollo end-to-end", "Automatización e integraciones", "Soporte inicial de 1 mes"],
    highlighted: false,
    sortOrder: 3,
  },
  {
    slug: "soporte-administracion",
    name: "Soporte y Administración",
    description: "Para mantener tu sitio o sistema seguro, actualizado y administrado cada mes.",
    price: 1500,
    priceSuffix: "mensual · desde",
    features: [
      "Monitoreo y mantenimiento preventivo",
      "Actualizaciones técnicas y de seguridad",
      "Respaldos periódicos de información",
      "Administración de contenido y ajustes",
      "Soporte técnico prioritario",
    ],
    highlighted: false,
    sortOrder: 4,
  },
];

const projectSeed = [
  {
    slug: "fitnesspro",
    title: "FITNESSPRO",
    category: "Producto digital · Fitness",
    summary: "Una experiencia de entrenamiento que se siente tan potente como la marca.",
    description: "Plataforma digital para organizar rutinas, seguimiento y progreso. FITNESSPRO explora una interfaz oscura, clara y llena de energía, pensada para computadoras y teléfonos.",
    imageUrl: "/images/fitnesspro.jpg",
    tags: ["React", "UI/UX", "Mobile first", "PWA"],
    featured: true,
    sortOrder: 1,
  },
  {
    slug: "web-experience",
    title: "WEB EXPERIENCE",
    category: "Diseño y desarrollo web",
    summary: "Un sistema editorial para marcas que quieren una presencia digital premium.",
    description: "Sitio corporativo con sistema de componentes, navegación fluida y contenido administrable, diseñado para una presencia digital premium.",
    imageUrl: "/images/web-project.jpg",
    tags: ["Next.js", "Diseño web", "CMS"],
    featured: false,
    sortOrder: 2,
  },
  {
    slug: "mobile-product",
    title: "MOBILE PRODUCT",
    category: "Aplicación móvil",
    summary: "Interfaz móvil minimalista para interactuar con servicios desde cualquier lugar.",
    description: "Experiencia móvil con enfoque en velocidad, accesibilidad y navegación simple, disponible en cualquier pantalla.",
    imageUrl: "/images/mobile-project.jpg",
    tags: ["PWA", "UI/UX", "Multiplataforma"],
    featured: false,
    sortOrder: 3,
  },
  {
    slug: "eventos-digitales",
    title: "EVENTOS DIGITALES",
    category: "Invitaciones digitales",
    summary: "Un momento especial, presentado con la elegancia que merece.",
    description: "Invitación digital para eventos con diseño elegante, animaciones sutiles y una experiencia lista para compartir.",
    imageUrl: "/images/events-project.jpg",
    tags: ["Diseño digital", "Animación", "Eventos"],
    featured: false,
    sortOrder: 4,
  },
];

const postSeed = [
  {
    slug: "diseno-que-convierte",
    title: "Diseño que convierte: menos ruido, más intención",
    excerpt: "Una web profesional no solo se ve bien: orienta, responde y facilita el siguiente paso.",
    content: "El diseño digital empieza por una pregunta simple: ¿qué necesita saber o hacer la persona que llega?\n\nEn QUETZDRAK trabajamos jerarquía, velocidad y claridad como partes de una misma decisión. Un buen sitio no llena cada espacio; construye un camino.",
    imageUrl: "/images/web-project.jpg",
    category: "Estrategia digital",
    published: true,
  },
  {
    slug: "automatizacion-sin-friccion",
    title: "Automatización sin fricción",
    excerpt: "La tecnología más útil es la que devuelve tiempo sin agregar complejidad.",
    content: "Automatizar no es copiar un proceso existente. Es entender dónde se pierden tiempo y información, y rediseñar ese flujo.\n\nAntes de conectar herramientas, documentamos entradas, salidas, responsables y casos especiales. Así la automatización se convierte en una ventaja real.",
    imageUrl: "/images/studio-abstract.jpg",
    category: "Procesos",
    published: true,
  },
  {
    slug: "pwa-experiencia",
    title: "PWA: la web que también se instala",
    excerpt: "Una experiencia instalable acerca la rapidez de una app a la flexibilidad de la web.",
    content: "Una Progressive Web App puede instalarse, trabajar con una conexión irregular y ofrecer acceso rápido desde la pantalla de inicio.\n\nQUETZDRAK incorpora manifest, service worker y metadatos para que la experiencia sea instalable en teléfonos y computadoras.",
    imageUrl: "/images/mobile-project.jpg",
    category: "Tecnología",
    published: true,
  },
];

const mediaSeed = [
  { title: "Marca QUETZDRAK", url: "/images/brand-mark.png", alt: "Dragón tecnológico formando una Q" },
  { title: "FITNESSPRO", url: "/images/fitnesspro.jpg", alt: "Aplicación fitness en formato oscuro" },
  { title: "Web experience", url: "/images/web-project.jpg", alt: "Mockup de sitio web" },
  { title: "Mobile product", url: "/images/mobile-project.jpg", alt: "Aplicación móvil" },
  { title: "Eventos digitales", url: "/images/events-project.jpg", alt: "Invitación digital" },
  { title: "Universo QUETZDRAK", url: "/images/studio-abstract.jpg", alt: "Composición tecnológica abstracta" },
];

function isEmpty(rows: unknown[]) {
  return rows.length === 0;
}

export async function seedDatabase() {
  if (isEmpty(await db.select({ id: services.id }).from(services).limit(1))) await db.insert(services).values(serviceSeed);
  if (isEmpty(await db.select({ id: plans.id }).from(plans).limit(1))) await db.insert(plans).values(planSeed);
  if (isEmpty(await db.select({ id: projects.id }).from(projects).limit(1))) await db.insert(projects).values(projectSeed);
  if (isEmpty(await db.select({ id: posts.id }).from(posts).limit(1))) await db.insert(posts).values(postSeed);
  if (isEmpty(await db.select({ id: media.id }).from(media).limit(1))) await db.insert(media).values(mediaSeed);

  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (email && password) {
    const existing = await db.select({ id: users.id }).from(users).where(eq(users.email, email)).limit(1);
    if (existing.length === 0) {
      await db.insert(users).values({
        name: "Administración QUETZDRAK",
        email,
        passwordHash: hashPassword(password),
        role: "admin",
      });
    }
  }
}

if (process.argv[1]?.endsWith("seed.ts")) {
  seedDatabase()
    .then(() => {
      console.log("QUETZDRAK content seeded.");
      process.exit(0);
    })
    .catch((error) => {
      console.error(error);
      process.exit(1);
    });
}
