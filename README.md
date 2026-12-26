# QUETZDRAK — Technology & Digital Creative Studio

Plataforma fullstack para **QUETZDRAK**, con eslogan **«Desarrollamos tus ideas»**. La interfaz está en español y utiliza una identidad visual de negro profundo, plateado y morado eléctrico.

## Stack incluido

- Next.js 16 / React 19 / TypeScript (App Router).
- API REST mediante Route Handlers, con validación `zod`.
- PostgreSQL y Drizzle ORM.
- Autenticación por sesiones con tokens aleatorios, hash SHA-256 en la base de datos y cookies `httpOnly`.
- Contraseñas con `scrypt` y `timingSafeEqual`.
- PWA con manifest, iconos y service worker.
- Tailwind CSS y estilos propios para la identidad visual.

> Esta entrega usa el stack Next.js del entorno. La API REST está implementada en Route Handlers; no se incluye una segunda API Laravel ni se simula su integración.

## Instalación local

```bash
npm install
cp .env.example .env
# Edita .env con tus valores
npx drizzle-kit push
set -a; source .env; set +a
npx tsx src/db/seed.ts
npm run dev
```

Abre `http://localhost:3000`.

### Cuenta administradora local

El seed crea el administrador solamente cuando `ADMIN_EMAIL` y `ADMIN_PASSWORD` están configurados. En el preview local se usó:

- Correo: `admin@example.com`
- Contraseña: `Quetzdrak2026!`

**Cambia estos valores antes de publicar.** El panel está en `/admin` y no se indexa en robots.

## Variables de entorno

| Variable | Descripción |
| --- | --- |
| `DATABASE_URL` | Conexión PostgreSQL. |
| `ADMIN_EMAIL` | Correo del administrador inicial. |
| `ADMIN_PASSWORD` | Contraseña del administrador inicial. |
| `NEXT_PUBLIC_SITE_URL` | URL pública para metadata, sitemap y robots. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Número internacional solo con dígitos, por ejemplo `5215551234567`. Si está vacío, el botón abre el selector de contacto de WhatsApp. |
| `COOKIE_SECURE` | `true` en HTTPS/producción; `false` solo para desarrollo local. |

No guardes secrets en componentes cliente ni en el repositorio de producción.

## Funcionalidad

### Sitio público

- Inicio, servicios animadas, portafolio filtrable y FITNESSPRO como proyecto destacado.
- Sobre el estudio, tecnologías, proceso, planes de referencia y preguntas frecuentes.
- Formulario de cotización con folio real devuelto por PostgreSQL.
- Formulario de contacto, mensajes guardados para seguimiento y botón de WhatsApp.
- Novedades y páginas de detalle para proyectos y artículos.
- Diseño responsive, animaciones con respeto por `prefers-reduced-motion`, SEO, Open Graph, sitemap y robots.

El contenido inicial (proyectos, servicios, planes y novedades) es contenido de arranque cargado por el seed. **Todo se puede agregar, editar o eliminar desde el panel privado `/admin`** después de iniciar sesión: ahí se cargan los proyectos reales del estudio. No se incluyen clientes, testimonios ni resultados comerciales inventados. Los precios son referencias en MXN y no cotizaciones cerradas.

### Panel privado `/admin`

- Resumen con conteos y cotizaciones recientes.
- **Alta, edición y eliminación de proyectos del portafolio** (incluye destacar un proyecto como FITNESSPRO).
- Alta, edición y eliminación de servicios, planes y precios.
- Publicación y edición de novedades del blog.
- Gestión de imágenes y contenido mediante URLs.
- Gestión de estados de cotizaciones (`nueva`, `en_revision`, `respondida`, `cerrada`).
- Consulta de mensajes de clientes, marca de leídos y eliminación.
- Cierre de sesión.

Los formularios del panel usan la misma API REST y validan los datos en el servidor. Las imágenes se administran mediante URL; no se simula una subida de archivos que no esté conectada.

## API REST

Públicas:

- `GET /api/services`
- `GET /api/projects`
- `GET /api/plans`
- `GET /api/posts`
- `POST /api/quotes`
- `POST /api/contact`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `GET /api/health`

Privadas (requieren sesión de administrador):

- `GET|POST /api/admin/:resource`
- `PATCH|DELETE /api/admin/:resource/:id`

Recursos: `projects`, `services`, `plans`, `posts`, `quotes`, `messages`, `media`.

## PWA

El manifest está en `/manifest.webmanifest` y el service worker en `/sw.js`. El sitio se puede instalar desde el navegador cuando el navegador expose el evento `beforeinstallprompt`; también aparece un botón de instalación cuando está disponible. El service worker no cachea `/api/` ni `/admin`.

## Despliegue

### Next.js en Vercel o Render

1. Publica el repositorio en Vercel o como servicio web en Render.
2. Configura `DATABASE_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `NEXT_PUBLIC_SITE_URL` y `COOKIE_SECURE=true`.
3. Ejecuta `npx drizzle-kit push` y el seed una vez en el entorno de base de datos.
4. Build: `npm run build`. Start: `npm start`.

Vercel detecta automáticamente Next.js. Render puede usar un servicio web con el comando `npm install && npm run build && npm start` y una base de datos PostgreSQL administrada.

Para una arquitectura frontend en Vercel y backend independiente en Render, el frontend debe consumir la API del backend mediante una URL pública configurada y las consultas server-side deben compartir la misma base de datos o migrarse a esa API. No configures una rewrite que apunte a una API inexistente.

### Seguridad y operación

- Usa HTTPS y `COOKIE_SECURE=true` en producción.
- Rota las credenciales y limita el acceso al panel.
- Aplica respaldos de PostgreSQL y revisa los logs de la aplicación.
- Mantén actualizadas las dependencias y las reglas de CORS si separas dominios.
- No exposures `DATABASE_URL`, `ADMIN_PASSWORD` ni secretos con prefijo no público.

## Comprobaciones

```bash
npx next typegen
npm exec tsc -- --noEmit --pretty false
npm run build
```
