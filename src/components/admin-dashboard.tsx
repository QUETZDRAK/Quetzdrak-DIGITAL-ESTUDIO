"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import {
  ExternalLink,
  FolderKanban,
  Image as ImageIcon,
  Layers3,
  Loader2,
  LogOut,
  Mail,
  MessageSquare,
  Package,
  Pencil,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { Brand } from "@/components/brand";

type Row = Record<string, any>;
type Field = {
  name: string;
  label: string;
  type?: "text" | "textarea" | "number" | "checkbox" | "select" | "array";
  options?: string[];
  required?: boolean;
  defaultValue?: unknown;
};
type Editing = { resource: string; row: Row | null } | null;

const resources = ["projects", "services", "plans", "posts", "quotes", "messages", "media"] as const;
const labels: Record<string, string> = { projects: "Proyectos", services: "Servicios", plans: "Planes", posts: "Novedades", quotes: "Cotizaciones", messages: "Mensajes", media: "Medios" };
const icons: Record<string, typeof FolderKanban> = { projects: FolderKanban, services: Layers3, plans: Package, posts: Mail, quotes: MessageSquare, messages: Mail, media: ImageIcon };
const contentResources = ["projects", "services", "plans", "posts", "media"];

const columns: Record<string, { key: string; label: string }[]> = {
  projects: [{ key: "title", label: "Proyecto" }, { key: "category", label: "Categoría" }, { key: "featured", label: "Destacado" }],
  services: [{ key: "name", label: "Servicio" }, { key: "priceFrom", label: "Desde" }, { key: "active", label: "Activo" }],
  plans: [{ key: "name", label: "Plan" }, { key: "price", label: "Precio" }, { key: "highlighted", label: "Destacado" }],
  posts: [{ key: "title", label: "Novedad" }, { key: "category", label: "Categoría" }, { key: "published", label: "Publicada" }],
  quotes: [{ key: "name", label: "Cliente" }, { key: "service", label: "Servicio" }, { key: "status", label: "Estado" }, { key: "createdAt", label: "Recibida" }],
  messages: [{ key: "name", label: "Remitente" }, { key: "email", label: "Correo" }, { key: "read", label: "Leído" }, { key: "createdAt", label: "Recibido" }],
  media: [{ key: "title", label: "Recurso" }, { key: "url", label: "Imagen" }, { key: "alt", label: "Texto alternativo" }],
};

const formFields: Record<string, Field[]> = {
  projects: [
    { name: "slug", label: "Slug", required: true }, { name: "title", label: "Título", required: true },
    { name: "category", label: "Categoría", required: true }, { name: "summary", label: "Resumen", type: "textarea", required: true },
    { name: "description", label: "Descripción", type: "textarea", required: true }, { name: "imageUrl", label: "URL de imagen", required: true },
    { name: "tags", label: "Etiquetas (separadas por comas)", type: "array", required: true }, { name: "liveUrl", label: "URL pública (opcional)" },
    { name: "featured", label: "Proyecto destacado", type: "checkbox" },
    { name: "sortOrder", label: "Orden", type: "number", defaultValue: 0 },
  ],
  services: [
    { name: "slug", label: "Slug", required: true }, { name: "name", label: "Nombre", required: true }, { name: "eyebrow", label: "Frase de apoyo", required: true },
    { name: "description", label: "Descripción", type: "textarea", required: true }, { name: "icon", label: "Icono (globe, layers, smartphone, sparkles, workflow, shield)", required: true, defaultValue: "sparkles" },
    { name: "features", label: "Características (separadas por comas)", type: "array", required: true }, { name: "priceFrom", label: "Precio desde (MXN)", type: "number", defaultValue: 0 },
    { name: "featured", label: "Servicio destacado", type: "checkbox" }, { name: "active", label: "Visible en el sitio", type: "checkbox", defaultValue: true }, { name: "sortOrder", label: "Orden", type: "number", defaultValue: 0 },
  ],
  plans: [
    { name: "slug", label: "Slug", required: true }, { name: "name", label: "Nombre", required: true }, { name: "description", label: "Descripción", type: "textarea", required: true },
    { name: "price", label: "Precio (0 = a medida)", type: "number", defaultValue: 0 }, { name: "priceSuffix", label: "Texto de precio", defaultValue: "desde" },
    { name: "features", label: "Características (separadas por comas)", type: "array", required: true }, { name: "highlighted", label: "Plan destacado", type: "checkbox" },
    { name: "active", label: "Visible en el sitio", type: "checkbox", defaultValue: true }, { name: "sortOrder", label: "Orden", type: "number", defaultValue: 0 },
  ],
  posts: [
    { name: "slug", label: "Slug", required: true }, { name: "title", label: "Título", required: true }, { name: "excerpt", label: "Extracto", type: "textarea", required: true },
    { name: "content", label: "Contenido", type: "textarea", required: true }, { name: "imageUrl", label: "URL de imagen", required: true }, { name: "category", label: "Categoría", defaultValue: "Novedades" },
    { name: "published", label: "Publicada", type: "checkbox", defaultValue: true },
  ],
  media: [{ name: "title", label: "Título", required: true }, { name: "url", label: "URL de imagen", required: true }, { name: "alt", label: "Texto alternativo" }],
  quotes: [{ name: "status", label: "Estado de la solicitud", type: "select", options: ["nueva", "en_revision", "respondida", "cerrada"] }],
  messages: [{ name: "read", label: "Mensaje leído", type: "checkbox" }],
};

function initialValues(resource: string, row: Row | null): Row {
  const values: Row = {};
  formFields[resource].forEach((field) => {
    const value = row?.[field.name];
    if (value === undefined || value === null) values[field.name] = field.defaultValue ?? (field.type === "checkbox" ? false : field.type === "number" ? 0 : "");
    else if (field.type === "array") values[field.name] = Array.isArray(value) ? value.join(", ") : value;
    else values[field.name] = value;
  });
  return values;
}

function formatValue(key: string, value: unknown): ReactNode {
  if (key === "createdAt" && value) return new Date(String(value)).toLocaleString("es-MX", { dateStyle: "medium", timeStyle: "short" });
  if (key === "price" || key === "priceFrom") return typeof value === "number" && value > 0 ? `$${value.toLocaleString("es-MX")}` : "A medida";
  if (typeof value === "boolean") return value ? "Sí" : "No";
  if (key === "status") return <span className={`status-pill status-${String(value)}`}>{String(value).replaceAll("_", " ")}</span>;
  if ((key === "url" || key === "imageUrl") && typeof value === "string") return <img className="admin-thumb" src={value} alt="" />;
  return String(value ?? "—");
}

function ResourceForm({ resource, row, onClose, onSaved }: { resource: string; row: Row | null; onClose: () => void; onSaved: () => void }) {
  const [values, setValues] = useState<Row>(() => initialValues(resource, row));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const fields = formFields[resource] ?? [];

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    const payload: Row = {};
    fields.forEach((field) => {
      const value = values[field.name];
      if (field.type === "checkbox") payload[field.name] = Boolean(value);
      else if (field.type === "number") payload[field.name] = Number(value || 0);
      else if (field.type === "array") payload[field.name] = String(value ?? "").split(",").map((item) => item.trim()).filter(Boolean);
      else payload[field.name] = value ?? "";
    });
    try {
      const response = await fetch(row ? `/api/admin/${resource}/${row.id}` : `/api/admin/${resource}`, {
        method: row ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "No se pudo guardar.");
      onSaved();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Ocurrió un error.");
      setSaving(false);
    }
  }

  return (
    <div className="admin-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="admin-modal" role="dialog" aria-modal="true" aria-labelledby="admin-form-title">
        <div className="admin-modal-header"><div><p className="eyebrow">{labels[resource]}</p><h2 id="admin-form-title">{row ? "Editar registro" : "Nuevo registro"}</h2></div><button type="button" onClick={onClose} aria-label="Cerrar"><X size={20} /></button></div>
        <form onSubmit={submit} className="admin-form">
          <div className="admin-form-grid">{fields.map((field) => <label key={field.name} className={field.type === "textarea" || field.type === "checkbox" ? "full-field" : ""}><span>{field.label}{field.required && " *"}</span>
            {field.type === "textarea" ? <textarea rows={4} required={field.required} value={String(values[field.name] ?? "")} onChange={(event) => setValues({ ...values, [field.name]: event.target.value })} /> :
              field.type === "select" ? <select required={field.required} value={String(values[field.name] ?? "")} onChange={(event) => setValues({ ...values, [field.name]: event.target.value })}>{field.options?.map((option) => <option key={option} value={option}>{option.replaceAll("_", " ")}</option>)}</select> :
                field.type === "checkbox" ? <span className="admin-checkbox"><input type="checkbox" checked={Boolean(values[field.name])} onChange={(event) => setValues({ ...values, [field.name]: event.target.checked })} /><span>{field.label}</span></span> :
                  <input type={field.type === "number" ? "number" : "text"} min={field.type === "number" ? 0 : undefined} required={field.required} value={String(values[field.name] ?? "")} onChange={(event) => setValues({ ...values, [field.name]: event.target.value })} placeholder={field.type === "array" ? "React, UI/UX, PWA" : ""} />}
          </label>)}</div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="admin-modal-actions"><button className="button button-ghost" type="button" onClick={onClose}>Cancelar</button><button className="button button-primary" type="submit" disabled={saving}>{saving && <Loader2 className="spin" size={16} />}{saving ? "Guardando..." : row ? "Guardar cambios" : "Crear registro"}</button></div>
        </form>
      </div>
    </div>
  );
}

export function AdminDashboard({ user }: { user: { name: string; email: string } }) {
  const router = useRouter();
  const [active, setActive] = useState("overview");
  const [rows, setRows] = useState<Record<string, Row[]>>({});
  const [editing, setEditing] = useState<Editing>(null);
  const [notice, setNotice] = useState("");

  async function loadResource(resource: string) {
    try {
      const response = await fetch(`/api/admin/${resource}`, { cache: "no-store" });
      if (!response.ok) return;
      const data = await response.json();
      setRows((current) => ({ ...current, [resource]: data.rows ?? [] }));
    } catch { /* The next request will retry. */ }
  }

  useEffect(() => { resources.forEach((resource) => void loadResource(resource)); }, []);

  async function remove(resource: string, row: Row) {
    if (!window.confirm(`¿Eliminar “${row.title ?? row.name ?? `registro #${row.id}`}”? Esta acción no se puede deshacer.`)) return;
    const response = await fetch(`/api/admin/${resource}/${row.id}`, { method: "DELETE" });
    if (response.ok) { setNotice("Registro eliminado."); await loadResource(resource); router.refresh(); }
    else setNotice("No se pudo eliminar el registro.");
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin");
    router.refresh();
  }

  const currentRows = rows[active] ?? [];
  const recentQuotes = (rows.quotes ?? []).slice(0, 5);

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar"><div className="admin-sidebar-brand"><Brand compact /><span>ADMIN</span></div><nav>{<button className={active === "overview" ? "active" : ""} onClick={() => setActive("overview")}><span>◫</span> Resumen</button>}{resources.map((resource) => { const Icon = icons[resource]; return <button key={resource} className={active === resource ? "active" : ""} onClick={() => setActive(resource)}><Icon size={16} />{labels[resource]}{resource === "quotes" && (rows.quotes?.filter((row) => row.status === "nueva").length ?? 0) > 0 && <span className="nav-count">{rows.quotes.filter((row) => row.status === "nueva").length}</span>}</button>; })}</nav><div className="admin-sidebar-bottom"><Link href="/" target="_blank"><ExternalLink size={15} /> Ver sitio</Link><button onClick={logout}><LogOut size={15} /> Cerrar sesión</button></div></aside>
      <main className="admin-main"><header className="admin-topbar"><div><p className="eyebrow">QUETZDRAK / CONTROL</p><h1>{active === "overview" ? "Buen día, equipo." : labels[active]}</h1></div><div className="admin-user"><span>{user.name.charAt(0)}</span><div><strong>{user.name}</strong><small>{user.email}</small></div></div></header>
        {notice && <div className="admin-notice" role="status">{notice}<button onClick={() => setNotice("")}><X size={14} /></button></div>}
        {active === "overview" ? <div className="admin-overview"><div className="admin-stats">{[
          ["Cotizaciones", rows.quotes?.length ?? 0, "Solicitudes recibidas", MessageSquare], ["Proyectos", rows.projects?.length ?? 0, "En el portafolio", FolderKanban], ["Novedades", rows.posts?.length ?? 0, "Publicaciones", Mail], ["Mensajes", rows.messages?.filter((row) => !row.read).length ?? 0, "Sin leer", Mail],
        ].map(([label, value, copy, Icon]) => { const StatIcon = Icon as typeof MessageSquare; return <div className="admin-stat" key={label as string}><div><StatIcon size={20} /><span>{label as string}</span></div><strong>{value as number}</strong><p>{copy as string}</p></div>; })}</div><div className="admin-overview-grid"><section className="admin-panel"><div className="admin-panel-heading"><div><p className="eyebrow">BANDEJA DE ENTRADA</p><h2>Cotizaciones recientes</h2></div><button onClick={() => setActive("quotes")}>Ver todas</button></div>{recentQuotes.length ? <div className="recent-list">{recentQuotes.map((quote) => <button key={quote.id} onClick={() => setActive("quotes")}><span className="recent-avatar">{quote.name?.charAt(0) ?? "?"}</span><div><strong>{quote.name}</strong><small>{quote.service} · {quote.email}</small></div><span className={`status-pill status-${quote.status}`}>{quote.status.replaceAll("_", " ")}</span></button>)}</div> : <p className="admin-empty">Aún no hay solicitudes. Los nuevos formularios aparecerán aquí.</p>}</section><section className="admin-panel admin-quick-panel"><p className="eyebrow">ACCESOS RÁPIDOS</p><h2>Gestiona el estudio</h2><p>Actualiza el portafolio, los servicios y las novedades desde un solo lugar.</p><div>{contentResources.map((resource) => { const Icon = icons[resource]; return <button key={resource} onClick={() => setActive(resource)}><Icon size={17} />{labels[resource]}<Plus size={15} /></button>; })}</div></section></div></div> : <section className="admin-resource"><div className="admin-resource-heading"><div><p className="eyebrow">GESTIÓN DE CONTENIDO</p><h2>{labels[active]}</h2><p>{currentRows.length} registro{currentRows.length === 1 ? "" : "s"} cargado{currentRows.length === 1 ? "" : "s"}.</p></div>{contentResources.includes(active) && <button className="button button-primary" onClick={() => setEditing({ resource: active, row: null })}><Plus size={16} /> Nuevo</button>}</div><div className="admin-table-wrap"><table className="admin-table"><thead><tr>{columns[active].map((column) => <th key={column.key}>{column.label}</th>)}<th>Acciones</th></tr></thead><tbody>{currentRows.map((row) => <tr key={row.id}>{columns[active].map((column) => <td key={column.key} data-label={column.label}>{formatValue(column.key, row[column.key])}</td>)}<td><div className="admin-row-actions"><button title="Editar" onClick={() => setEditing({ resource: active, row })}><Pencil size={15} /></button><button title="Eliminar" onClick={() => void remove(active, row)}><Trash2 size={15} /></button></div></td></tr>)}</tbody></table>{currentRows.length === 0 && <p className="admin-empty">No hay registros para mostrar.</p>}</div></section>}
      </main>
      {editing && <ResourceForm key={`${editing.resource}-${editing.row?.id ?? "new"}`} resource={editing.resource} row={editing.row} onClose={() => setEditing(null)} onSaved={() => { const resource = editing.resource; setEditing(null); setNotice("Cambios guardados correctamente."); void loadResource(resource); router.refresh(); }} />}
    </div>
  );
}
