import type { Metadata } from "next";
import { Geist, Kanit } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Kanit : titres, navigation, boutons (DESIGN.md). Deux graisses : 500 et 900.
const kanit = Kanit({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "900"],
});

const SITE_URL = "https://portfolio-meddy-gironcelle.vercel.app";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("meta");
  const title = t("title");
  const description = t("description");
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: "/" },
    openGraph: {
      title,
      description,
      type: "website",
      locale: "fr_FR",
      url: "/",
      siteName: "Portfolio de Meddy Gironcelle",
      images: [
        {
          url: "/photos/photo-01.jpg",
          width: 2000,
          height: 1500,
          alt: "Photographie de paysage de Meddy Gironcelle",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/photos/photo-01.jpg"],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${kanit.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Thème sombre par défaut, clair si choisi ; évite le flash au chargement. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{if(localStorage.getItem('site-theme')!=='light')document.documentElement.classList.add('dark');}catch(e){document.documentElement.classList.add('dark');}})();",
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
        {/* Mesure d'audience anonyme (sans cookie, conforme RGPD) :
            visiteurs, visiteurs uniques, pages vues, pays, appareils.
            Les données sont consultables sur vercel.com → onglet Analytics. */}
        <Analytics />
      </body>
    </html>
  );
}
