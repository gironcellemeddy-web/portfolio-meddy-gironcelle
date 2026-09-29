import { Reveal } from "@/components/ui/Reveal";
import { ProjectsGallery } from "@/components/cards/ProjectsGallery";

export function Work() {
  return (
    <section id="travaux" className="anchor s-section mx-auto w-full max-w-6xl px-5">
      <Reveal>
        <p className="eyebrow mb-3">02</p>
      </Reveal>

      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <Reveal delay={60}>
          <h2
            className="font-display max-w-2xl font-black uppercase leading-[0.95] tracking-tight t-h2"
          >
            Réalisations
          </h2>
        </Reveal>
        <Reveal delay={140}>
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            Visuels conçus en stage pour la CMA Réunion. Cliquez sur une réalisation pour voir
            la série complète.
          </p>
        </Reveal>
      </div>

      <ProjectsGallery />
    </section>
  );
}
