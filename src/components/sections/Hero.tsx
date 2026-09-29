import type { CSSProperties } from "react";
import { ContactButton } from "@/components/ui/ContactButton";
// Effets WebGL du hero : chargés côté client, seulement si l'appareil les
// supporte (voir useEffectsTier). Le hero reste complet sans eux.
import { LiquidNameEffect } from "@/components/effects/HeroEffects";

// Accueil : le nom en très grand, puis une phrase qui dit en trois secondes
// qui je suis et ce que je cherche, et les deux actions du site.
const delay = (ms: number): CSSProperties => ({ "--enter-delay": `${ms}ms` } as CSSProperties);

export function Hero() {
  return (
    <section
      id="top"
      className="anchor relative flex min-h-[74svh] flex-col justify-center gap-8 overflow-x-clip px-5 pb-6 pt-32 sm:px-8 sm:pt-36 md:px-10"
    >

      {/* Nom en très grand, pleine largeur */}
        <div className="relative -mx-5 overflow-hidden sm:-mx-8 md:-mx-10">
          <h1
            className="font-display line-mask w-full whitespace-nowrap text-center font-black uppercase leading-none tracking-tight t-display"
          >
            <span
              data-liquid-target
              className="line-inner"
              style={{ "--line-delay": "120ms" } as CSSProperties}
            >
              Meddy Gironcelle
            </span>
          </h1>
          <LiquidNameEffect text="Meddy Gironcelle" />
        </div>

      {/* Qui je suis, ce que je cherche, et les deux actions du site */}
      <div className="flex flex-wrap items-end justify-between gap-8">
        <div className="animate-fade-up max-w-xl" style={delay(300)}>
          <p className="font-display t-h3 font-medium text-ink">
            Diplômé en communication, je cherche un poste à La Réunion.
          </p>
          <p className="t-body mt-3 text-muted">
            En stage, j&apos;ai conçu les carrousels Instagram et les affiches de la CMA Réunion.
          </p>
        </div>
        <div className="animate-fade-up flex flex-wrap gap-3" style={delay(420)}>
          <ContactButton />
          <a href="/cv-meddy-gironcelle.pdf" download className="btn btn-secondary">
            Télécharger le CV
          </a>
        </div>
      </div>

    </section>
  );
}
