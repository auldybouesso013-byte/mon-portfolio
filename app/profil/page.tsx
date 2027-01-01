import type { Metadata } from "next";
import Dock, { type DockItem } from "../components/Dock";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Icon from "../components/Icon";
import Portrait from "../components/Portrait";
import DocumentGallery, { type ProfileDocument } from "./DocumentGallery";

export const metadata: Metadata = {
  title: "Profil & CV | Auldy Bouesso (Auldy Bantsimba)",
  description:
    "Parcours d'Auldy Bouesso (Auldy Bantsimba) : compétences, formation en génie logiciel, diplômes et certifications.",
  alternates: { canonical: "/profil" },
};

const NAV: DockItem[] = [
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
  { name: "Français", level: "Langue maternelle" },
  { name: "Anglais", level: "Intermédiaire" },
];

const DOCUMENTS: ProfileDocument[] = [
  { id: "dut-informatique", title: "DUT en informatique de gestion", issuer: "CFI CIRAS", year: "2023", href: "/documents/DUT-informatique-gestion.pdf" },
  { id: "ccna-reseaux", title: "CCNA : Introduction aux réseaux", issuer: "Cisco Networking Academy", year: "2026", href: "/documents/certificat-CCNA-reseaux.pdf" },
  { id: "internet-fundamentals", title: "Internet Fundamentals", issuer: "MTN Skills Academy", year: "2026", href: "/documents/certificat-Internet-Fundamentals.pdf" },
  { id: "ia-generative", title: "IA générative", issuer: "MTN Skills Academy", year: "2026", href: "/documents/certificat-IA-generative.pdf" },
];

export default function ProfilePage() {
  return (
    <>
      <main>
        <section id="profil" className="hero">
          <Header href="/" label="Portfolio" />
          <div className="wrap hero-grid flip">
            <Portrait />
            <div className="hero-text">
              <p className="status"><span className="dot" /> Profil professionnel</p>
              <h1><span><span>Auldy</span></span> <span><span>Bantsimba</span></span></h1>
              <p className="role">Full Stack Developer &amp; Community Manager</p>
              <p className="lead">
                Auldy Bantsimba, alias Auldy Bouesso. Je conçois des solutions web et mobiles et je travaille aussi dans le
                community management. Mon parcours associe développement logiciel,
                bases de données et communication digitale.
              </p>
              <div className="row">
                <a className="btn primary" href="#competences">Découvrir mon profil</a>
                <a className="btn ghost" href="#formation">Mon parcours</a>
              </div>
            </div>
          </div>
        </section>

        <section id="competences" className="wrap section">
          <div className="section-head"><h2 className="rise">Compétences</h2></div>
          {SKILL_GROUPS.map((g) => (
            <div className="skill-row rise" key={g.title}>
              <div>
                <h3><Icon d={g.icon} size={24} />{g.title}</h3>
                <p className="muted">{g.description}</p>
              </div>
              <ul className="words small">{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </section>

        <section id="formation" className="wrap section">
          <div className="section-head"><h2 className="rise">Formation</h2></div>
          <ol className="timeline">
            {EDUCATION.map((e) => (
              <li className="rise" key={e.title}>
                <p className="muted">{e.dates}</p>
                <div><h3>{e.title}</h3><p>{e.school}</p></div>
              </li>
            ))}
          </ol>
        </section>

        <section id="documents" className="documents">
          <div className="wrap">
            <div className="section-head">
              <h2 className="rise">Diplômes &amp; certifications</h2>
              <p>Clique sur un document pour consulter son PDF.</p>
            </div>
            <DocumentGallery documents={DOCUMENTS} />
          </div>
        </section>

        <section id="langues" className="wrap section">
          <div className="section-head"><h2 className="rise">Langues</h2></div>
          <dl className="languages">
            {LANGUAGES.map((l) => (
              <div className="rise" key={l.name}><dt>{l.name}</dt><dd>{l.level}</dd></div>
            ))}
          </dl>
        </section>
      </main>
      <Footer />
      <Dock items={NAV} />
    </>
  );
}
