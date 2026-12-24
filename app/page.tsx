"use client";

import { useEffect, useState, type FormEvent, type PointerEvent } from "react";
import Link from "next/link";

const EMAIL = "ermeilauldyb@gmail.com";

const PROJECTS = [
  {
    title: "MopilaGest", category: "Application mobile", tag: "Gestion de transport",
    stack: ["React Native", "TypeScript", "SQLite", "MySQL"],
    summary: "Une solution de gestion de flotte pour suivre les versements journaliers, les dépenses, les reliquats et le calcul des salaires des chauffeurs.",
    impact: "Des opérations mieux suivies et moins de calculs manuels.",
  },
  {
    title: "MotoHuber", category: "Mobilité numérique", tag: "Réservation & géolocalisation",
    stack: ["React Native", "PHP", "SQL Server", "Supabase"],
    summary: "Une plateforme de réservation et de suivi en temps réel dédiée aux motos-taxis et aux tricycles, avec une version Android autonome.",
    impact: "Une mise en relation plus simple entre clients et conducteurs.",
  },
];

const SKILLS = [
  { title: "Développement", icon: "M8 7l-5 5 5 5M16 7l5 5-5 5", items: ["Next.js", "React Native", "TypeScript", "PHP", "HTML / CSS"] },
  { title: "Données & backend", icon: "M4 6c0-4 16-4 16 0s-16 4-16 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0", items: ["MySQL", "PostgreSQL", "SQL Server", "SQLite", "Supabase"] },
  { title: "Outils & systèmes", icon: "M4 5h16v14H4zM7 9l3 3-3 3M13 15h4", items: ["Python", "Windows PE / DISM", "VLAN & Routage", "Git / CLI"] },
];

const NAV = [
  { id: "accueil", label: "Accueil", icon: "M3 11l9-8 9 8M5 10v10h14V10" },
  { id: "projets", label: "Projets", icon: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" },
  { id: "expertise", label: "Expertise", icon: "M13 2L4 14h7l-1 8 9-12h-7z" },
  { id: "contact", label: "Contact", icon: "M3 5h18v14H3zM3 7l9 7 9-7" },
];

function Icon({ d }: { d: string }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

/* Effet : inclinaison 3D et halo qui suit le curseur */
const tilt = (e: PointerEvent<HTMLElement>) => {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget, r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  el.style.setProperty("--x", `${x * 100}%`);
  el.style.setProperty("--y", `${y * 100}%`);
  el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 7}deg) rotateY(${(x - 0.5) * 7}deg)`;
};
const reset = (e: PointerEvent<HTMLElement>) => { e.currentTarget.style.transform = ""; };
const fx = { onPointerMove: tilt, onPointerLeave: reset };

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;600&family=Syne:wght@700;800&display=swap');
html{scroll-behavior:smooth}
.p{--bg:#06201d;--card:#0c2e29;--text:#f2fffa;--muted:#9bbdb3;--a:#3ee6b0;--b:#ff7a59;--ink:#3ee6b0;min-height:100vh;background:var(--bg);color:var(--text);font-family:Outfit,sans-serif;padding:20px 16px 120px;overflow:clip}
.p[data-theme=light]{--bg:#eef7f3;--card:#fff;--text:#06201d;--muted:#4d6d65;--ink:#00735a}
.p *{box-sizing:border-box;margin:0}
.p a{color:inherit;text-decoration:none}
.p :focus-visible{outline:3px solid var(--b);outline-offset:3px}
.p h1,.p h2,.p h3{font-family:Syne,sans-serif;line-height:1.05}
.p h2{font-size:clamp(24px,4vw,32px);margin-bottom:24px}
.w{max-width:1040px;margin:auto}
.p section{padding-top:72px}
.p h3{font-size:19px}
.row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.between{justify-content:space-between}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-width:46px;min-height:46px;padding:0 20px;border:0;border-radius:99px;background:var(--card);color:var(--text);font:600 15px Outfit,sans-serif;cursor:pointer;transition:transform .2s}
.btn:hover{transform:translateY(-3px)}
.p .main{background:var(--a);color:#06201d}
.hero{text-align:center;display:grid;justify-items:center;gap:26px;position:relative}
.p section.hero{padding:clamp(48px,8vw,90px) 0 0}
.p h1{font-size:clamp(34px,7vw,64px);letter-spacing:-.04em;background:linear-gradient(90deg,var(--ink),var(--b),var(--ink));background-size:200%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shine 6s linear infinite}
@keyframes shine{to{background-position:200% 0}}
.dot{width:10px;height:10px;border-radius:50%;background:var(--a);animation:pulse 1.6s infinite}
@keyframes pulse{50%{box-shadow:0 0 0 8px transparent;opacity:.4}}
.grid{display:grid;gap:18px;grid-template-columns:repeat(auto-fit,minmax(280px,1fr))}
.card{position:relative;background:radial-gradient(300px circle at var(--x,50%) var(--y,-40%),#3ee6b033,transparent),var(--card);color:var(--text);border-radius:30px;padding:28px;border:1px solid #3ee6b02e;transition:transform .15s,border-color .2s}
.card:hover{border-color:var(--a)}
button.card{text-align:left;cursor:pointer;font:inherit;min-height:220px;display:flex;flex-direction:column;justify-content:space-between;gap:20px}
.p button.card h3{font-size:clamp(22px,3vw,28px)}
.muted{color:var(--muted)}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chips span{padding:7px 12px;border-radius:99px;border:1px solid #3ee6b055;font-size:13px}
.skill{display:grid;gap:18px;align-content:start}
.skill svg{color:var(--b);width:40px;height:40px}
.field{width:100%;padding:16px;border-radius:18px;border:1px solid #3ee6b044;background:var(--bg);color:var(--text);font:15px Outfit,sans-serif}
.p textarea{min-height:130px;resize:vertical}
.p form{display:grid;gap:12px}
.bar{position:fixed;top:0;left:0;height:4px;background:var(--b);z-index:20}
.dock{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);display:flex;gap:4px;padding:6px;border-radius:99px;background:var(--card);border:1px solid #3ee6b055;z-index:10}
.dock a{width:52px;height:46px;display:grid;place-items:center;border-radius:99px}
.p .dock a[aria-current]{background:var(--a);color:#06201d}
.up{position:fixed;right:14px;bottom:86px;z-index:10}
.p dialog h3{font-size:24px}
.p dialog{margin:auto;width:min(540px,calc(100% - 32px));border:2px solid var(--a);border-radius:30px;padding:30px;background:var(--card);color:var(--text)}
.p dialog[open]{animation:pop .25s ease-out}
.p dialog::backdrop{background:#000c;backdrop-filter:blur(8px)}
.p dialog>*+*{margin-top:18px}
@keyframes pop{from{opacity:0;transform:scale(.9)}}
@supports (animation-timeline:view()){.reveal{animation:up linear both;animation-timeline:view();animation-range:entry 0% entry 60%}}
@keyframes up{from{opacity:0;translate:0 50px}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.p *{animation:none!important;transition:none!important}}
`;

export default function Home() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [active, setActive] = useState("accueil");
  const [progress, setProgress] = useState(0);
  const [year, setYear] = useState<number | null>(null);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<(typeof PROJECTS)[number] | null>(null);
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    setYear(new Date().getFullYear());
    try {
      if (localStorage.getItem("auldy-theme") === "light") setTheme("light");
    } catch {}
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
      let current = "accueil";
      NAV.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight / 2) current = id;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const value = query.trim().toLowerCase();
  const shown = PROJECTS.filter((p) =>
    [p.title, p.tag, p.category, p.summary, ...p.stack].join(" ").toLowerCase().includes(value)
  );

  const changeTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try { localStorage.setItem("auldy-theme", next); } catch {}
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setFeedback("Copie impossible sur ce navigateur.");
    }
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setFeedback("");
    setSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result: { error?: string } = await response.json();
      if (!response.ok) {
        setFeedback(result.error || "Envoi échoué. Réessaie.");
        return;
      }
      form.reset();
      setFeedback("Message envoyé, merci !");
    } catch {
      setFeedback("Serveur injoignable. Réessaie plus tard.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="p" data-theme={theme}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="bar" style={{ width: `${progress}%` }} />

      <header className="w row between">
        <strong>AULDY BANTSIMBA</strong>
        <div className="row">
          <Link className="btn" href="/profil">Profil & CV</Link>
          <button className="btn" type="button" onClick={changeTheme} aria-label="Changer de thème">
            <Icon d={theme === "dark" ? "M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v3M12 19v3M2 12h3M19 12h3" : "M20 14A8 8 0 1110 4a7 7 0 0010 10z"} />
          </button>
        </div>
      </header>

      <main>
        <section id="accueil" className="w hero">
          <div className="row"><span className="dot" /> Disponible</div>
          <h1>Web<br />Mobile<br />Design</h1>
          <p className="muted">Applications, interfaces et contenus digitaux.</p>
          <div className="row">
            <a className="btn main" href="#projets">Mes projets</a>
            <a className="btn" href="#contact">Me contacter</a>
          </div>
        </section>

        <section id="projets" className="w">
          <div className="row between">
            <h2>Projets</h2>
            <input className="field" style={{ maxWidth: 300, marginBottom: 24 }} type="search" placeholder="Rechercher" aria-label="Rechercher un projet" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <div className="grid">
            {shown.map((p) => (
              <button className="card" type="button" key={p.title} onClick={() => setSelected(p)} {...fx}>
                <span className="muted">{p.tag}</span>
                <h3>{p.title}</h3>
                <span className="chips">{p.stack.map((t) => <span key={t}>{t}</span>)}</span>
                <span className="row between"><span>{p.category}</span><Icon d="M7 17L17 7M8 7h9v9" /></span>
              </button>
            ))}
            {!shown.length && <p>Aucun projet trouvé.</p>}
          </div>
        </section>

        <section id="expertise" className="w">
          <h2>Expertise</h2>
          <div className="grid">
            {SKILLS.map((s) => (
              <div className="reveal" key={s.title}>
                <article className="card skill" {...fx}>
                  <Icon d={s.icon} />
                  <h3>{s.title}</h3>
                  <div className="chips">{s.items.map((i) => <span key={i}>{i}</span>)}</div>
                </article>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="w">
          <h2>Contact</h2>
          <div className="grid reveal">
            <div className="card skill">
              <h3>Un projet en tête ?</h3>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <button className="btn" style={{ background: "var(--bg)" }} type="button" onClick={copyEmail}>
                {copied ? "Adresse copiée" : "Copier l’adresse"}
              </button>
              <a href="tel:065609938">065609938</a>
              <span className="muted">Brazzaville</span>
            </div>
            <form className="card" onSubmit={submit}>
              <input className="field" name="name" placeholder="Nom" aria-label="Nom" autoComplete="name" required />
              <input className="field" name="email" type="email" placeholder="E-mail" aria-label="E-mail" autoComplete="email" required />
              <textarea className="field" name="message" placeholder="Message" aria-label="Message" required />
              <button className="btn main" type="submit" disabled={sending}>{sending ? "Envoi..." : "Envoyer"}</button>
              <span role="status">{feedback}</span>
            </form>
          </div>
        </section>
      </main>

      <footer className="w muted" style={{ paddingTop: 50, textAlign: "center" }}>
        © {year} Auldy Bantsimba. Tous droits réservés.
      </footer>

      {progress > 15 && <a className="btn up" href="#accueil" aria-label="Retour en haut"><Icon d="M12 19V5M5 12l7-7 7 7" /></a>}

      <nav className="dock" aria-label="Navigation">
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`} aria-label={n.label} title={n.label} aria-current={active === n.id ? "location" : undefined}>
            <Icon d={n.icon} />
          </a>
        ))}
      </nav>

      {selected && (
        <dialog ref={(d) => { if (d && !d.open) d.showModal(); }} onClose={() => setSelected(null)}>
          <span className="muted">{selected.tag}</span>
          <h3>{selected.title}</h3>
          <p>{selected.summary}</p>
          <p><strong>Apport : </strong>{selected.impact}</p>
          <div className="chips">{selected.stack.map((t) => <span key={t}>{t}</span>)}</div>
          <form method="dialog"><button className="btn main">Fermer</button></form>
        </dialog>
      )}
    </div>
  );
}
