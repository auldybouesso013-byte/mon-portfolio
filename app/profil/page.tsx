"use client";

import { useEffect, useState, type PointerEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import DocumentGallery, { type ProfileDocument } from "./DocumentGallery";

const NAV = [
  { id: "profil", label: "Profil", icon: "M12 4a4 4 0 100 8 4 4 0 000-8zM4 21c0-8 16-8 16 0" },
  { id: "competences", label: "Compétences", icon: "M13 2L4 14h7l-1 8 9-12h-7z" },
  { id: "formation", label: "Formation", icon: "M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5" },
  { id: "documents", label: "Documents", icon: "M6 2h8l5 5v15H6zM14 2v5h5M9 13h7M9 17h7" },
  { id: "langues", label: "Langues", icon: "M3 12a9 9 0 1018 0 9 9 0 10-18 0M3 12h18M12 3c4 5 4 13 0 18-4-5-4-13 0-18" },
];

const SKILL_GROUPS = [
  {
    title: "Développement & systèmes",
    icon: "M8 7l-5 5 5 5M16 7l5 5-5 5",
    description: "Conception, développement et gestion des systèmes.",
    items: [
      "React", "Next.js", "React Native", "Laravel", "Node.js",
      "Express.js", "TypeScript", "PHP", "Python", "MySQL",
      "SQL Server", "Oracle", "PostgreSQL", "Supabase",
      "REST API & JSON", "UML & architecture logicielle",
      "Windows PE / DISM",
    ],
  },
  {
    title: "Communication digitale",
    icon: "M3 5h18v12H8l-5 4z",
    description: "Présence en ligne et animation de communautés.",
    items: ["Community management"],
  },
];

const EDUCATION = [
  { title: "Licence professionnelle en informatique, génie logiciel", school: "CFI CIRAS", dates: "Novembre 2023 – juin 2026" },
  { title: "DUT en informatique de gestion", school: "CFI CIRAS", dates: "Novembre 2021 – septembre 2023" },
  { title: "Baccalauréat, série D", school: "Lycée Savorgnan de Brazza", dates: "Octobre 2020 – juin 2021" },
];

const LANGUAGES = [
  "Français : langue maternelle",
  "Anglais : intermédiaire",
];

const DOCUMENTS: ProfileDocument[] = [
  { id: "dut-informatique", title: "DUT en informatique de gestion", issuer: "CFI CIRAS", year: "2023", href: "/documents/DUT-informatique-gestion.pdf" },
  { id: "ccna-reseaux", title: "CCNA : Introduction aux réseaux", issuer: "Cisco Networking Academy", year: "2026", href: "/documents/certificat-CCNA-reseaux.pdf" },
  { id: "internet-fundamentals", title: "Internet Fundamentals", issuer: "MTN Skills Academy", year: "2026", href: "/documents/certificat-Internet-Fundamentals.pdf" },
  { id: "ia-generative", title: "IA générative", issuer: "MTN Skills Academy", year: "2026", href: "/documents/certificat-IA-generative.pdf" },
];

function Icon({ d }: { d: string }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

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
.p h3{font-size:19px;line-height:1.3}
.w{max-width:1040px;margin:auto}
.p section{padding-top:72px}
.row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.between{justify-content:space-between}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-width:46px;min-height:46px;padding:0 20px;border:0;border-radius:99px;background:var(--card);color:var(--text);font:600 15px Outfit,sans-serif;cursor:pointer;transition:transform .2s}
.btn:hover{transform:translateY(-3px)}
.p .main{background:var(--a);color:#06201d}
.hero{text-align:center;display:grid;justify-items:center;gap:24px}
.p section.hero{padding-top:clamp(40px,7vw,72px)}
.p h1{font-size:clamp(34px,7vw,64px);letter-spacing:-.04em;background:linear-gradient(90deg,var(--ink),var(--b),var(--ink));background-size:200%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shine 6s linear infinite}
@keyframes shine{to{background-position:200% 0}}
.photo{position:relative;width:min(260px,75vw);aspect-ratio:3/4;border-radius:30px;overflow:hidden;border:2px solid var(--a)}
.photo img{object-fit:cover}
.dot{width:10px;height:10px;border-radius:50%;background:var(--a);animation:pulse 1.6s infinite}
@keyframes pulse{50%{box-shadow:0 0 0 8px transparent;opacity:.4}}
.grid{display:grid;gap:18px;grid-template-columns:repeat(auto-fit,minmax(280px,1fr))}
.card{position:relative;background:radial-gradient(300px circle at var(--x,50%) var(--y,-40%),#3ee6b033,transparent),var(--card);border-radius:30px;padding:28px;border:1px solid #3ee6b02e;transition:transform .15s,border-color .2s}
.card:hover{border-color:var(--a)}
.stack{display:grid;gap:14px;align-content:start}
.muted{color:var(--muted)}
.stack>svg{color:var(--b);width:40px;height:40px}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chips span{padding:7px 12px;border-radius:99px;border:1px solid #3ee6b055;font-size:13px}
.docs{background:#0c2e29;color:#f2fffa;border-radius:30px;padding:20px}
.bar{position:fixed;top:0;left:0;height:4px;background:var(--b);z-index:20}
.dock{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);display:flex;gap:4px;padding:6px;border-radius:99px;background:var(--card);border:1px solid #3ee6b055;z-index:10}
.dock a{width:52px;height:46px;display:grid;place-items:center;border-radius:99px}
.p .dock a[aria-current]{background:var(--a);color:#06201d}
.up{position:fixed;right:14px;bottom:86px;z-index:10}
@supports (animation-timeline:view()){.reveal{animation:up linear both;animation-timeline:view();animation-range:entry 0% entry 60%}}
@keyframes up{from{opacity:0;translate:0 50px}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.p *{animation:none!important;transition:none!important}}
`;

/* Inclinaison 3D + halo sur toutes les cartes .card */
let tilted: HTMLElement | null = null;
const reset = () => {
  if (tilted) tilted.style.transform = "";
  tilted = null;
};
const tilt = (e: PointerEvent<HTMLDivElement>) => {
  if (e.pointerType !== "mouse") return;
  const el = (e.target as Element).closest<HTMLElement>(".card");
  if (el !== tilted) reset();
  if (!el) return;
  tilted = el;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  el.style.setProperty("--x", `${x * 100}%`);
  el.style.setProperty("--y", `${y * 100}%`);
  el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 7}deg) rotateY(${(x - 0.5) * 7}deg)`;
};

export default function ProfilePage() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [active, setActive] = useState("profil");
  const [progress, setProgress] = useState(0);
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
    try {
      if (localStorage.getItem("auldy-theme") === "light") setTheme("light");
    } catch {}
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
      let current = "profil";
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

  const changeTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try { localStorage.setItem("auldy-theme", next); } catch {}
  };

  return (
    <div className="p" data-theme={theme} onPointerMove={tilt} onPointerLeave={reset}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="bar" style={{ width: `${progress}%` }} />

      <header className="w row between">
        <strong>AULDY BANTSIMBA</strong>
        <div className="row">
          <Link className="btn" href="/">Portfolio</Link>
          <button className="btn" type="button" onClick={changeTheme} aria-label="Changer de thème">
            <Icon d={theme === "dark" ? "M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v3M12 19v3M2 12h3M19 12h3" : "M20 14A8 8 0 1110 4a7 7 0 0010 10z"} />
          </button>
        </div>
      </header>

      <main>
        <section id="profil" className="w hero">
          <div className="row"><span className="dot" /> Profil professionnel</div>
          <h1>Auldy<br />Bantsimba</h1>
          <div className="photo">
            <Image src="/photo-profil.jpeg" alt="Portrait d'Auldy Bantsimba" fill priority sizes="260px" />
          </div>
          <div className="chips">
            <span>Full Stack Developer</span>
            <span>Community Manager</span>
          </div>
          <p className="muted" style={{ maxWidth: 560 }}>
            Je conçois des solutions web et mobiles et je travaille aussi dans le
            community management. Mon parcours associe développement logiciel,
            bases de données et communication digitale.
          </p>
          <div className="row">
            <a className="btn main" href="#competences">Découvrir mon profil</a>
            <a className="btn" href="#formation">Mon parcours</a>
          </div>
        </section>

        <section id="competences" className="w">
          <h2>Compétences</h2>
          <div className="grid">
            {SKILL_GROUPS.map((g) => (
              <div className="reveal" key={g.title}>
                <article className="card stack" style={{ height: "100%" }}>
                  <Icon d={g.icon} />
                  <h3>{g.title}</h3>
                  <p className="muted">{g.description}</p>
                  <div className="chips">{g.items.map((i) => <span key={i}>{i}</span>)}</div>
                </article>
              </div>
            ))}
          </div>
        </section>

        <section id="formation" className="w">
          <h2>Formation</h2>
          <div className="grid">
            {EDUCATION.map((e) => (
              <div className="reveal" key={e.title}>
                <article className="card stack" style={{ height: "100%" }}>
                  <span className="muted">{e.dates}</span>
                  <h3>{e.title}</h3>
                  <p>{e.school}</p>
                </article>
              </div>
            ))}
          </div>
        </section>

        <section id="documents" className="w">
          <h2>Documents</h2>
          <div className="docs">
            <DocumentGallery documents={DOCUMENTS} />
          </div>
        </section>

        <section id="langues" className="w">
          <h2>Langues</h2>
          <div className="grid">
            {LANGUAGES.map((l) => (
              <div className="card" key={l}>{l}</div>
            ))}
          </div>
        </section>
      </main>

      <footer className="w muted" style={{ paddingTop: 50, textAlign: "center" }}>
        © {year} Auldy Bantsimba. Tous droits réservés.
      </footer>

      {progress > 15 && <a className="btn up" href="#profil" aria-label="Retour en haut"><Icon d="M12 19V5M5 12l7-7 7 7" /></a>}

      <nav className="dock" aria-label="Navigation">
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`} aria-label={n.label} title={n.label} aria-current={active === n.id ? "location" : undefined}>
            <Icon d={n.icon} />
          </a>
        ))}
      </nav>
    </div>
  );
}