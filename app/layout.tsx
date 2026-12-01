import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/content/site";
import { Providers } from "@/components/ui/Providers";
import "./globals.css";

// Polices hébergées dans le dépôt (assets/fonts) : aucun appel à Google Fonts pendant le build,
// qui échouait parfois sur Vercel. Sous-ensemble latin (accents français inclus).
const cormorant = localFont({
  src: [
    { path: "../assets/fonts/cormorant-garamond-latin-300-normal.woff2", weight: "300", style: "normal" },
    { path: "../assets/fonts/cormorant-garamond-latin-300-italic.woff2", weight: "300", style: "italic" },
    { path: "../assets/fonts/cormorant-garamond-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../assets/fonts/cormorant-garamond-latin-500-italic.woff2", weight: "500", style: "italic" },
  ],
  variable: "--font-cormorant",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

const manrope = localFont({
  src: [
    { path: "../assets/fonts/manrope-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../assets/fonts/manrope-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-manrope",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

// Amiri réduite aux seuls glyphes de « بسم الله الرحمن الرحيم » (17 Ko au lieu de 108 Ko).
// Si le texte arabe change, régénérer ce fichier : voir README, section « Police arabe ».
const amiri = localFont({
  src: "../assets/fonts/amiri-bismillah.woff2",
  weight: "400",
  variable: "--font-amiri",
  display: "swap",
  preload: false,
});

// URL absolue pour l'image de partage : domaine de production en priorité (les URL de preview Vercel sont protégées).
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
// Tolère une adresse saisie sans « https:// » ou avec une barre finale ; sinon, retombe sur l'URL Vercel.
function resolveSiteUrl(): URL {
  const fallback = host ? `https://${host}` : "http://localhost:3000";
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || "").trim().replace(/\/+$/, "");
  if (!raw) return new URL(fallback);
  try {
    return new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
  } catch {
    console.warn(`NEXT_PUBLIC_SITE_URL invalide (« ${raw} ») : utilisation de ${fallback}`);
    return new URL(fallback);
  }
}
const siteUrl = resolveSiteUrl();

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: site.meta.title,
  description: site.meta.description,
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    title: site.meta.title,
    description: site.meta.description,
    ...(site.media.ogImage ? { images: [{ url: site.media.ogImage.src, width: 1200, height: 630, alt: site.meta.title }] } : {}),
  },
  twitter: { card: "summary_large_image", title: site.meta.title, description: site.meta.description },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#1A1033",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${manrope.variable} ${amiri.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
