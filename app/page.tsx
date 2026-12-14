"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";

type Theme = "dark" | "light";

interface Project {
  id: string;
  title: string;
  category: "Web & Mobile";
  tag: string;
  stack: string[];
  summary: string;
  impact: string;
}

const PROJECTS: Project[] = [
  {
    id: "mopilagest",
    title: "MopilaGest",
    category: "Web & Mobile",
    tag: "Gestion Transport",
    stack: ["React Native", "TypeScript", "SQLite", "MySQL"],
    summary:
      "Application multiplateforme pour propriétaires de flottes de transport urbain : suivi des versements journaliers, dépenses, reliquats et calcul automatisé des salaires chauffeurs.",
    impact: "Zéro calcul manuel et meilleure traçabilité quotidienne.",
  },
  {
    id: "motohuber",
    title: "MotoHuber",
    category: "Web & Mobile",
    tag: "Mobilité Temps Réel",
    stack: ["React Native", "PHP", "SQL Server", "Supabase"],
    summary:
      "Plateforme de réservation et de géolocalisation en temps réel pour motos-taxis et tricycles, avec compilation d'un APK Android autonome.",
    impact: "Mise en relation rapide et suivi actif sur mobile.",
  },
];

const SKILLS = [
  {
    domain: "Web & Mobile",
    items: ["Next.js", "React Native", "TypeScript", "PHP", "HTML / CSS"],
  },
  {
    domain: "Bases de données & Backend",
    items: ["MySQL", "PostgreSQL", "SQL Server", "SQLite", "Supabase"],
  },
  {
    domain: "Systèmes, Réseau & Outils",
    items: ["Python", "Windows PE / DISM", "VLAN & Routage", "Git / CLI"],
  },
];

const NAV = [
  { id: "hero", label: "Accueil" },
  { id: "projets", label: "Projets" },
  { id: "competences", label: "Compétences" },
  { id: "contact", label: "Contact" },
];

const EMAIL = "ermeilauldyb@gmail.com";

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,800&family=Instrument+Sans:wght@400;500;600&display=swap');

:root {
  scroll-behavior:smooth;
}

.pf {
  font-family:'Instrument Sans',system-ui,sans-serif;
  font-size:14px;
  background:var(--bg);
  color:var(--fg);
  min-height:100vh;
  transition:background .35s,color .35s;
}

.pf[data-theme=dark] {
  --bg:#000;
  --fg:#fff;
  --mute:#a29db6;
  --line:rgba(255,255,255,.14);
  --panel:#0e0816;
  --v:#b026ff;
  --vt:#d6a0ff;
  --glow:rgba(176,38,255,.5);
}

.pf[data-theme=light] {
  --bg:#fff;
  --fg:#000;
  --mute:#5a5470;
  --line:rgba(0,0,0,.14);
  --panel:#f5eeff;
  --v:#8a00ff;
  --vt:#7000d6;
  --glow:rgba(138,0,255,.26);
}

.pf-d {
  font-family:'Bricolage Grotesque',system-ui,sans-serif;
  letter-spacing:-.035em;
}

.pf-mute { color:var(--mute); }
.pf-vt { color:var(--vt); }
.pf-line { border-color:var(--line); }

.pf :focus-visible {
  outline:2px solid var(--v);
  outline-offset:3px;
}

.pf-hero {
  position:relative;
  overflow:hidden;
  width:100vw;
  margin-inline:calc(50% - 50vw);
  padding-inline:max(1.5rem,calc((100vw - 72rem)/2 + 1.5rem));
}

.pf-hero::before {
  content:"";
  position:absolute;
  inset:0;
  pointer-events:none;
  background:radial-gradient(
    640px circle at var(--mx,72%) var(--my,22%),
    var(--glow),
    transparent 65%
  );
  transition:opacity .4s;
}

.pf-hero > * { position:relative; }

.pf-btn {
  background:var(--v);
  color:#fff;
  box-shadow:0 0 25px -6px var(--glow);
  transition:box-shadow .25s,transform .25s;
}

.pf-btn:hover {
  box-shadow:0 0 40px 0 var(--glow);
  transform:translateY(-2px);
}

.pf-ghost {
  border:1px solid var(--line);
  transition:border-color .25s,color .25s;
}

.pf-ghost:hover {
  border-color:var(--v);
  color:var(--vt);
}

.pf-row {
  display:block;
  width:100%;
  text-align:left;
  border-top:1px solid var(--line);
  transition:background .3s,padding .3s,border-color .3s,transform .2s;
}

.pf-row:hover {
  background:var(--panel);
  padding-left:1rem;
  padding-right:1rem;
}

.pf-row:hover .pf-title { color:var(--vt); }
.pf-title { transition:color .25s; }
.pf-skill-item { transition:background .2s,border-color .2s,transform .2s; }

.pf-in {
  width:100%;
  background:transparent;
  border:0;
  border-bottom:1px solid var(--line);
  padding:.7rem 0;
  color:var(--fg);
  font-size:13px;
  outline:none;
  transition:border-color .25s;
}

.pf-in:focus { border-bottom-color:var(--v); }
.pf-in::placeholder { color:var(--mute); }

.pf-modal {
  background:var(--bg);
  border:1px solid var(--line);
  box-shadow:0 0 80px -20px var(--glow);
}

.pf-dot {
  background:var(--v);
  box-shadow:0 0 12px var(--v);
  animation:pfpulse 2s ease-in-out infinite;
}

@keyframes pfpulse {
  50% { opacity:.35; }
}

@keyframes pfglow {
  from { opacity:.4; }
  to { opacity:.8; }
}

@keyframes pfrise {
  from { opacity:0; transform:translateY(20px); }
  to { opacity:1; transform:none; }
}

.pf-rise {
  animation:pfrise .9s cubic-bezier(.2,.7,.2,1) both;
  animation-delay:var(--d,0ms);
}

@media (max-width:640px) {
  .pf-hero {
    width:100%;
    margin-inline:0;
    min-height:82vh;
    padding-inline:1.25rem;
  }

  .pf-hero::before {
    background:radial-gradient(300px circle at 88% 20%,var(--glow),transparent 72%);
    animation:pfglow 6s ease-in-out infinite alternate;
  }

  .pf-project-list { border:0; }

  .pf-row {
    margin-block:.75rem;
    padding:1rem;
    border:1px solid var(--line);
    border-radius:1rem;
    background:linear-gradient(135deg,var(--panel),transparent);
  }

  .pf-skill-grid {
    display:grid;
    grid-template-columns:repeat(2,minmax(0,1fr));
    gap:.5rem;
  }

  .pf-skill-item {
    display:flex;
    align-items:center;
    min-height:42px;
    padding:.65rem;
    border:1px solid var(--line);
    border-radius:.75rem;
    background:var(--panel);
  }
}

@media (hover:none) and (pointer:coarse) {
  .pf :is(button,a) {
    -webkit-tap-highlight-color:transparent;
    touch-action:manipulation;
  }

  .pf button:active,.pf a:active {
    transform:scale(.97);
    transition-duration:.1s;
  }

  .pf-btn:active {
    box-shadow:0 0 34px 0 var(--glow);
  }

  .pf-ghost:active {
    border-color:var(--v);
    background:var(--panel);
    color:var(--vt);
  }

  .pf button.pf-row:active {
    transform:scale(.99);
    border-color:var(--v);
    background:var(--panel);
  }

  .pf-row:active .pf-title { color:var(--vt); }
  .pf-skill-item:active { border-color:var(--v); }
}

@media (prefers-reduced-motion:reduce) {
  :root { scroll-behavior:auto; }
  .pf-rise,.pf-dot,.pf-hero::before { animation:none; }
  .pf * { transition:none!important; }
  .pf button:active,.pf a:active { transform:none; }
}
`;

const SunIcon = () => (
  <svg
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l-1.4 1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

const MoonIcon = () => (
  <svg
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
  </svg>
);

export default function Home() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [active, setActive] = useState("hero");

  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [feedback, setFeedback] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("pf-theme");
      if (saved === "light" || saved === "dark") setTheme(saved);
    } catch {}
  }, []);

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem("pf-theme", next);
    } catch {}
  };

  useEffect(() => {
    const onScroll = () => {
      const max =
        document.documentElement.scrollHeight - window.innerHeight;

      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
      setShowTop(window.scrollY > 500);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });

    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!selected) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return PROJECTS.filter((p) => {
      return (
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.stack.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query]);

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const onHeroMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();

    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setFeedback("Remplis tous les champs avant d'envoyer.");
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result: { error?: string } = await response.json();

      if (!response.ok) {
        setFeedback(
          result.error ?? "Le message n'a pas pu être envoyé. Réessaie plus tard."
        );
        return;
      }

      setFeedback(`Merci ${form.name} ! Ton message a bien été envoyé.`);
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Échec de l'envoi du formulaire de contact :", error);
      setFeedback("Impossible d'envoyer le message. Réessaie plus tard.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pf" data-theme={theme}>
      <style>{STYLES}</style>

      {/* HEADER */}
      <header
        className="pf-line fixed inset-x-0 top-0 z-40 border-b backdrop-blur-xl"
        style={{
          background: "color-mix(in srgb, var(--bg) 78%, transparent)",
        }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-2.5">
          <div className="flex items-center gap-2.5 text-xs font-semibold">
            <span
              aria-hidden="true"
              className="pf-btn pf-d flex h-8 w-8 select-none items-center justify-center rounded-md text-xs font-extrabold"
            >
              AB
            </span>
            <button
              type="button"
              onClick={() => goTo("hero")}
              className="cursor-pointer"
            >
              Auldy Bantsimba
            </button>
          </div>

          <nav
            aria-label="Navigation principale"
            className="hidden items-center gap-1 text-xs font-medium md:flex"
          >
            {NAV.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => goTo(n.id)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 transition ${
                  active === n.id
                    ? "pf-vt font-semibold"
                    : "pf-mute hover:opacity-70"
                }`}
                style={
                  active === n.id
                    ? { background: "var(--panel)" }
                    : undefined
                }
              >
                {n.label}
              </button>
            ))}

            <Link
              href="/profil"
              className="pf-ghost ml-1 rounded-full px-3.5 py-1.5 text-xs font-semibold"
            >
              Profil & CV ↗
            </Link>
          </nav>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? "Passer en mode clair"
                : "Passer en mode sombre"
            }
            className="pf-ghost flex h-9 w-9 cursor-pointer items-center justify-center rounded-full"
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>

        <nav
          aria-label="Navigation principale mobile"
          className="flex items-center justify-between gap-1 border-t px-3 py-1 md:hidden"
          style={{ borderColor: "var(--line)" }}
        >
          {NAV.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => goTo(n.id)}
              className={`cursor-pointer rounded-full px-2 py-1.5 text-[10px] font-medium transition ${
                active === n.id ? "pf-vt font-semibold" : "pf-mute"
              }`}
              style={
                active === n.id ? { background: "var(--panel)" } : undefined
              }
            >
              {n.label}
            </button>
          ))}

          <Link
            href="/profil"
            className="pf-vt rounded-full px-2 py-1.5 text-[10px] font-semibold"
            style={{ background: "var(--panel)" }}
          >
            Profil & CV ↗
          </Link>
        </nav>

        <div
          className="absolute bottom-0 left-0 h-[2px]"
          style={{
            width: `${progress}%`,
            background: "var(--v)",
            boxShadow: "0 0 14px var(--v)",
          }}
        />
      </header>

      <main className="w-full">
        {/* HERO */}
        <section
          id="hero"
          onMouseMove={onHeroMove}
          className="pf-hero flex min-h-screen flex-col justify-center pt-28 pb-14 md:pt-20"
        >
          <p
            className="pf-rise pf-vt flex items-center gap-2 text-[11px] sm:text-xs font-semibold"
            style={{ "--d": "0ms" } as React.CSSProperties}
          >
            <span className="pf-dot h-1.5 w-1.5 rounded-full" />
            Développeur Web & Mobile · Community Manager · Ouvert aux opportunités
          </p>

          <h1
            className="pf-d pf-rise mt-5 max-w-3xl text-[clamp(1.45rem,3.5vw,2.7rem)] leading-[1.15] font-extrabold"
            style={{ "--d": "120ms" } as React.CSSProperties}
          >
            Je transforme vos idées en solutions numériques utiles et performantes.
          </h1>

          <p
            className="pf-rise pf-mute mt-5 max-w-lg text-[13px] leading-relaxed sm:text-sm"
            style={{ "--d": "260ms" } as React.CSSProperties}
          >
            Développeur web et mobile, je conçois des applications,
            des interfaces intuitives et des outils adaptés aux besoins réels.
            J’accompagne aussi les marques dans leur communication digitale.
          </p>

          <div
            className="pf-rise mt-7 flex flex-wrap gap-2.5"
            style={{ "--d": "380ms" } as React.CSSProperties}
          >
            <button
              type="button"
              onClick={() => goTo("projets")}
              className="pf-btn cursor-pointer rounded-full px-5 py-2.5 text-xs font-semibold"
            >
              Découvrir mes projets
            </button>

            <button
              type="button"
              onClick={() => goTo("contact")}
              className="pf-ghost cursor-pointer rounded-full px-5 py-2.5 text-xs font-semibold"
            >
              Me contacter
            </button>
          </div>
        </section>

        {/* PROJETS */}
        <section
          id="projets"
          className="mx-auto w-full max-w-6xl scroll-mt-20 px-6 py-14"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="pf-vt mb-2 text-[10px] font-semibold uppercase tracking-widest">
                Portfolio
              </p>
              <h2 className="pf-d text-2xl font-extrabold sm:text-3xl">
                Projets réalisés
              </h2>
            </div>

            <div className="flex flex-col gap-3 md:w-80">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher un projet ou une techno"
                aria-label="Filtrer les projets"
                className="pf-in text-xs"
              />
            </div>
          </div>

          <div className="pf-project-list mt-8 border-b pf-line">
            {filtered.length === 0 ? (
              <div className="py-12 text-center">
                <p className="font-semibold text-xs">
                  Aucun projet ne correspond à cette recherche.
                </p>

                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="pf-ghost mt-4 cursor-pointer rounded-full px-4 py-2 text-[10px] font-semibold"
                >
                  Réinitialiser la recherche
                </button>
              </div>
            ) : (
              filtered.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelected(p)}
                  className="pf-row cursor-pointer py-5"
                >
                  <span className="grid items-start gap-3 md:grid-cols-12">
                    <span className="block md:col-span-5">
                      <span className="pf-vt block text-[10px] font-semibold">
                        {p.tag}
                      </span>

                      <span className="pf-title pf-d mt-1.5 block text-lg font-extrabold sm:text-xl">
                        {p.title}
                      </span>
                    </span>

                    <span className="block md:col-span-6">
                      <span className="pf-mute block text-xs leading-relaxed">
                        {p.summary}
                      </span>

                      <span className="mt-2.5 flex flex-wrap gap-1.5">
                        {p.stack.map((t) => (
                          <span
                            key={t}
                            className="pf-line rounded-full border px-2.5 py-1 text-[10px] font-medium"
                          >
                            {t}
                          </span>
                        ))}
                      </span>
                    </span>

                    <span className="pf-vt block text-[10px] font-semibold md:col-span-1 md:text-right">
                      Détails ↗
                    </span>
                  </span>
                </button>
              ))
            )}
          </div>
        </section>

        {/* COMPETENCES */}
        <section
          id="competences"
          className="mx-auto w-full max-w-6xl scroll-mt-20 px-6 py-14"
        >
          <p className="pf-vt mb-2 text-[10px] font-semibold uppercase tracking-widest">
            Technologies
          </p>

          <h2 className="pf-d text-2xl font-extrabold sm:text-3xl">
            Compétences techniques
          </h2>

          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {SKILLS.map((g) => (
              <div key={g.domain}>
                <h3 className="pf-d pf-vt text-sm font-extrabold">
                  {g.domain}
                </h3>

                <ul className="pf-skill-grid mt-3">
                  {g.items.map((s) => (
                    <li
                      key={s}
                      className="pf-skill-item pf-line border-t py-2.5 text-xs font-medium"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="mx-auto w-full max-w-6xl scroll-mt-20 px-6 py-14"
        >
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="pf-vt mb-2 text-[10px] font-semibold uppercase tracking-widest">
                Collaboration
              </p>

              <h2 className="pf-d text-2xl font-extrabold sm:text-3xl">
                Donnons vie à vos idées.
              </h2>

              <p className="pf-mute mt-4 max-w-md text-xs leading-relaxed">
                Vous avez un projet web ou mobile, un outil de gestion
                à développer ou un besoin technique ? Parlons-en.
              </p>

              <div
                className="pf-line mt-6 rounded-2xl border p-4"
                style={{ background: "var(--panel)" }}
              >
                <p className="pf-mute text-[10px] font-semibold uppercase tracking-wider">
                  Contact direct
                </p>
                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`mailto:${EMAIL}`}
                    className="pf-vt text-xs font-semibold hover:underline"
                  >
                    {EMAIL}
                  </a>

                  <button
                    type="button"
                    onClick={copyEmail}
                    className="pf-ghost cursor-pointer rounded-full px-3 py-1 text-[10px] font-semibold"
                  >
                    {copied ? "Copié ✓" : "Copier"}
                  </button>
                </div>
              </div>
            </div>

            <form
              onSubmit={onSubmit}
              className="space-y-4 lg:col-span-7"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="Votre nom"
                  aria-label="Votre nom"
                  required
                  className="pf-in text-xs"
                />

                <input
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  placeholder="Votre adresse email"
                  aria-label="Votre email"
                  required
                  className="pf-in text-xs"
                />
              </div>

              <textarea
                rows={4}
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
                placeholder="Décrivez votre projet ou votre besoin..."
                aria-label="Votre message"
                required
                className="pf-in resize-none text-xs"
              />

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="pf-btn cursor-pointer rounded-full px-5 py-2.5 text-xs font-semibold"
                >
                  {isSubmitting ? "Envoi en cours..." : "Envoyer le message ↗"}
                </button>

                {feedback && (
                  <p className="pf-vt text-[10px] font-semibold">
                    {feedback}
                  </p>
                )}
              </div>
            </form>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="pf-line border-t">
        <div className="pf-mute mx-auto flex max-w-6xl flex-col justify-between gap-3 px-6 py-6 text-[10px] sm:flex-row">
          <span>© Auldy Bantsimba. Tous droits réservés.</span>
          <span>Conçu avec passion et précision.</span>
        </div>
      </footer>

      {/* RETOUR EN HAUT */}
      {showTop && (
        <button
          type="button"
          onClick={() => goTo("hero")}
          aria-label="Retour en haut"
          className="pf-btn fixed right-5 bottom-5 z-40 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-base font-bold"
        >
          ↑
        </button>
      )}

      {/* MODALE PROJET */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="pf-modal w-full max-w-lg rounded-2xl p-6 sm:p-7"
          >
            <div className="flex items-center justify-between">
              <span className="pf-vt text-[10px] font-semibold">
                {selected.tag}
              </span>

              <button
                type="button"
                onClick={() => setSelected(null)}
                className="pf-ghost cursor-pointer rounded-full px-3 py-1.5 text-[10px] font-semibold"
              >
                Fermer ✕
              </button>
            </div>

            <h3 className="pf-d mt-4 text-xl font-extrabold">
              {selected.title}
            </h3>

            <p className="pf-mute mt-3 text-xs leading-relaxed">
              {selected.summary}
            </p>

            <p
              className="mt-5 rounded-xl p-3.5 text-xs font-semibold"
              style={{ background: "var(--panel)" }}
            >
              <span className="pf-vt">Apport clé : </span>
              {selected.impact}
            </p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {selected.stack.map((t) => (
                <span
                  key={t}
                  className="pf-line rounded-full border px-2.5 py-1 text-[10px] font-medium"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}