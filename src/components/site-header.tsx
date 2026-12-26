"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Brand } from "@/components/brand";

const links = [
  ["Inicio", "#inicio"],
  ["Servicios", "#servicios"],
  ["Portafolio", "#portafolio"],
  ["Estudio", "#estudio"],
  ["Proceso", "#proceso"],
  ["Planes", "#planes"],
  ["Blog", "#novedades"],
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container header-inner">
        <Link href="/#inicio" className="brand-link" aria-label="QUETZDRAK, inicio" onClick={() => setOpen(false)}>
          <Brand />
        </Link>
        <nav className="desktop-nav" aria-label="Navegación principal">
          {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <div className="header-actions">
          <Link href="/#cotizacion" className="button button-small button-primary desktop-cta">
            Cotizar proyecto <ArrowUpRight size={16} />
          </Link>
          <button className="menu-toggle" type="button" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="mobile-nav">
          <nav className="container" aria-label="Navegación móvil">
            {links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
            <Link href="/#cotizacion" className="button button-primary" onClick={() => setOpen(false)}>Cotizar proyecto <ArrowUpRight size={17} /></Link>
          </nav>
        </div>
      )}
    </header>
  );
}
