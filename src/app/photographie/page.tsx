import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ArrowLeft, Images, SlidersHorizontal, Smartphone } from "lucide-react";
import { photos } from "@/lib/photos";
import { PhotoGallery } from "@/components/photography/PhotoGallery";
import { Reveal } from "@/components/ui/Reveal";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export const metadata: Metadata = {
  title: "Photographie | Meddy Gironcelle",
  description: `Photographie de paysage par Meddy Gironcelle : ${photos.length} photos prises à l'iPhone 17 Pro et au Galaxy S22 Ultra, retouchées sous Lightroom.`,
  alternates: { canonical: "/photographie" },
  openGraph: {
    title: "Photographie | Meddy Gironcelle",
    description: `${photos.length} photographies de paysage, iPhone 17 Pro et Galaxy S22 Ultra, retouche Lightroom.`,
    url: "/photographie",
    type: "website",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Portfolio de Meddy Gironcelle" }],
  },
};

export default function PhotographiePage() {
  return (
    <>
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-6 sm:py-10">
      <header className="mb-12 flex items-center justify-between">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour à l&apos;accueil
        </Link>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link href="/" className="font-display text-base font-medium tracking-tight">
            Meddy<span className="text-ember-text">.</span>
          </Link>
        </div>
      </header>

      {/* Intro */}
      <div className="mb-14 max-w-3xl">
        <Reveal>
          <p className="eyebrow mb-4">En dehors du travail</p>
        </Reveal>
        <Reveal delay={60}>
          <h1 className="font-display text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl">
            Photographie
          </h1>
        </Reveal>
        <Reveal delay={140}>
          <p className="mt-6 text-lg leading-relaxed text-muted sm:text-xl">
            Je photographie des paysages, à La Réunion et en voyage. Mes photos récentes
            sont prises à l&apos;iPhone 17 Pro, les plus anciennes au Galaxy S22 Ultra. Je
            les retouche toutes sous Lightroom.
          </p>
        </Reveal>
        <Reveal delay={200}>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-2 rounded-ui border border-line bg-surface px-4 py-2 text-xs font-medium text-muted">
              <Smartphone className="h-4 w-4" /> iPhone 17 Pro
            </span>
            <span className="inline-flex items-center gap-2 rounded-ui border border-line bg-surface px-4 py-2 text-xs font-medium text-muted">
              <Smartphone className="h-4 w-4" /> Galaxy S22 Ultra
            </span>
            <span className="inline-flex items-center gap-2 rounded-ui border border-line bg-surface px-4 py-2 text-xs font-medium text-muted">
              <SlidersHorizontal className="h-4 w-4" /> Adobe Lightroom
            </span>
            <span className="inline-flex items-center gap-2 rounded-ui border border-line bg-surface px-4 py-2 text-xs font-medium text-muted">
              <Images className="h-4 w-4" /> {photos.length} photos
            </span>
          </div>
        </Reveal>
      </div>

      <PhotoGallery photos={photos} />

    </main>
      <SiteFooter />
    </>
  );
}
