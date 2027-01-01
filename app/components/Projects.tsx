"use client";

import { useState, type CSSProperties, type PointerEvent } from "react";
import { MopilaArt, MotoArt } from "./PhoneArt";

const PROJECTS = [
  {
    title: "MopilaGest", category: "Application mobile", tag: "Gestion de transport", art: <MopilaArt />, color: "mint",
    stack: ["React Native", "TypeScript", "SQLite", "MySQL"],
    summary: "Une solution de gestion de flotte pour suivre les versements journaliers, les dépenses, les reliquats et le calcul des salaires des chauffeurs.",
    impact: "Des opérations mieux suivies et moins de calculs manuels.",
  },
  {
    title: "MotoHuber", category: "Mobilité numérique", tag: "Réservation & géolocalisation", art: <MotoArt />, color: "coral",
    stack: ["React Native", "PHP", "SQL Server", "Supabase"],
    summary: "Une plateforme de réservation et de suivi en temps réel dédiée aux motos-taxis et aux tricycles, avec une version Android autonome.",
    impact: "Une mise en relation plus simple entre clients et conducteurs.",
  },
];

/* Le téléphone s'oriente vers le curseur. */
const tilt = (e: PointerEvent<HTMLElement>) => {
  if (e.pointerType !== "mouse") return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 22}deg`);
  e.currentTarget.style.setProperty("--rx", `${(0.5 - (e.clientY - r.top) / r.height) * 14}deg`);
};
const reset = (e: PointerEvent<HTMLElement>) => {
  e.currentTarget.style.removeProperty("--rx");
  e.currentTarget.style.removeProperty("--ry");
};

export default function Projects() {
  const [query, setQuery] = useState("");
  const value = query.trim().toLowerCase();
  const shown = PROJECTS.filter((p) =>
    [p.title, p.tag, p.category, p.summary, ...p.stack].join(" ").toLowerCase().includes(value)
  );

  return (
    <>
      <div className="section-head">
        <h2 className="rise">Projets</h2>
        <input className="search" type="search" placeholder="Rechercher" aria-label="Rechercher un projet" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      <div className="panels">
        {shown.map((p, i) => (
          <article key={p.title} className={`panel ${p.color}`} style={{ "--n": i } as CSSProperties} onPointerMove={tilt} onPointerLeave={reset}>
            <div className="panel-text">
              <p>{p.category} · {p.tag}</p>
              <h3>{p.title}</h3>
              <p className="lead">{p.summary}</p>
              <p><strong>{p.impact}</strong></p>
              <ul className="tags">{p.stack.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
            <div className="panel-art">{p.art}</div>
          </article>
        ))}
        {!shown.length && <p role="status">Aucun projet trouvé.</p>}
      </div>
    </>
  );
}
