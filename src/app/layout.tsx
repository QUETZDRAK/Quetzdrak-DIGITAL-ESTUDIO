import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/inter";
import "./globals.css";
import "./admin.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "QUETZDRAK — Desarrollamos tus ideas.", template: "%s | QUETZDRAK" },
  description: "Technology & Digital Creative Studio. Webs, sistemas, aplicaciones móviles, invitaciones digitales y automatización. Desarrollamos tus ideas.",
  keywords: ["desarrollo web", "software a medida", "aplicaciones móviles", "invitaciones digitales", "QUETZDRAK"],
  manifest: "/manifest.webmanifest",
  icons: { icon: "/images/brand-mark.png", apple: "/images/brand-mark.png" },
  openGraph: {
    title: "QUETZDRAK — Desarrollamos tus ideas.",
    description: "Technology & Digital Creative Studio. Diseñamos y desarrollamos experiencias digitales premium.",
    url: siteUrl,
    siteName: "QUETZDRAK",
    locale: "es_MX",
    type: "website",
    images: [{ url: "/images/brand-mark.png", width: 1024, height: 1024, alt: "QUETZDRAK" }],
  },
  twitter: { card: "summary_large_image", title: "QUETZDRAK", description: "Desarrollamos tus ideas.", images: ["/images/brand-mark.png"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#07070a", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="es"><body>{children}</body></html>;
}
