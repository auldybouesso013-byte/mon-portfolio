import type { Metadata } from "next";
import Contact from "./components/Contact";
import Dock, { type DockItem } from "./components/Dock";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Icon from "./components/Icon";
import Portrait from "./components/Portrait";
import Projects from "./components/Projects";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const SKILLS = [
  { title: "Développement", icon: "M8 7l-5 5 5 5M16 7l5 5-5 5", items: ["Next.js", "React Native", "TypeScript", "PHP", "HTML / CSS"] },
  { title: "Données & backend", icon: "M4 6c0-4 16-4 16 0s-16 4-16 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0", items: ["MySQL", "PostgreSQL", "SQL Server", "SQLite", "Supabase"] },
  { title: "Outils & systèmes", icon: "M4 5h16v14H4zM7 9l3 3-3 3M13 15h4", items: ["Python", "Windows PE / DISM", "VLAN & Routage", "Git / CLI"] },
];

const NAV: DockItem[] = [
  { id: "accueil", label: "Accueil", icon: "M3 11l9-8 9 8M5 10v10h14V10" },
  { id: "projets", label: "Projets", icon: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" },
  { id: "expertise", label: "Expertise", icon: "M13 2L4 14h7l-1 8 9-12h-7z" },
  { id: "contact", label: "Contact", icon: "M3 5h18v14H3zM3 7l9 7 9-7" },
];

export default function Home() {
  return (
    <>
      <main>
        <section id="accueil" className="hero">
          <Header href="/profil" label="Profil & CV" />
          <div className="wrap hero-grid">
            <div className="hero-text">
              <p className="status"><span className="dot" /> Disponible</p>
              <h1><span><span>Auldy</span></span> <span><span>Bantsimba</span></span></h1>
              <p className="role">Web, mobile &amp; design</p>
              <p className="lead">Auldy Bantsimba, alias Auldy Bouesso : applications, interfaces et contenus digitaux.</p>
              <div className="row">
                <a className="btn primary" href="#projets">Mes projets</a>
                <a className="btn ghost" href="#contact">Me contacter</a>
              </div>
            </div>
            <Portrait />
          </div>
        </section>

        <section id="projets" className="wrap section"><Projects /></section>

        <section id="expertise" className="wrap section">
          <div className="section-head"><h2 className="rise">Expertise</h2></div>
          {SKILLS.map((s) => (
            <div className="skill-row rise" key={s.title}>
              <h3><Icon d={s.icon} size={24} />{s.title}</h3>
              <ul className="words">{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </section>

        <Contact />
      </main>
      <Footer />
      <Dock items={NAV} />
    </>
  );
}
