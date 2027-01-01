import type { Metadata, Viewport } from "next";
import { Outfit, Syne } from "next/font/google";
import { SITE_URL } from "./site";
import "./globals.css";

const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"] });
const syne = Syne({ variable: "--font-syne", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: { google: "m9gSdf3tv92fWVeNtgNw0OqpIGkmss54vla346_OUAo" },
  title: "Auldy Bouesso (Auldy Bantsimba) | Développeur web et mobile",
  description:
    "Portfolio d'Auldy Bouesso, aussi connu sous le nom d'Auldy Bantsimba : développement web et mobile et community management à Brazzaville.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Auldy Bouesso",
    images: [{ url: "/photo-profil.jpeg", width: 960, height: 1280, alt: "Portrait d'Auldy Bouesso" }],
  },
};

/* Fiche d'identité lue par Google : relie les deux noms à la même personne. */
const PERSON = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Auldy Bouesso",
  alternateName: "Auldy Bantsimba",
  url: SITE_URL,
  image: `${SITE_URL}/photo-profil.jpeg`,
  jobTitle: ["Full Stack Developer", "Community Manager"],
  address: { "@type": "PostalAddress", addressLocality: "Brazzaville", addressCountry: "CG" },
  sameAs: ["https://github.com/auldybouesso013-byte"],
};

export const viewport: Viewport = { themeColor: "#06201d" };

/* Applique le thème enregistré avant le premier affichage (pas de flash). */
const THEME_SCRIPT = `(function(){try{if(localStorage.getItem("auldy-theme")==="light")document.documentElement.setAttribute("data-theme","light")}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      data-theme="dark"
      data-scroll-behavior="smooth"
      className={`${outfit.variable} ${syne.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
