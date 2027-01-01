import type { Metadata, Viewport } from "next";
import { Outfit, Syne } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"] });
const syne = Syne({ variable: "--font-syne", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Auldy Bantsimba | Portfolio",
  description:
    "Portfolio d'Auldy Bantsimba, développeur web et mobile et Community Manager.",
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
      <body>{children}</body>
    </html>
  );
}
