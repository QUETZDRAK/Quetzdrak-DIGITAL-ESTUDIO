"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Loader2, Send } from "lucide-react";

type ServiceOption = { id: number; name: string };
type FormStatus = "idle" | "loading" | "success" | "error";

export function QuoteForm({ services }: { services: ServiceOption[] }) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [error, setError] = useState("");
  const [reference, setReference] = useState<number | null>(null);
  const [selectedService, setSelectedService] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("servicio");
    const plan = params.get("plan");
    if (requested && services.some((service) => service.name === requested)) {
      setSelectedService(requested);
      return;
    }
    if (plan) {
      const suggested =
        plan === "lanzamiento"
          ? "Páginas web"
          : plan === "soporte-administracion"
            ? "Mantenimiento y soporte"
            : "Sistemas y software";
      if (services.some((service) => service.name === suggested)) setSelectedService(suggested);
    }
  }, [services]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setError("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "No pudimos enviar la solicitud.");
      setReference(result.id);
      setStatus("success");
      form.reset();
      setSelectedService("");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Ocurrió un error.");
      setStatus("error");
    }
  }

  if (status === "success" && reference) {
    return (
      <div className="form-success" role="status">
        <CheckCircle2 size={32} />
        <p className="eyebrow">Solicitud recibida</p>
        <h3>Tu idea ya está en nuestro radar.</h3>
        <p>Guardamos tu cotización con el folio <strong>QD-{String(reference).padStart(4, "0")}</strong>. Te contactaremos por el correo indicado.</p>
        <button className="text-button" type="button" onClick={() => setStatus("idle")}>Enviar otra solicitud <ArrowRight size={16} /></button>
      </div>
    );
  }

  return (
    <form className="quote-form" onSubmit={submit}>
      <div className="form-grid">
        <label>Nombre<span>*</span><input name="name" type="text" placeholder="¿Cómo te llamas?" required minLength={2} maxLength={100} /></label>
        <label>Correo electrónico<span>*</span><input name="email" type="email" placeholder="tu@empresa.com" required /></label>
        <label>WhatsApp / teléfono<input name="phone" type="tel" placeholder="+52 000 000 0000" maxLength={40} /></label>
        <label>Empresa <small>(opcional)</small><input name="company" type="text" placeholder="Nombre de tu proyecto" maxLength={120} /></label>
        <label>Servicio de interés<span>*</span>
          <select name="service" required value={selectedService} onChange={(event) => setSelectedService(event.target.value)}>
            <option value="" disabled>Selecciona una opción</option>
            {services.map((service) => <option key={service.id} value={service.name}>{service.name}</option>)}
          </select>
        </label>
        <label>Presupuesto estimado
          <select name="budget" defaultValue="">
            <option value="">Aún lo estoy definiendo</option>
            <option>Menos de $10,000 MXN</option>
            <option>$10,000 – $25,000 MXN</option>
            <option>$25,000 – $50,000 MXN</option>
            <option>Más de $50,000 MXN</option>
          </select>
        </label>
      </div>
      <label>Cuéntanos tu idea<span>*</span><textarea name="message" placeholder="¿Qué quieres construir, mejorar o automatizar?" required minLength={10} maxLength={3000} rows={5} /></label>
      {status === "error" && <p className="form-error" role="alert">{error}</p>}
      <div className="form-footer">
        <p>Al enviar aceptas que usemos estos datos para responder tu solicitud.</p>
        <button className="button button-primary" type="submit" disabled={status === "loading"}>
          {status === "loading" ? <Loader2 className="spin" size={18} /> : <Send size={17} />}
          {status === "loading" ? "Enviando..." : "Solicitar cotización"}
        </button>
      </div>
    </form>
  );
}

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setError("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "No pudimos enviar el mensaje.");
      setStatus("success");
      form.reset();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Ocurrió un error.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return <div className="form-success compact" role="status"><CheckCircle2 size={28} /><h3>Mensaje recibido.</h3><p>Gracias por escribirnos. Revisaremos tu mensaje y responderemos por correo.</p><button className="text-button" type="button" onClick={() => setStatus("idle")}>Enviar otro mensaje</button></div>;
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-grid">
        <label>Nombre<input name="name" required minLength={2} maxLength={100} placeholder="Tu nombre" /></label>
        <label>Correo<input name="email" type="email" required placeholder="tu@correo.com" /></label>
      </div>
      <label>Mensaje<textarea name="message" required minLength={10} maxLength={3000} rows={4} placeholder="¿En qué podemos ayudarte?" /></label>
      {status === "error" && <p className="form-error" role="alert">{error}</p>}
      <button className="button button-primary" type="submit" disabled={status === "loading"}>{status === "loading" ? <Loader2 className="spin" size={17} /> : <Send size={17} />}{status === "loading" ? "Enviando..." : "Enviar mensaje"}</button>
    </form>
  );
}

const faqs = [
  ["¿Desde dónde empiezan un proyecto?", "Con una conversación sobre tu objetivo, público, alcance y tiempos. Después te enviamos una propuesta clara con entregables, tiempos y siguiente paso."],
  ["¿El precio de los planes es el costo final?", "Los importes son precios de referencia en MXN. La cotización final depende del alcance, integraciones y necesidades específicas de tu proyecto."],
  ["¿Pueden trabajar sobre una web o sistema que ya existe?", "Sí. Podemos hacer una revisión técnica, proponer mejoras o continuar con el desarrollo sin reiniciar lo que ya funciona."],
  ["¿Las invitaciones digitales incluyen animaciones?", "Sí, podemos crear una experiencia con animaciones sutiles, música opcional, mapa y confirmación de asistencia según el evento."],
  ["¿Ofrecen soporte después del lanzamiento?", "Sí. Nuestros paquetes de desarrollo incluyen soporte inicial de 1 mes. Después puedes contratar nuestro paquete mensual de Soporte y Administración con actualizaciones, monitoreo, respaldos y gestión de contenido."],
  ["¿Trabajan con empresas de cualquier tamaño?", "Trabajamos con proyectos que necesitan una solución digital bien resuelta. El tamaño no define la calidad; la claridad del alcance sí."],
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="faq-list">
      {faqs.map(([question, answer], index) => (
        <div className={`faq-item ${open === index ? "is-open" : ""}`} key={question}>
          <button type="button" onClick={() => setOpen(open === index ? null : index)} aria-expanded={open === index}>
            <span>{String(index + 1).padStart(2, "0")}</span><strong>{question}</strong><span className="faq-plus">{open === index ? "−" : "+"}</span>
          </button>
          {open === index && <p>{answer}</p>}
        </div>
      ))}
    </div>
  );
}
