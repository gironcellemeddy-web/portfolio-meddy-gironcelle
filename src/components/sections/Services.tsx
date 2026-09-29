import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { photos } from "@/lib/photos";

// Savoir-faire : fond inversé, liste numérotée. Chaque ligne décrit un fait
// tiré du CV et renvoie vers la preuve visible sur le site.
const SERVICES = [
  {
    name: "Réseaux sociaux",
    desc: "J'ai conçu la stratégie éditoriale des réseaux sociaux de la CMA Réunion, présentée à sa commission communication. J'ai réalisé ses carrousels Instagram et ses publications Facebook.",
    proofLabel: "Voir les carrousels",
    href: "#travaux",
  },
  {
    name: "Création graphique",
    desc: "J'ai réalisé des affiches événementielles et des pages de magazine sur Canva.",
    proofLabel: "Voir les affiches",
    href: "#travaux",
  },
  {
    name: "Photographie",
    desc: "Je photographie des paysages et je retouche mes images sous Lightroom.",
    proofLabel: `Voir les ${photos.length} photos`,
    href: "/photographie",
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="anchor s-section-lg on-ink relative r-bloc-top bg-ink px-5 text-paper sm:px-8 md:px-10"
    >
      <Reveal>
        <p className="eyebrow mb-3 text-center" style={{ color: "color-mix(in srgb, var(--paper) 62%, transparent)" }}>
          01
        </p>
        <h2
          className="font-display mb-16 text-center font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28 t-h1"
        >
          Savoir-faire
        </h2>
      </Reveal>

      <div className="mx-auto max-w-5xl">
        {SERVICES.map((s, i) => (
          <Reveal key={s.name} delay={i * 90}>
            <div
              className="flex items-start gap-6 border-b py-8 last:border-0 sm:gap-10 sm:py-10 md:py-12"
              style={{ borderColor: "color-mix(in srgb, var(--paper) 18%, transparent)" }}
            >
              <span
                className="font-display shrink-0 font-black leading-none t-numeral"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="pt-2 sm:pt-3">
                <h3
                  className="font-display font-medium uppercase tracking-wide t-h3"
                >
                  {s.name}
                </h3>
                <p
                  className="mt-2 max-w-2xl font-normal leading-relaxed opacity-60 t-body-l"
                >
                  {s.desc}
                </p>
                <Link
                  href={s.href}
                  className="mt-3 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest underline decoration-current/30 underline-offset-4 transition-opacity hover:opacity-70 sm:text-sm"
                >
                  {s.proofLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
