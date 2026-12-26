"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export type ProjectCardData = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  imageUrl: string;
  tags: string[];
};

export function ProjectExplorer({ projects }: { projects: ProjectCardData[] }) {
  const [filter, setFilter] = useState("Todos");
  const categories = ["Todos", ...Array.from(new Set(projects.map((project) => project.category)))];
  const visible = filter === "Todos" ? projects : projects.filter((project) => project.category === filter);

  return (
    <div className="project-explorer">
      <div className="filter-row" aria-label="Filtrar proyectos">
        {categories.map((category) => <button type="button" key={category} className={filter === category ? "active" : ""} onClick={() => setFilter(category)}>{category}</button>)}
      </div>
      <div className="project-grid">
        {visible.map((project) => (
          <Link href={`/proyectos/${project.slug}`} className="project-card" key={project.slug}>
            <div className="project-image"><Image src={project.imageUrl} alt={`${project.title} — ${project.category}`} fill sizes="(max-width: 800px) 100vw, 50vw" /></div>
            <div className="project-card-copy"><p className="eyebrow">{project.category}</p><div className="project-title-row"><h3>{project.title}</h3><ArrowUpRight size={21} /></div><p>{project.summary}</p><div className="tag-row">{project.tags.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}</div></div>
          </Link>
        ))}
      </div>
      {visible.length === 0 && <p className="empty-state">No hay proyectos en esta categoría todavía.</p>}
    </div>
  );
}
