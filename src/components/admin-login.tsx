"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowLeft, Loader2, LockKeyhole } from "lucide-react";
import { Brand } from "@/components/brand";

export function AdminLogin() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    try {
      const response = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "No pudimos iniciar sesión.");
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Ocurrió un error.");
      setLoading(false);
    }
  }

  return (
    <main className="admin-login-page"><div className="admin-login-glow" /><div className="admin-login-card"><Link href="/" className="text-link admin-back"><ArrowLeft size={15} /> Volver al sitio</Link><Brand /><div className="admin-login-icon"><LockKeyhole size={22} /></div><p className="eyebrow">Acceso privado</p><h1>Panel del estudio</h1><p>Ingresa con tu cuenta administradora para gestionar el contenido de QUETZDRAK.</p><form onSubmit={submit}><label>Correo electrónico<input name="email" type="email" autoComplete="username" required placeholder="admin@tu-dominio.com" /></label><label>Contraseña<input name="password" type="password" autoComplete="current-password" required minLength={8} placeholder="••••••••" /></label>{error && <p className="form-error" role="alert">{error}</p>}<button className="button button-primary" type="submit" disabled={loading}>{loading ? <Loader2 className="spin" size={17} /> : <LockKeyhole size={17} />}{loading ? "Verificando..." : "Entrar al panel"}</button></form><small className="admin-login-note">Sesión segura · acceso limitado a administradores</small></div></main>
  );
}
