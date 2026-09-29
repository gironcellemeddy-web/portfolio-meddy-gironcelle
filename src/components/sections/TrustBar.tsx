import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";

// Les organismes où j'ai étudié et fait mes stages (logos confirmés par
// Meddy). Pas de chiffres : aucun n'a été validé comme preuve.
const LOGOS = [
  { src: "/logos/universite-reunion.png", alt: "Université de La Réunion" },
  { src: "/logos/edf.png", alt: "EDF" },
  { src: "/logos/cma-reunion.png", alt: "Chambre de Métiers et de l'Artisanat de La Réunion" },
  { src: "/logos/antenne-reunion.png", alt: "Antenne Réunion" },
  { src: "/logos/rtl-reunion.png", alt: "RTL Réunion" },
];

export function TrustBar() {

  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-4 pt-10 sm:px-8 md:px-10">
      <Reveal>
        <p className="eyebrow mb-6 text-center">Formation et stages</p>
      </Reveal>

      {/* Logos : niveaux de gris au repos, couleur au survol */}
      <Reveal delay={80}>
        {/* Tuiles claires : les logos gardent leurs couleurs officielles
            (aucune inversion, conforme aux chartes) et restent lisibles sur
            fond sombre comme sur fond clair. */}
        <ul className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {LOGOS.map((l) => (
            <li
              key={l.src}
              className="logo-tile flex h-16 w-32 items-center justify-center px-3 duration-500 sm:h-20 sm:w-40 sm:px-4"
            >
              <span className="relative h-10 w-full sm:h-12">
                <Image src={l.src} alt={l.alt} fill sizes="160px" loading="eager" className="object-contain" />
              </span>
            </li>
          ))}
        </ul>
      </Reveal>

    </section>
  );
}
