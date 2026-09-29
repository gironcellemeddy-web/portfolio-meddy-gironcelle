import { Download } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

// Parcours tiré du CV : chaque phrase est un fait vérifiable.
const BIO = [
  "Je suis diplômé d'un Master 2 Information et communication de l'Université de La Réunion, mention Bien.",
  "À la CMA Réunion, j'ai conçu la stratégie éditoriale de ses réseaux sociaux.",
  "À EDF Réunion, j'ai audité le réseau d'écrans d'affichage dynamique de ses sites.",
  "Auparavant, j'ai réalisé des reportages et des montages audio pour RTL Réunion.",
];

// Compétences et langues telles qu'elles figurent sur le CV.
const CHIPS = [
  "Canva",
  "Réseaux sociaux",
  "Rédaction",
  "Retouche photo",
  "Anglais B1",
  "Créole réunionnais",
];

export function About() {
  return (
    <section
      id="a-propos"
      className="anchor s-section-lg relative flex flex-col items-center justify-center gap-10 px-5 sm:gap-14 sm:px-8 md:gap-16 md:px-10"
    >
      <Reveal>
        <p className="eyebrow mb-3 text-center">03</p>
        <h2
          className="font-display text-center font-black uppercase leading-none tracking-tight t-h1"
        >
          À propos
        </h2>
      </Reveal>

      <Reveal delay={40}>
        <div className="t-body-l max-w-[620px] space-y-3 text-center text-ink">
          {BIO.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </Reveal>

      <Reveal delay={80}>
        <div className="flex flex-wrap justify-center gap-2">
          {CHIPS.map((c) => (
            <span
              key={c}
              className="rounded-ui border border-line bg-surface px-4 py-2 text-xs font-medium text-muted"
            >
              {c}
            </span>
          ))}
        </div>
      </Reveal>

      <Reveal delay={140}>
        <a
          href="/cv-meddy-gironcelle.pdf"
          download
          className="btn btn-secondary"
        >
          Télécharger le CV <Download className="h-4 w-4" />
        </a>
      </Reveal>
    </section>
  );
}
