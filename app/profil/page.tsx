import Image from "next/image";
import Link from "next/link";
import DocumentGallery, { type ProfileDocument } from "./DocumentGallery";

export const metadata = {
  title: "Profil | Auldy Bantsimba",
  description:
    "Profil professionnel d'Auldy Bantsimba, développeur Full Stack et Community Manager.",
};

const SKILL_GROUPS = [
  {
    title: "Développement & systèmes",
    items: [
      "React",
      "Next.js",
      "React Native",
      "Laravel",
      "Node.js",
      "Express.js",
      "TypeScript",
      "PHP",
      "Python",
      "MySQL",
      "SQL Server",
      "Oracle",
      "PostgreSQL",
      "Supabase",
      "REST API & JSON",
      "UML & architecture logicielle",
      "Windows PE / DISM",
    ],
  },
  {
    title: "Communication digitale",
    items: ["Community management"],
  },
];

const EDUCATION = [
  {
    title: "Licence professionnelle en informatique, génie logiciel",
    school: "CFI CIRAS",
    dates: "Novembre 2023 – juin 2026",
  },
  {
    title: "DUT en informatique de gestion",
    school: "CFI CIRAS",
    dates: "Novembre 2021 – septembre 2023",
  },
  {
    title: "Baccalauréat, série D",
    school: "Lycée Savorgnan de Brazza",
    dates: "Octobre 2020 – juin 2021",
  },
];

const LANGUAGES = ["Français : langue maternelle", "Anglais : intermédiaire"];
const DOCUMENTS: ProfileDocument[] = [
  {
    id: "dut-informatique",
    title: "DUT en informatique de gestion",
    issuer: "CFI CIRAS",
    year: "2023",
    href: "/documents/DUT-informatique-gestion.pdf",
  },
  {
    id: "ccna-reseaux",
    title: "CCNA : Introduction aux réseaux",
    issuer: "Cisco Networking Academy",
    year: "2026",
    href: "/documents/certificat-CCNA-reseaux.pdf",
  },
  {
    id: "internet-fundamentals",
    title: "Internet Fundamentals",
    issuer: "MTN Skills Academy",
    year: "2026",
    href: "/documents/certificat-Internet-Fundamentals.pdf",
  },
  {
    id: "ia-generative",
    title: "IA générative",
    issuer: "MTN Skills Academy",
    year: "2026",
    href: "/documents/certificat-IA-generative.pdf",
  },
];

export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-black px-5 py-10 text-white sm:px-8 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm text-white/75 transition duration-300 hover:-translate-y-0.5 hover:border-purple-400 hover:bg-white/[0.04] hover:text-white motion-reduce:transform-none motion-reduce:transition-none"
        >
          <span aria-hidden="true">←</span> Retour au portfolio
        </Link>

        <section className="mt-10 grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_300px] md:gap-16">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-purple-300">
              Profil professionnel
            </p>
            <h1 className="font-[family-name:var(--font-geist-sans)] text-4xl font-bold tracking-tight sm:text-6xl">
              Auldy Bantsimba
            </h1>
            <p className="mt-4 text-xl text-purple-200">
              Développeur Full Stack &amp; Community Manager
            </p>
            <p className="mt-7 max-w-2xl leading-7 text-white/70">
              Je conçois des solutions web et mobiles et je travaille aussi
              dans le community management. Mon parcours associe développement
              logiciel, bases de données et communication digitale.
            </p>
          </div>

          <div className="group relative mx-auto aspect-[3/4] w-full max-w-[300px] overflow-hidden rounded-3xl border border-white/15 shadow-[0_0_70px_-25px_rgba(176,38,255,0.65)] transition duration-500 hover:border-purple-300/60 hover:shadow-[0_0_85px_-20px_rgba(176,38,255,0.8)] motion-reduce:transition-none">
            <Image
              src="/photo-profil.jpeg"
              alt="Portrait d'Auldy Bantsimba"
              fill
              priority
              sizes="(max-width: 768px) 80vw, 300px"
              className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
            />
          </div>
        </section>

        <section className="mt-16 border-t border-white/15 pt-8">
          <h2 className="text-2xl font-semibold">Domaines de compétence</h2>
          <div className="mt-6 grid gap-8 md:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition duration-300 hover:-translate-y-1 hover:border-purple-300/40 hover:bg-purple-400/[0.04] hover:shadow-[0_12px_40px_-24px_rgba(176,38,255,0.8)] motion-reduce:transform-none motion-reduce:transition-none"
              >
                <h3 className="text-lg font-medium text-purple-200">
                  {group.title}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-sm text-white/80 transition duration-200 hover:-translate-y-0.5 hover:border-purple-300/60 hover:text-white motion-reduce:transform-none motion-reduce:transition-none"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12 border-t border-white/15 pt-8">
          <h2 className="text-2xl font-semibold">Formation</h2>
          <ol className="mt-6 space-y-6">
            {EDUCATION.map((education) => (
              <li
                key={education.title}
                className="rounded-xl border border-white/10 border-l-2 border-l-purple-400/70 bg-white/[0.02] p-5 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:border-l-purple-300 hover:bg-white/[0.04] motion-reduce:transform-none motion-reduce:transition-none"
              >
                <h3 className="font-medium">{education.title}</h3>
                <p className="mt-1 text-sm text-white/65">
                  {education.school} · {education.dates}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <DocumentGallery documents={DOCUMENTS} />

        <section className="mt-12 border-t border-white/15 pt-8">
          <h2 className="text-2xl font-semibold">Langues</h2>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-white/70">
            {LANGUAGES.map((language) => (
              <li
                key={language}
                className="rounded-full border border-white/10 px-4 py-2 transition duration-200 hover:border-purple-300/50 hover:text-white motion-reduce:transition-none"
              >
                {language}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
